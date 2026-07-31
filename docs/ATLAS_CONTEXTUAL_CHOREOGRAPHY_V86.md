# Atlas Contextual Choreography v0.86

## Scope

v0.86 implements four Atlas refinements without adding decorative systems:

1. contextual title-cartouche collapse;
2. adaptive Atlas Index glass opacity;
3. selected-marker label collision avoidance;
4. staged camera and dossier choreography.

## Cartouche states

- `overview`: the complete Quiet Ledger cartouche remains unchanged;
- `zone`: the wordmark contracts and the Zone designation replaces the overview copy;
- `location`: the image wordmark collapses into a narrow `THE QUIET LEDGER · Z##` seal with the location name.

The Atlas Index rises as the cartouche contracts, returning more of Manhattan to the map.

## Adaptive Index glass

The index surface is a separate pseudo-element. Text, icons, and selected rows never fade.

- idle surface: derived from the active setting and clamped to 0.34–0.40;
- pointer or keyboard focus: configurable active surface, default 0.62;
- selected row backing: 0.82;
- idle delay: 1500 ms;
- blur remains static and is never animated.

The existing Atlas calibration slider now controls active glass. v0.85 settings migrate from the old storage key while preserving compass and marker preferences.

## Marker collision avoidance

The selected arrow remains geospatially anchored to its true coordinate. After camera settlement, the runtime queries rendered Atlas label layers around the arrow body. When a nearby candidate position produces fewer label collisions, the visible marker stack is displaced by at most 18 px and a thin oxblood leader filament connects it to the true coordinate.

The fallback is always zero displacement. No geography is falsified.

## Camera and drawer choreography

Selection now runs in four ordered phases:

1. selected marker updates immediately;
2. the empty drawer frame reserves its final width;
3. the map flies or fits within the settled stage;
4. 130 ms after camera settlement, dossier artwork and prose reveal.

A serial token cancels stale transitions during rapid selection changes. A timed fallback prevents a missing `moveend` event from trapping the drawer in a pending state.

## Public diagnostics

```js
QuietLedger.atlasExperience.getStatus()
QuietLedger.atlasSelectedPin.getStatus()
```

The selected-pin status now reports its visual offset and reason.
