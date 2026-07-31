# Modular Character-Card Asset System

## Goal

Reconstruct the uploaded dossier-card reference as a reusable visual system rather than a flattened screenshot.

The artwork supplies material, wear, apertures and diagram language. The interface supplies all information.

## Layer order

```text
1. dark chassis
2. aged paper
3. ledger and map impressions
4. portrait image
5. portrait mask
6. ink-frame overlay
7. occult diagram
8. dynamic information regions
9. dynamic chart
```

## Neutral master

`assets/dossier/master/character-card-master.svg` has a `2048 × 2800` viewBox and contains only visual guide regions. It does not contain names, occupations, affiliations, fixed statistics or future gameplay terminology.

## Flexible field model

A character field is represented as:

```json
{
  "id": "f1",
  "label": "Arbitrary label",
  "value": "Arbitrary value",
  "type": "text",
  "region": "footer"
}
```

Supported field types:

- `text`: ordinary label/value pair;
- `meter`: value plus a 0–100 visual meter;
- `badge`: stamped or classified value.

Supported regions:

- `header`: narrow information column near the upper portrait;
- `side`: vertical information region beside the portrait;
- `footer`: wide lower record region.

The schema can be extended with new types and regions without changing the paper assets.

## Portrait system

Portraits remain independent images. CSS applies the irregular `portrait-mask.svg`; `portrait-ink-frame.svg` adds worn ink edges above the image. Portraits can be changed without modifying the card surface.

## Charts

`chart-grid.svg` is empty. The chart line is rendered as SVG geometry from data. No statistical meaning is currently approved or encoded.

## Export strategy

The current prototype exports card configuration as JSON. Future production work may add:

- SVG composition export;
- high-resolution PNG rendering;
- server-side card thumbnails;
- portrait cropping controls;
- additional paper variants;
- localized field labels.
