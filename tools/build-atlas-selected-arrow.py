#!/usr/bin/env python3
"""Build modular Atlas selected-arrow runtime assets.

The canonical 3D model and approved RGBA render remain immutable. Browser
runtime themes are deterministic raster derivatives. The compass-gold v2 body
uses a material mask that converts the complete oxblood family to an antique
brass ramp while preserving alpha, blackened structure, ivory planes, and cool
map reflections.
"""
from __future__ import annotations

import argparse
import colorsys
import hashlib
import json
import shutil
import tempfile
from pathlib import Path

from PIL import Image, ImageChops

EFFECTS = ("aura", "rings", "calibration", "contact", "particles")


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def load_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def pixels(image: Image.Image):
    return (
        image.get_flattened_data()
        if hasattr(image, "get_flattened_data")
        else image.getdata()
    )


def verify_geometry_lock(source: Path) -> None:
    lock = load_json(source / "config/geometry-lock.json")
    model = source / lock["canonicalModel"]
    if not model.exists():
        raise SystemExit(f"Geometry lock failed: missing canonical model {model}.")
    if sha256(model) != lock["canonicalModelSha256"]:
        raise SystemExit(
            "Geometry lock failed: canonical GLB hash changed. "
            "Explicit approval is required."
        )
    body_path = source / lock["canonicalBodyMaster"]
    if not body_path.exists():
        raise SystemExit(f"Geometry lock failed: missing body master {body_path}.")
    with Image.open(body_path) as image:
        if list(image.size) != lock["canonicalBodyDimensions"]:
            raise SystemExit("Geometry lock failed: body master dimensions changed.")


def clamp(value: float, low: float = 0.0, high: float = 1.0) -> float:
    return min(high, max(low, value))


def lerp(a: float, b: float, amount: float) -> float:
    return a + (b - a) * amount


def lerp_rgb(left: tuple[int, int, int], right: tuple[int, int, int], amount: float):
    amount = clamp(amount)
    return tuple(round(lerp(left[i], right[i], amount)) for i in range(3))


def ramp_color(value: float, ramp: list[tuple[int, int, int]]) -> tuple[int, int, int]:
    """Interpolate a five-stop brass ramp using source value as the shading key."""
    value = clamp(value)
    scaled = value * (len(ramp) - 1)
    index = min(len(ramp) - 2, int(scaled))
    return lerp_rgb(ramp[index], ramp[index + 1], scaled - index)


def is_cool_reflection(r: int, g: int, b: int, saturation: float) -> bool:
    return saturation > 0.10 and b >= r * 0.88 and g >= r * 0.70


def oxblood_weight(r: int, g: int, b: int, alpha: int) -> float:
    """Return a strong material mask for every visible oxblood/red family pixel.

    v0.88 depended mostly on raw red-channel dominance, which missed smoky,
    low-luminance oxblood planes. This mask combines hue, channel ordering,
    saturation, and a dark-red fallback so those planes cannot survive as red.
    """
    if alpha <= 3:
        return 0.0

    h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
    if is_cool_reflection(r, g, b, s):
        return 0.0

    red_hue = h <= 0.115 or h >= 0.925
    red_order = r >= g + 3 and r >= b + 2
    channel_dominance = clamp((r - max(g, b) + 2) / 34)
    saturation_gate = clamp((s - 0.035) / 0.22)
    hue_gate = 1.0 if red_hue else 0.0

    # Smoky oxblood can be nearly neutral while still retaining red ordering.
    dark_smoked_red = (
        v <= 0.46
        and r >= g * 1.055
        and r >= b * 1.035
        and r - min(g, b) >= 3
    )

    if red_order and (red_hue or dark_smoked_red):
        return max(0.88, clamp(0.48 + 0.34 * channel_dominance + 0.28 * saturation_gate))

    # Antialiased boundaries receive a softer mapping so edges remain clean.
    if red_hue and r > g and r > b and s > 0.025:
        return clamp(0.35 + 0.45 * saturation_gate + 0.20 * channel_dominance)

    return 0.0


