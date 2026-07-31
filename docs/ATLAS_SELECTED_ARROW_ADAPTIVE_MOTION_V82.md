# Atlas Selected Arrow · Adaptive Scale and Motion v0.82

## Purpose

The v0.81 arrow was visually successful but too large at the city-wide Atlas
zoom. Its animation could also appear stepped or low-frame-rate even though the
browser was using CSS animation.

## Size correction

The base marker geometry is reduced from a 160-pixel stage to a 128-pixel stage.
The body falls from 56 × 112 CSS pixels to 42 × 84 CSS pixels.

The marker now uses a stronger non-linear zoom profile:

- zoom 7: scale 0.68;
- zoom 10: approximately 0.79;
- zoom 12: approximately 0.89;
- zoom 14: scale 1.00.

This keeps the arrow subordinate at metropolitan overview while allowing it to
become clearer as the player approaches a specific location.

## Motion diagnosis

A screenshot cannot reveal frame cadence, so the live FPS could not be measured
from the supplied image. The v0.81 implementation nevertheless contained three
avoidable sources of visual stutter:

1. the marker synchronized style state on MapLibre's `render` event;
2. five screen-blended effect layers animated opacity independently;
3. the body used a filtered 2D transform rather than an explicit compositor
   transform.

## Motion correction

v0.82:

- removes the MapLibre `render` listener;
- updates zoom scale only on `zoom` and `resize`;
- batches zoom writes through `requestAnimationFrame`;
- ignores scale changes smaller than 0.0025;
- groups aura, rings, calibration, and particles into one composited field;
- reduces the live animation topology to three animated elements;
- uses `translate3d` for the body;
- uses one restrained static drop shadow;
- preserves the 3.2-second up-and-down rhythm;
- keeps the aura fixed to the map coordinate.

## Live diagnostics

After applying the patch, use:

```js
QuietLedger.atlasSelectedPin.getZoomProfile()
QuietLedger.atlasSelectedPin.getPerformanceProfile()
await QuietLedger.atlasSelectedPin.measureMotionFps(2500)
```

`measureMotionFps` measures the page's `requestAnimationFrame` cadence. It does
not fabricate a fixed result. A 60 Hz display should normally report close to
60 FPS when the tab is visible and the system is not under load.

## Modular controls

Temporary live tuning remains available:

```js
QuietLedger.atlasSelectedPin.configure({
  geometry: {
    bodyWidth: 38,
    bodyHeight: 76
  },
  zoom: {
    minimumScale: 0.62,
    maximumScale: 0.94
  },
  animation: {
    cycleMs: 3500,
    hoverDistancePx: 3
  }
})
```

`reset()` restores the documented v0.82 defaults.

## Preserved

- V4.4 arrow body;
- dim stationary aura artwork;
- all raster assets;
- GLB source master;
- selected-coordinate logic;
- Zone and location focus behavior;
- asset-generation pipeline;
- memory budget.
