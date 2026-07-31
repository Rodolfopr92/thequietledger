# v0.69 Asset Naming and Binding Map

## Naming rules

Use lowercase kebab-case. The location slug remains stable even if display copy changes.

```text
<slug>-<family>-<width>x<height>.<format>
```

Examples:

```text
columbia-university-windows-desktop-16x9-960x540.webp
fordham-university-android-card-4x5-360x450.avif
the-new-school-banner-3x1-900x300.jpg
```

## Z02 current map

| Scope | Canonical ID | Atlas binding | Archival root | Runtime root |
|---|---|---|---|---|
| Zone | university-campuses-zone | Z02 | art-source/zones/university-campuses/zone/university-campuses | assets/zones/university-campuses/zone/university-campuses/runtime |
| Location | columbia-university | reference.columbiaUniversity | art-source/zones/university-campuses/locations/columbia-university | assets/zones/university-campuses/locations/columbia-university |
| Location | nyu-washington-square | reference.nyuWashingtonSquare | art-source/zones/greenwich-village | assets/zones/greenwich-village |
| Location | fordham-university | reference.fordhamUniversity | art-source/zones/university-campuses/locations/fordham-university | assets/zones/university-campuses/locations/fordham-university |
| Location | the-new-school | reference.newSchool | art-source/zones/university-campuses/locations/the-new-school | assets/zones/university-campuses/locations/the-new-school |

The machine-readable equivalent is `data/asset-catalog.json`.