def brass_material(
    image: Image.Image,
    ramp: list[tuple[int, int, int]],
    highlight_rgb: tuple[int, int, int],
) -> tuple[Image.Image, dict[str, int | float]]:
    source = image.convert("RGBA")
    output: list[tuple[int, int, int, int]] = []
    converted = 0
    source_red = 0

    for r, g, b, a in pixels(source):
        if a <= 3:
            output.append((0, 0, 0, a))
            continue
        weight = oxblood_weight(r, g, b, a)
        if weight <= 0:
            output.append((r, g, b, a))
            continue

        source_red += 1
        _, saturation, value = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)

        # Source value preserves the approved 3D shading. A small luminance lift
        # prevents dark brass from disappearing into the Atlas road network.
        shade = clamp(value * 1.04 + 0.025)
        mapped = ramp_color(shade, ramp)

        # High-value facets receive the same pale-brass hierarchy as the compass.
        highlight_amount = clamp((value - 0.67) / 0.28) * 0.22
        mapped = lerp_rgb(mapped, highlight_rgb, highlight_amount)

        # Full replacement on the material interior, softer only at antialiased edges.
        strength = 1.0 if weight >= 0.88 else clamp(weight)
        result = tuple(round(lerp(original, target, strength)) for original, target in zip((r, g, b), mapped))
        output.append((*result, a))
        converted += 1

    recolored = Image.new("RGBA", source.size)
    recolored.putdata(output)

    # Residual cleanup pass. Any remaining red-family pixel is transformed to a
    # dark or mid brass value. This is the guard v0.88 lacked.
    cleaned: list[tuple[int, int, int, int]] = []
    residual_before = 0
    for r, g, b, a in pixels(recolored):
        if a <= 3:
            cleaned.append((0, 0, 0, a))
            continue
        h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        residual = (
            a > 3
            and not is_cool_reflection(r, g, b, s)
            and (h <= 0.075 or h >= 0.945)
            and r >= g + 4
            and r >= b + 3
            and s > 0.055
        )
        if residual:
            residual_before += 1
            mapped = ramp_color(clamp(v * 1.03 + 0.02), ramp)
            cleaned.append((*mapped, a))
        else:
            cleaned.append((r, g, b, a))

    recolored.putdata(cleaned)
    return recolored, {
        "sourceOxbloodPixels": source_red,
        "convertedPixels": converted,
        "residualCleanupPixels": residual_before,
        "convertedFraction": round(converted / max(source_red, 1), 6),
    }


def clean_scaled_red_residuals(
    image: Image.Image,
    ramp: list[tuple[int, int, int]],
) -> tuple[Image.Image, int]:
    """Remove red-family pixels introduced by RGBA downsampling at silhouette edges."""
    source = image.convert("RGBA")
    output: list[tuple[int, int, int, int]] = []
    cleaned = 0
    for r, g, b, a in pixels(source):
        if a <= 3:
            output.append((0, 0, 0, a))
            continue
        h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
        residual = (
            (h <= 0.075 or h >= 0.945)
            and r >= g + 3
            and r >= b + 2
            and s > 0.035
        )
        if residual:
            mapped = ramp_color(clamp(v * 1.03 + 0.02), ramp)
            output.append((*mapped, a))
            cleaned += 1
        else:
            output.append((r, g, b, a))
    result = Image.new("RGBA", source.size)
    result.putdata(output)
    return result, cleaned


def tint_effect(
    image: Image.Image,
    rgb: tuple[int, int, int],
    highlight_rgb: tuple[int, int, int] | None = None,
) -> Image.Image:
    source = image.convert("RGBA")
    output = Image.new("RGBA", source.size)
    data = []
    highlight = highlight_rgb or (221, 204, 163)
    for r, g, b, a in pixels(source):
        if a == 0:
            data.append((0, 0, 0, 0))
            continue
        luminance = max(r, g, b) / 255
        neutral = abs(r - g) < 18 and abs(g - b) < 18 and luminance > 0.65
        if neutral:
            data.append((r, g, b, a))
            continue
        lift = clamp((luminance - 0.70) / 0.30) * 0.18
        base = [min(255, round(rgb[index] * (0.38 + 0.82 * luminance))) for index in range(3)]
        mixed = [round(base[index] * (1 - lift) + highlight[index] * lift) for index in range(3)]
        data.append((*mixed, a))
    output.putdata(data)
    return output


