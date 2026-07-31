# v0.69 Consolidated Baseline and Future Art Workflow

## Why this baseline exists

v0.69 is the last full-project handoff before the project switches to small, auditable art patches. It consolidates the current game shell, all live runtime assets, the Atlas hierarchy, the approved Z02 artwork, the standalone preview, and the documentation required to avoid losing file names or canonical bindings.

## Canonical directory contract

```text
art-source/                         Native approved art, masters, prompts, licences
assets/                             Runtime files loaded by HTML/CSS/JavaScript
assets/zones/<zone>/zone/           Zone-level hero art
assets/zones/<zone>/locations/      Physical location art
art-packs/source-packages/          Immutable original asset-package ZIPs
archive/                            Rejected or historical material, never loaded
 data/asset-catalog.json            Project-wide map of live asset systems
 data/zone-art-registry.js          Atlas art binding to Zone/location keys
 dist/index.html                    Self-contained test build
```

## The mandatory art sequence

1. **Generate one standalone artwork only.** No UI, contact sheet, poster, labels, comparison board, code, or asset layout.
2. **Approve the native image.** The approved native image becomes the real detail ceiling.
3. **Build aspect-ratio families from independent crops.** Crop first, resize second. Never stretch.
4. **Do not invent resolution.** A 900-pixel source does not become a genuine 3K master. File dimensions may never be used to disguise missing detail.
5. **Package source and runtime separately.** Native source and documentation belong under `art-source/`; AVIF/WebP/JPEG delivery belongs under `assets/`.
6. **Integrate through a patch.** The patch contains only changed assets and changed project files.
7. **Run validation and rebuild `dist/index.html`.** The patch is accepted only after syntax, path, image-decode, dimension, registry, and ZIP checks pass.

## Patch bundle format

```text
quiet-ledger-art-patch-vNN/
├── patch-manifest.json
└── payload/
    ├── assets/...
    ├── art-source/...
    ├── data/zone-art-registry.js
    ├── data/asset-catalog.json
    ├── index.html
    ├── README.md
    └── CHANGELOG.md
```

Apply from the project root:

```bash
node tools/apply-art-patch.mjs /path/to/quiet-ledger-art-patch-vNN
```

Rollback the most recently applied patch:

```bash
node tools/rollback-last-patch.mjs
```

The installer verifies the required project version, backs up every overwritten file, copies the payload, runs validation, and rebuilds the standalone preview.

## Zone and location distinction

A **Zone** is one of the original twenty pressure profiles. A Zone can be distributed across many real places. A **location** is one physical anchor inside that Zone.

For Z02:

```text
University Campuses                         Zone
├── Columbia University · Butler Library   Location
├── NYU · Washington Square Park           Location
├── Fordham University · Keating Hall      Location
├── The New School · University Center     Location
└── CUNY system                            Distributed anchor, no single pin yet
```

## v0.69 live art quality status

- Zone hero: approved native 2018 scene
- NYU / Washington Square: Golden Pattern anchor
- Columbia: approved native, 1672 × 941
- Fordham: approved native, 1065 × 461
- The New School: approved native, 917 × 374, explicitly locked to 2018 contemporary architecture
- Rejected v0.68 university images: quarantined in `archive/legacy-v68-university-art.zip`
