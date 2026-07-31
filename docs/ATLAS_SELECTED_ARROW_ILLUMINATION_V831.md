# Atlas Selected Arrow · Restrained Illumination v0.83.1

The v0.83 review light was rejected as too strong. v0.83.1 preserves the
approved denser arrow and faster 2700 ms hover, but reduces the map-light
contribution substantially.

## Committed restrained profile

```text
light size          116 px
light opacity       0.20
static blur         5 px
core alpha          0.100
mid alpha           0.028
field opacity       0.64 → 0.84
aura asset opacity  0.52
contact opacity     0.28 → 0.50
```

At the brightest point, the CSS-generated map light now contributes only a
faint local lift. Roads and labels remain readable, but the glow no longer
creates a second red disc around the marker.

## Locked

- approved V4.4 body;
- body density overlay at 0.26;
- 2700 ms hover cycle;
- zoom-adaptive scale;
- stationary aura geometry;
- no ring expansion;
- no rotation;
- no animated blur;
- six unique runtime images;
- three animated compositor groups.

## Modular live control

```js
QuietLedger.atlasSelectedPin.setAuraLight({
  enabled: true,
  size: 116,
  opacity: 0.20,
  blurPx: 5,
  colorRgb: '166, 36, 48',
  coreAlpha: 0.100,
  midAlpha: 0.028
})
```

Disable map illumination while preserving the raster aura:

```js
QuietLedger.atlasSelectedPin.setAuraLight({ enabled: false })
```

`reset()` restores the restrained v0.83.1 profile.
