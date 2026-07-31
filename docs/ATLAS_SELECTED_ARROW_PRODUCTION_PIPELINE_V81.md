# Atlas Selected Arrow Production Pipeline · v0.81

## Runtime decision

The live project does not render the GLB. MapLibre receives one DOM marker made
from six static transparent layers: body, aura, rings, calibration, particles,
and contact light. The body animates with `transform: translateY()`. The five
map-plane layers animate opacity only. This avoids a second WebGL renderer,
real-time transmission, bloom, and environmental lighting.

## Canonical source

- `art-source/ui/atlas/selected-arrow/models/selected-arrow-master.glb`
- `art-source/ui/atlas/selected-arrow/masters/selected-arrow-body-master-512x1024.png`
- five 768×768 effect masters under `masters/effects/`
- the external seed is preserved under `source/` for provenance

The GLB hash and body dimensions are locked by `config/geometry-lock.json`.
Any geometry change must be separately approved and requires an intentional lock
update.

## Deterministic runtime build

```bash
python3 tools/build-atlas-selected-arrow.py
python3 tools/build-atlas-selected-arrow.py --check
python3 tools/validate-atlas-selected-arrow.py
```

The builder creates:

- body: 128×256 and 256×512
- effects: 192×192 and 384×384
- lossless WebP plus PNG fallback
- a runtime manifest with dimensions, bytes, checksums, and decoded-memory estimate

`--check` rebuilds in a temporary directory and rejects drift from committed
runtime files.

## Theme variants

`config/material-presets.json` defines selected, operation-blue, safehouse-green,
hostile-amber, and anomaly-violet presets. Only the approved selected theme is
built into the live root. A future variant is generated with:

```bash
python3 tools/build-atlas-selected-arrow.py --theme operation-blue
```

The builder preserves ivory planes and cyan environmental reflections while
remapping oxblood emission and tinting the map-plane effects. Generated variants
live under `assets/ui/atlas/selected-arrow/themes/<theme>/` and are not activated
until added to `data/atlas-selected-pin-config.js` and approved.

## Motion lock

- cycle: 3.2 seconds
- body travel: ±4 CSS pixels
- aura position: fixed at selected coordinate
- aura behavior: dim synchronized shine
- forbidden: rotation, scaling, ring expansion, lateral drift, animated blur
- reduced motion: static body and restrained fixed opacities
- hidden tab/marker: animations paused

## Performance budget

The live marker uses optimized static images. At 2× source resolution, the
complete WebP stack decodes below the 4 MiB asset budget. The browser loads only
one marker. No animated WebP is used in runtime. No GLB, Three.js scene, canvas
loop, or extra WebGL context is created.

Diagnostic console calls:

```js
QuietLedger.atlasSelectedPin.getStatus()
QuietLedger.atlasSelectedPin.getPerformanceProfile()
```

## Rollback and validation

The v0.81 patch uses the existing project patch system. It verifies v0.80,
backs up every overwritten file, runs the project validator and preview build,
and can be reverted with `node tools/rollback-last-patch.mjs`.

## Release block

The original free archive contained no license document. Local prototype use is
permitted for evaluation in this workflow, but public or commercial release is
blocked until provenance is documented or the mesh is replaced by an original
clean-room source.
