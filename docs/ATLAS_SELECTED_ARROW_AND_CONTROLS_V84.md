# Atlas Selected Arrow and Controls · Production Record v0.84

## Approved runtime baseline

- project source requirement: v0.83.1;
- selected-arrow body: V4.6;
- outer silhouette: V4.3 lock, unchanged by V4.6;
- motion: V4.5 vertical hover;
- aura: fixed geometry, brightness-only field;
- browser strategy: transparent raster layers and CSS compositor animation;
- live GLB rendering: prohibited.

## V4.6 correction

The lower emissive spine had become a wide opaque red strip that read as a
second blade. V4.6 rebuilds that region as a dark structural seam containing a
narrow tapered oxblood filament. The canonical raster preserves the previous
alpha byte-for-byte. The GLB `emissive-spine` mesh is narrowed to 42 percent of
its previous width and receives lower emission, opacity, and a more harmonious
roughness value.

The stable V4.5 raster, GLB, and OBJ are retained under
`art-source/ui/atlas/selected-arrow/archive/v4.5/`. Runtime code loads only the
canonical V4.6 derivatives.

## Atlas configuration module

The control button sits beside the `ATLAS INDEX` heading. The panel is separate
from Atlas navigation and does not alter Zone records, focus logic, MapLibre
sources, or location bindings.

Persisted controls:

- Index glass opacity;
- Index row height;
- selected-marker zoom scale multiplier;
- body density overlay;
- hover cycle duration;
- CSS aura-light opacity.

Public API:

```js
QuietLedger.atlasControls.getConfig()
QuietLedger.atlasControls.configure({ markerScale: 0.9 })
QuietLedger.atlasControls.open()
QuietLedger.atlasControls.close()
QuietLedger.atlasControls.reset()
```

Selected-marker settings are forwarded through the existing modular API rather
than rewriting marker CSS directly.

## Visibility treatment

The Atlas Index defaults to 0.44 surface opacity, is narrower, and uses reduced blur and
shorter rows. Text keeps local shadow, active-row backing, and high-contrast
editorial typography. The title cartouche keeps its existing translucency but
uses a smaller wordmark footprint and reduced padding, revealing more map
without weakening brand recognition.

## Validation contract

Before integration:

```bash
bash validate.sh
```

After integration:

```bash
python3 tools/build-atlas-selected-arrow.py --check
python3 tools/validate-atlas-selected-arrow.py
node tools/validate-project.mjs
node tools/build-preview.mjs
```

The patch also checks JavaScript syntax, unique DOM IDs, expected HTML wiring,
transparent body corners, exact runtime dimensions, manifest hashes, canonical
GLB hash, archive retention, and absence of runtime references to archived
V4.5 files.

## Performance

The config panel adds no image files, WebGL contexts, or map render listeners.
It updates CSS variables only while a control is moved. The marker remains one
selected instrument with three animated compositor groups. The corrected body
has the same dimensions and decoded memory footprint as V4.5.

## Release restriction

The original external seed archive still lacks a verified license. Local
prototype use remains documented; public distribution remains blocked until the
license is resolved or the mesh is replaced with an original clean-room source.