def save_pair(image: Image.Image, png: Path, webp: Path) -> None:
    png.parent.mkdir(parents=True, exist_ok=True)
    webp.parent.mkdir(parents=True, exist_ok=True)
    image.save(png, optimize=True)
    image.save(webp, "WEBP", lossless=True, quality=100, method=6)


def build(
    root: Path,
    theme: str,
    output_root: Path | None = None,
    preset_file: Path | None = None,
):
    source = root / "art-source/ui/atlas/selected-arrow"
    verify_geometry_lock(source)
    presets = load_json(preset_file or source / "config/material-presets.json")
    targets = load_json(source / "config/export-targets.json")
    if theme not in presets["themes"]:
        raise SystemExit(f"Unknown theme: {theme}")
    preset = presets["themes"][theme]

    if output_root is not None:
        runtime = output_root
    else:
        runtime = root / "assets/ui/atlas/selected-arrow"
        if theme != presets["defaultTheme"]:
            runtime = runtime / "themes" / theme
    if runtime.exists():
        shutil.rmtree(runtime)

    body = Image.open(
        source / "masters/selected-arrow-body-master-512x1024.png"
    ).convert("RGBA")
    body_stats: dict[str, int | float] | None = None
    if preset["bodyRecolor"]:
        if theme == "compass-gold":
            ramp = [tuple(color) for color in preset["bodyRampRgb"]]
            body, body_stats = brass_material(
                body,
                ramp,
                tuple(preset.get("highlightRgb", [221, 204, 163])),
            )
        else:
            raise SystemExit(
                f"Theme {theme} requests body recolor but has no approved deterministic material transform."
            )

    records = []
    post_scale_cleanup = 0
    for target in targets["body"]:
        width, height = target["dimensions"]
        scaled = body.resize((width, height), Image.Resampling.LANCZOS)
        if theme == "compass-gold":
            scaled, cleaned_pixels = clean_scaled_red_residuals(
                scaled, [tuple(color) for color in preset["bodyRampRgb"]]
            )
            post_scale_cleanup += cleaned_pixels
        stem = f'selected-arrow-body-{width}x{height}-{target["scale"]}'
        png = runtime / "body/png" / f"{stem}.png"
        webp = runtime / "body/webp" / f"{stem}.webp"
        save_pair(scaled, png, webp)
        records += [
            {
                "id": stem + "-png",
                "path": png.relative_to(runtime).as_posix(),
                "dimensions": [width, height],
                "format": "png",
            },
            {
                "id": stem + "-webp",
                "path": webp.relative_to(runtime).as_posix(),
                "dimensions": [width, height],
                "format": "webp",
            },
        ]

    effect_map = {
        "aura": "selected-arrow-aura-master-768.png",
        "rings": "selected-arrow-rings-master-768.png",
        "calibration": "selected-arrow-calibration-master-768.png",
        "contact": "selected-arrow-contact-master-768.png",
        "particles": "selected-arrow-particles-master-768.png",
    }
    for effect, filename in effect_map.items():
        master = Image.open(source / "masters/effects" / filename).convert("RGBA")
        if theme != presets["defaultTheme"]:
            master = tint_effect(
                master,
                tuple(preset["auraRgb"]),
                tuple(preset.get("highlightRgb", [221, 204, 163])),
            )
        for target in targets["effects"]:
            width, height = target["dimensions"]
            scaled = master.resize((width, height), Image.Resampling.LANCZOS)
            stem = f'selected-arrow-{effect}-{width}x{height}-{target["scale"]}'
            png = runtime / "effects/png" / f"{stem}.png"
            webp = runtime / "effects/webp" / f"{stem}.webp"
            save_pair(scaled, png, webp)
            records += [
                {
                    "id": stem + "-png",
                    "path": png.relative_to(runtime).as_posix(),
                    "dimensions": [width, height],
                    "format": "png",
                },
                {
                    "id": stem + "-webp",
                    "path": webp.relative_to(runtime).as_posix(),
                    "dimensions": [width, height],
                    "format": "webp",
                },
            ]

    for record in records:
        asset = runtime / record["path"]
        record["bytes"] = asset.stat().st_size
        record["sha256"] = sha256(asset)

    decoded = sum(
        record["dimensions"][0] * record["dimensions"][1] * 4
        for record in records
        if record["format"] == "webp" and "-2x-" in record["id"]
    )
    if body_stats is not None:
        body_stats["postScaleResidualCleanupPixels"] = post_scale_cleanup

    manifest = {
        "schemaVersion": 3,
        "assetId": "atlas-selected-arrow",
        "theme": theme,
        "bodyRevision": "v4.6",
        "materialRevision": (
            "compass-gold-v2-complete-body" if theme == "compass-gold" else "approved-oxblood"
        ),
        "strategy": "static RGBA layers + CSS transform/opacity",
        "realtimeGlb": False,
        "palette": {
            "emissionRgb": preset["emissionRgb"],
            "auraRgb": preset["auraRgb"],
            "highlightRgb": preset.get("highlightRgb"),
            "bodyRampRgb": preset.get("bodyRampRgb"),
        },
        "bodyTransformStats": body_stats,
        "decodedBytesAt2x": decoded,
        "decodedMiBAt2x": round(decoded / 1048576, 3),
        "files": records,
    }
    (runtime / "manifest.json").write_text(
        json.dumps(manifest, indent=2) + "\n", encoding="utf-8"
    )
    return runtime


