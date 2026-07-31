# Atlas Selected Pin Mount Reliability · v0.79

## Evidence

The v0.78 CSS, configuration, and runtime scripts loaded, and physical campus
locations were selected, but the browser never requested any of the four pin
assets. The marker module therefore existed but did not mount an asset-bearing
DOM element.

## New mount order

1. Try the native MapLibre `Marker` constructor.
2. If unavailable or rejected, append the same modular marker to the map canvas
   container and position it with `map.project()`.
3. If both DOM engines fail, display the original MapLibre circle layer.

## Runtime diagnosis

```js
QuietLedger.atlasSelectedPin.getStatus()
```

Expected successful output contains either:

```js
{ mounted: true, mode: 'maplibre-marker', assets: 4 }
```

or:

```js
{ mounted: true, mode: 'manual-overlay', assets: 4 }
```
