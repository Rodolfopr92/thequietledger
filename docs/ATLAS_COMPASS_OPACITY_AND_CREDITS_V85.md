# Atlas Compass Opacity and Map Credits · v0.85

## Scope

v0.85 is a presentation and configuration patch. It does not alter compass
rasters, map data, Zone canon, camera behavior, selected-arrow assets, or map
coordinates.

## Compass opacity

The Atlas configuration state now includes `compassOpacity`:

```js
QuietLedger.atlasControls.configure({ compassOpacity: 0.72 })
QuietLedger.atlasControls.setCompassOpacity(0.72)
```

The committed range is 0.35 through 1.00. The default is 0.96, matching the
previous desktop compass appearance. The control modifies the complete layered
instrument through `--atlas-compass-opacity`; it does not rewrite or recompress
any compass asset.

## Attribution-surface cleanup

The MapLibre constructor now uses `attributionControl: false`. Defensive CSS
also suppresses generated attribution and logo controls if a future style or
library update attempts to insert them.

Credits are not deleted. They are kept in the persistent Atlas calibration
panel:

- © OpenStreetMap contributors;
- OpenMapTiles;
- OpenFreeMap;
- NOAA Office for Coastal Management;
- MapLibre GL JS.

Provider attribution metadata remains in the map source configuration. Public
release should still receive a final provider-terms review because presentation
requirements can differ between data and hosting services.

## Runtime and performance

The compass control changes one CSS opacity value. It adds no image, network
request, WebGL layer, animation, or decoded texture memory. Disabling the
MapLibre attribution control removes DOM nodes rather than adding work.

## Validation

The patch validates JavaScript syntax, unique HTML IDs, compass range and API,
versioned cache references, disabled attribution control, hidden fallback
controls, provider-credit links, patch manifest, file list, and SHA-256 hashes.

## Visual QA

Focused desktop and mobile compositions were rendered and inspected. The full canonical MapLibre page remains a local validation step after patch application.