def compare_tree(left_root: Path, right_root: Path):
    left_files = {path.relative_to(left_root): path for path in left_root.rglob("*") if path.is_file()}
    right_files = {path.relative_to(right_root): path for path in right_root.rglob("*") if path.is_file()}
    missing = sorted(set(left_files) ^ set(right_files))
    changed = []
    for relative in sorted(set(left_files) & set(right_files)):
        left = left_files[relative]
        right = right_files[relative]
        if relative.suffix.lower() in {".png", ".webp"}:
            with Image.open(left) as left_image, Image.open(right) as right_image:
                left_rgba = left_image.convert("RGBA")
                right_rgba = right_image.convert("RGBA")
                if (
                    left_rgba.size != right_rgba.size
                    or left_rgba.tobytes() != right_rgba.tobytes()
                ):
                    changed.append(relative)
        elif relative.name == "manifest.json":
            left_manifest = load_json(left)
            right_manifest = load_json(right)
            stable = (
                "schemaVersion",
                "assetId",
                "theme",
                "bodyRevision",
                "materialRevision",
                "strategy",
                "realtimeGlb",
                "palette",
                "bodyTransformStats",
                "decodedBytesAt2x",
                "decodedMiBAt2x",
            )
            if any(left_manifest.get(key) != right_manifest.get(key) for key in stable):
                changed.append(relative)
            elif [
                (item["id"], item["path"], item["dimensions"], item["format"])
                for item in left_manifest["files"]
            ] != [
                (item["id"], item["path"], item["dimensions"], item["format"])
                for item in right_manifest["files"]
            ]:
                changed.append(relative)
        elif left.read_bytes() != right.read_bytes():
            changed.append(relative)
    return not missing and not changed, missing, changed


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--theme", default="selected")
    parser.add_argument("--preset-file", type=Path)
    parser.add_argument("--output-root", type=Path)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    root = args.root.resolve()
    presets = load_json(
        args.preset_file or root / "art-source/ui/atlas/selected-arrow/config/material-presets.json"
    )

    if args.check:
        current = root / "assets/ui/atlas/selected-arrow"
        if args.theme != presets["defaultTheme"]:
            current = current / "themes" / args.theme
        with tempfile.TemporaryDirectory() as temporary:
            generated = build(
                root,
                args.theme,
                Path(temporary) / args.theme,
                args.preset_file,
            )
            valid, missing, changed = compare_tree(current, generated)
            if not valid:
                raise SystemExit(
                    f"Runtime differs from deterministic build. "
                    f"missing={missing} changed={changed}"
                )
            print(f"Selected-arrow deterministic build check passed: {args.theme}.")
    else:
        runtime = build(root, args.theme, args.output_root, args.preset_file)
        print(f"Built selected-arrow theme {args.theme}: {runtime}")


if __name__ == "__main__":
    main()
