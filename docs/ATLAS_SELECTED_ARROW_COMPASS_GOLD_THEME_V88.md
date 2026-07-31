# Atlas Selected Arrow · Compass-Gold Theme · v0.88

## Purpose

The selected arrow was visually too red against the Atlas road network. v0.88
introduces a material-only theme anchored to the approved compass: dark antique
brass, pale brass highlights and preserved ivory structure.

## Locked elements

- V4.6 GLB and raster geometry;
- outer silhouette and alpha;
- body dimensions and map scale;
- 2.7-second vertical hover;
- stationary aura geometry;
- collision displacement and true-coordinate leader;
- MapLibre and manual-overlay mounting;
- original oxblood runtime assets.

## Runtime themes

- `compass-gold`: active default in v0.88;
- `selected`: approved oxblood theme retained unchanged.

Switch live with:

```js
QuietLedger.atlasSelectedPin.setTheme('compass-gold');
QuietLedger.atlasSelectedPin.setTheme('selected');
```

## Palette

- body emission: `177, 145, 91`;
- effect field: `156, 126, 78`;
- pale-brass highlight: `221, 204, 163`;
- local map light: `161, 132, 81` at 0.17 opacity.

The transformation preserves original luminance modelling, smoked-ivory planes,
cyan environmental reflections and every transparent edge.

## Build and validation

```bash
python3 tools/build-atlas-selected-arrow.py --theme compass-gold
python3 tools/build-atlas-selected-arrow.py --theme compass-gold --check
python3 tools/validate-atlas-selected-arrow.py
```

The patch installer generates the theme from the canonical local masters before
copying files, so no fake master or enlarged source is introduced.
