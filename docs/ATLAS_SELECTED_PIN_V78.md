# Atlas Selected Pin · v0.78

## Purpose

The selected pin identifies the currently chosen Atlas location without turning
the map into a magical spectacle. It reads as an occult navigation instrument,
not a generic map pin.

## Modular structure

1. `base`: static blackened-steel housing, tarnished-brass edge, ivory core, and oxblood engraving.
2. `halo`: slow selected-state atmosphere.
3. `pulse`: one expanding surveillance-lock ring.
4. `locator`: optional thin vertical locator line.

## Configuration

All changeable values live in `data/atlas-selected-pin-config.js`:

- asset paths, including live replacement through `configure()`;
- base, halo, pulse, and locator dimensions;
- vertical offset;
- halo and pulse durations;
- pulse scale and opacity;
- zoom-dependent marker scaling;
- locator visibility threshold;
- effect switches.

The public runtime API is:

```js
QuietLedger.atlasSelectedPin.configure({
  geometry: { baseSize: 50 },
  animation: { pulseDurationMs: 4200 },
  effects: { pulse: false }
});
```

Call `reset()` to restore the packaged defaults.

## Selection behavior

`js/atlas-page.js` delegates selected coordinates to the marker module. When
the module is missing or fails to load, the original MapLibre circle layer is
installed automatically.

## Exclusions

- no vital-resource icon changes;
- no compass changes;
- no map label changes;
- no permanent Zone-marker changes;
- no Soul Point changes.

## Live asset replacement

The marker pictures carry `data-pin-layer` attributes. Calling `configure()`
with a replacement asset path updates the existing DOM marker without
rebuilding Atlas selection logic or reloading the page.
