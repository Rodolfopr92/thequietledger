# v0.61 · Washington Square High-Resolution Restoration

## Defect found

The v0.60 Atlas artwork was not genuinely high resolution. Its entire responsive family was generated from a `567 × 271` panel extracted from a concept board. The files had large pixel dimensions, but the visible information remained limited to the small source and became soft inside the Atlas drawer.

## Correction

- New native source: `1535 × 1024`
- Archival production master: `3070 × 2048`
- Runtime formats: AVIF, WebP, and JPEG
- Runtime Atlas candidates: 640, 960, 1440, and 1920 pixel widths
- JPEG fallback: 1440 × 810
- CSS compositing: no image filter and no fractional transform scaling

The responsive derivatives keep the approved Washington Square Park identity while providing enough native information for standard and high-density Atlas drawers.

## Canon binding

The artwork remains attached to `reference.nyuWashingtonSquare` inside `Z02 · University Campuses`. No zone canon was altered.
