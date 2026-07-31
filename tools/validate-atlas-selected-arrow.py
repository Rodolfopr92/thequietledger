#!/usr/bin/env python3
from __future__ import annotations

import argparse
import colorsys
import hashlib
import json
import sys
from pathlib import Path

from PIL import Image, ImageChops


def sha256(path: Path) -> str:
    result = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            result.update(chunk)
    return result.hexdigest()


def pixels(image: Image.Image):
    return (
        image.get_flattened_data()
        if hasattr(image, "get_flattened_data")
        else image.getdata()
    )


def body_palette_counts(image: Image.Image) -> tuple[int, int, int]:
    opaque = red = gold = 0
    for r, g, b, a in pixels(image.convert("RGBA")):
        if a <= 16:
            continue
        opaque += 1
        h, s, _ = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        if (
            (h <= 0.075 or h >= 0.945)
            and r >= g + 4
            and r >= b + 3
            and s > 0.055
        ):
            red += 1
        if 0.075 <= h <= 0.18 and r >= g >= b and s > 0.08:
            gold += 1
    return opaque, red, gold


def validate_runtime(
    root: Path,
    runtime: Path,
    expected_theme: str,
    problems: list[str],
) -> tuple[int, dict]:
    manifest_path = runtime / "manifest.json"
    if not manifest_path.exists():
        problems.append(f"missing manifest {manifest_path.relative_to(root)}")
        return 0, {}
    manifest = json.loads(manifest_path.read_text())
    if manifest.get("theme") != expected_theme:
        problems.append(f"{expected_theme} manifest theme mismatch")
    decoded = 0
    for record in manifest.get("files", []):
        path = runtime / record["path"]
        if not path.exists():
            problems.append(f"missing {path.relative_to(root)}")
            continue
        if path.stat().st_size != record.get("bytes"):
            problems.append(f"byte count mismatch {path.relative_to(root)}")
        if sha256(path) != record.get("sha256"):
            problems.append(f"hash mismatch {path.relative_to(root)}")
        with Image.open(path) as image:
            rgba = image.convert("RGBA")
            if list(rgba.size) != record["dimensions"]:
                problems.append(f"dimensions {path.relative_to(root)}: {rgba.size}")
            if getattr(image, "n_frames", 1) != 1:
                problems.append(f"animated runtime file {path.relative_to(root)}")
            alpha = rgba.getchannel("A")
            low, high = alpha.getextrema()
            if low != 0 or high == 0:
                problems.append(f"alpha range {path.relative_to(root)}: {(low, high)}")
            corners = [
                alpha.getpixel((0, 0)),
                alpha.getpixel((rgba.width - 1, 0)),
                alpha.getpixel((0, rgba.height - 1)),
                alpha.getpixel((rgba.width - 1, rgba.height - 1)),
            ]
            if any(corners):
                problems.append(f"opaque corner {path.relative_to(root)}: {corners}")
            if record["format"] == "webp" and "-2x-" in record["id"]:
                decoded += rgba.width * rgba.height * 4
    return decoded, manifest


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--root", type=Path, default=Path(__file__).resolve().parents[1]
    )
    args = parser.parse_args()
    root = args.root.resolve()
    source = root / "art-source/ui/atlas/selected-arrow"
    problems: list[str] = []

    lock = json.loads((source / "config/geometry-lock.json").read_text())
    model = source / lock["canonicalModel"]
    if sha256(model) != lock["canonicalModelSha256"]:
        problems.append("canonical GLB hash differs from geometry lock")
    if lock.get("bodyRevision") != "v4.6":
        problems.append("geometry lock bodyRevision is not v4.6")

    presets = json.loads((source / "config/material-presets.json").read_text())
    if "selected" not in presets.get("themes", {}):
        problems.append("approved selected theme missing")
    if "compass-gold" not in presets.get("themes", {}):
        problems.append("compass-gold theme missing")
    elif presets["themes"]["compass-gold"].get("materialRevision") != "compass-gold-v2-complete-body":
        problems.append("compass-gold material revision is not v2 complete-body")

    red_runtime = root / "assets/ui/atlas/selected-arrow"
    gold_runtime = red_runtime / "themes/compass-gold"
    red_decoded, red_manifest = validate_runtime(root, red_runtime, "selected", problems)
    gold_decoded, gold_manifest = validate_runtime(root, gold_runtime, "compass-gold", problems)

    budget = json.loads((source / "config/export-targets.json").read_text())[
        "decodedMemoryBudgetMiB"
    ]
    for name, decoded in (("selected", red_decoded), ("compass-gold", gold_decoded)):
        mib = decoded / 1048576
        if mib > budget:
            problems.append(
                f"{name} decoded memory {mib:.3f} MiB exceeds {budget:.3f} MiB"
            )

    red_body_path = red_runtime / "body/png/selected-arrow-body-256x512-2x.png"
    gold_body_path = gold_runtime / "body/png/selected-arrow-body-256x512-2x.png"
    if red_body_path.exists() and gold_body_path.exists():
        with Image.open(red_body_path) as red_body_image, Image.open(gold_body_path) as gold_body_image:
            red_body = red_body_image.convert("RGBA")
            gold_body = gold_body_image.convert("RGBA")
            if red_body.size != gold_body.size:
                problems.append("red and gold body dimensions differ")
            master_path = source / lock["canonicalBodyMaster"]
            with Image.open(master_path) as master_image:
                expected_alpha = master_image.convert("RGBA").resize(
                    gold_body.size, Image.Resampling.LANCZOS
                ).getchannel("A")
            if ImageChops.difference(
                expected_alpha, gold_body.getchannel("A")
            ).getbbox() is not None:
                problems.append("gold body alpha differs from the canonical V4.6 master derivative")
            if red_body.convert("RGB").tobytes() == gold_body.convert("RGB").tobytes():
                problems.append("gold body is pixel-identical to the red body")
            opaque, residual_red, gold_family = body_palette_counts(gold_body)
            if opaque:
                if residual_red / opaque > 0.001:
                    problems.append(
                        f"gold body retains too much red: {residual_red / opaque:.3%}"
                    )
                if gold_family / opaque < 0.08:
                    problems.append(
                        f"gold body has insufficient brass-family pixels: {gold_family / opaque:.3%}"
                    )
    else:
        problems.append("red or gold 2x body missing for palette comparison")

    if gold_manifest:
        if gold_manifest.get("materialRevision") != "compass-gold-v2-complete-body":
            problems.append("gold runtime manifest materialRevision mismatch")
        stats = gold_manifest.get("bodyTransformStats") or {}
        if stats.get("convertedFraction", 0) < 0.999:
            problems.append("gold runtime did not convert the complete detected oxblood mask")

    config = (root / "data/atlas-selected-pin-config.js").read_text()
    for token in (
        "version: '0.89'",
        "theme: 'compass-gold'",
        "const compassGoldAssets = themedAssets('compass-gold')",
        "?v=compass-gold-2",
        "selected-arrow-body-128x256-1x.webp?v=4.6",
        "cycleMs: 2700",
        "hoverDistancePx: 4",
        "leaderRgb",
    ):
        if token not in config:
            problems.append(f"config token missing: {token}")

    if problems:
        print("Selected-arrow validation failed:", file=sys.stderr)
        for problem in problems:
            print("- " + problem, file=sys.stderr)
        raise SystemExit(1)

    print(
        "Selected-arrow dual-theme validation passed: "
        f"red {red_decoded / 1048576:.3f} MiB; "
        f"compass-gold v2 {gold_decoded / 1048576:.3f} MiB decoded active 2x WebP."
    )


if __name__ == "__main__":
    main()
