# The Quiet Ledger · v0.91 Project Map

Start here after extracting the ZIP.

- `index.html`: modular application entry
- `dist/index.html`: self-contained browser test build
- `js/`: page, shell, resource HUD, compass, map, and dossier behavior
- `js/api/`: transport-neutral API contracts and the single HTTP client
- `js/repositories/`: local and HTTP data adapters
- `js/services/`: domain services and dependency container
- `data/build-info.js`: centralized application version and schema identity
- `data/runtime-services-config.js`: local-versus-HTTP adapter selection
- `styles/`: design tokens and responsive layout
- `data/atlas-canon.js`: twenty-Zone canon
- `data/zone-navigation.js`: Zone and physical-location navigation
- `data/zone-art-registry.js`: runtime artwork bindings
- `data/asset-catalog.json`: canonical path and ownership map
- `assets/`: browser-delivery assets
- `assets/ui/resource-hud/`: live sidebar resource layers
- `assets/ui/resource-hud/modern-vitals/`: active modular chassis, icons, glass, state layers, and animated Health, Mana, and Stamina liquids
- `art-source/ui/resource-hud/modern-vitals/`: approved concept, vector masters, 572×64 working liquids, generator, and provenance
- `art-source/ui/resource-hud/`: approved HUD concept and masters
- `art-source/`: approved sources, masters, and documentation
- `art-packs/source-packages/`: immutable location-pack ZIPs
- `archive/`: rejected historical material, never loaded
- `tools/build-preview.mjs`: rebuild standalone preview
- `tools/validate-project.mjs`: project validation
- `tools/apply-art-patch.mjs`: future patch installer
- `tools/rollback-last-patch.mjs`: future patch rollback
- `docs/PROJECT_BASELINE_AND_ART_PATCH_WORKFLOW_V69.md`: workflow doctrine
- `docs/ATLAS_GOLDEN_PATTERN_STYLE_BIBLE.md`: environmental art style

## v0.72 sidebar correction

The HUD is now compact, uses CSS-generated volumetric liquids, and the bilingual wordmark is locked into the legal footer rather than occupying the top of the sidebar.

## v0.73 cellular vital materials

Health, Mana, and Stamina now use local microscopic animated diffuse assets. Soul Points remain the v0.72 implementation and were not altered.

## v0.74 Health and secondary-resource correction

- Health runtime files: `assets/ui/resource-hud/cellular-liquids/health-cellular-*`
- Health source fusion and provenance: `art-source/ui/resource-hud/cellular-liquids/`
- Secondary-resource layout: `styles/resource-hud.css`
- Mana, Stamina, and Soul Point assets are not replaced by this patch.


## v0.75 Modern Terror vital instruments

- Runtime module: `assets/ui/resource-hud/modern-vitals/`
- Source module: `art-source/ui/resource-hud/modern-vitals/`
- Live geometry and state rules: `styles/resource-hud.css` and `js/resource-hud.js`
- Soul Points remain bound to `assets/ui/resource-hud/soul-points/`.

## v0.76 vital reservoir visibility

- Liquid positioning and chassis gradient treatment: `styles/resource-hud.css`
- Initial fill fallback and version archive: `index.html`
- Runtime binding readiness marker: `js/resource-hud.js`
- No vital, Soul Point, compass, or secondary-resource asset was replaced.

## v0.77 asset URL resolution

- Absolute document-based resource binding: `js/resource-hud.js`
- Release archive and current build: `index.html`
- No CSS, image, animation, Soul Point, or secondary-resource asset changed.

## v0.78 Atlas selected pin

- Runtime registry: `data/atlas-selected-pin-config.js`
- Marker factory and public API: `js/atlas-selected-pin.js`
- Selection bridge and fallback: `js/atlas-page.js`
- Visual tokens and animation: `styles/atlas-selected-pin.css`
- Runtime assets: `assets/ui/atlas/selected-pin/`
- Canonical vector masters: `art-source/ui/atlas/selected-pin/`


## v0.79 selected-pin reliability

- Dual marker engine and diagnostics: `js/atlas-selected-pin.js`
- Successful-mount bridge and circle fallback: `js/atlas-page.js`
- Manual-overlay positioning: `styles/atlas-selected-pin.css`
- No selected-pin art asset changed.

## v0.80 layered focus pin

- Layered marker runtime: `js/atlas-selected-pin.js`
- Glass, sheen, core, neon and transparency tokens: `styles/atlas-selected-pin.css`
- Central visual/focus settings: `data/atlas-selected-pin-config.js`
- Focus reaffirmation and self-healing bridge: `js/atlas-page.js`
- No selected-pin raster asset was replaced.


## v0.81 Atlas selected-arrow production system

```text
art-source/ui/atlas/selected-arrow/
  models/selected-arrow-master.glb
  masters/selected-arrow-body-master-512x1024.png
  masters/effects/*.png
  config/geometry-lock.json
  config/material-presets.json
  config/motion-default.json
  config/export-targets.json

assets/ui/atlas/selected-arrow/
  body/{png,webp}/
  effects/{png,webp}/
  manifest.json

tools/build-atlas-selected-arrow.py
tools/validate-atlas-selected-arrow.py
```

The live Atlas loads six static raster layers. The GLB remains an editable source
master and is not added to MapLibre or another WebGL renderer.


## v0.82 adaptive selected-arrow runtime

- `data/atlas-selected-pin-config.js`
  - 128-pixel base stage;
  - non-linear zoom scaling from 0.68 to 1.00;
  - dim grouped field and contact-light motion settings.
- `js/atlas-selected-pin.js`
  - no MapLibre `render` listener;
  - requestAnimationFrame-batched zoom updates;
  - zoom and FPS diagnostic APIs.
- `styles/atlas-selected-pin.css`
  - three animated compositor elements;
  - grouped aura field;
  - `translate3d` body motion.
- `docs/ATLAS_SELECTED_ARROW_ADAPTIVE_MOTION_V82.md`
  - production rationale, tuning contract, and diagnostic commands.


## v0.83.1 selected-arrow appearance controls
- `config/appearance-default.json` records body-density and aura-light defaults.
- `data/atlas-selected-pin-config.js` exposes committed runtime values.
- `js/atlas-selected-pin.js` exposes `setMotion`, `setMaterial`, and `setAuraLight`.
- `styles/atlas-selected-pin.css` contains the body stack and CSS-generated map illumination layer.
- `docs/ATLAS_SELECTED_ARROW_ILLUMINATION_V83.md` records the production contract.


## v0.83.1 restrained aura

The selected-arrow map illumination is now a faint local lift. The denser body and faster hover remain unchanged. Light size, opacity, blur, core alpha, and mid alpha remain independently tunable through `setAuraLight()`.


## v0.84 Atlas visibility and selected-arrow production

- `styles/atlas-controls.css`: compact translucent Index, smaller title
  cartouche, and configuration instrument.
- `data/atlas-control-config.js`: stable defaults and range contracts.
- `js/atlas-controls.js`: persisted settings, accessibility, and public API.
- `art-source/ui/atlas/selected-arrow/archive/v4.5/`: retained superseded
  approved source.
- `art-source/ui/atlas/selected-arrow/docs/PRODUCTION_PIPELINE.md`: canonical
  source, build, validation, runtime, performance, and release contract.
- `docs/ATLAS_SELECTED_ARROW_AND_CONTROLS_V84.md`: integration record.


## v0.85 Atlas compass and credits

- `data/atlas-control-config.js`
  - adds absolute compass-opacity range and default.
- `js/atlas-controls.js`
  - persists and applies compass opacity;
  - exposes `setCompassOpacity()`.
- `js/map-runtime.js`
  - disables generated MapLibre attribution controls.
- `styles/map.css`
  - defensively suppresses attribution and logo controls.
- `index.html`
  - adds the Compass Opacity slider and accessible provider credits.
- `docs/ATLAS_COMPASS_OPACITY_AND_CREDITS_V85.md`
  - records scope, implementation, performance, and release caveat.


## v0.86 Atlas contextual choreography

- three-state title cartouche;
- idle/active/selected Atlas Index glass hierarchy;
- label-aware selected-marker displacement with a true-coordinate leader;
- camera-settle dossier reveal sequencing;
- modular runtime configuration in `data/atlas-experience-config.js`.
## v0.87 Atlas cartouche and dossier hotfix

- Compact location logo and state logic: `styles/atlas-experience.css`, `js/atlas-experience.js`
- Immediate dossier record visibility and camera choreography: `js/atlas-page.js`
- Experience timing contract: `data/atlas-experience-config.js`
- Release record and cache revisions: `index.html`
- Regression rationale: `docs/ATLAS_CARTOUCHE_AND_DOSSIER_HOTFIX_V87.md`
- JFK runway lines remain intentional Z14 runway-orientation references in `data/map-foundation-data.js` and `js/map-layers.js`.


## v0.89 compass-gold body correction

- Active material revision: `compass-gold-v2-complete-body`.
- The canonical V4.6 body master and GLB remain unchanged.
- Runtime gold files remain under `assets/ui/atlas/selected-arrow/themes/compass-gold/`.
- The builder now masks the entire oxblood family, applies a five-stop brass ramp, and rejects residual red.
- The approved red runtime remains under the root selected-arrow asset tree.
- Runtime cache revision: `compass-gold-2`.

## v0.88 compass-gold selected-arrow theme

- Active runtime: `assets/ui/atlas/selected-arrow/themes/compass-gold/`
- Preserved red runtime: `assets/ui/atlas/selected-arrow/`
- Theme registry: `data/atlas-selected-pin-config.js`
- Material presets: `art-source/ui/atlas/selected-arrow/config/material-presets.json`
- Deterministic builder: `tools/build-atlas-selected-arrow.py --theme compass-gold`
- Dual-theme validator: `tools/validate-atlas-selected-arrow.py`
- Design record: `docs/ATLAS_SELECTED_ARROW_COMPASS_GOLD_THEME_V88.md`

## v0.91 runtime reliability and backend boundary

- Standalone module graph: `tools/build-preview.mjs`
- Backend service test: `tools/test-service-boundary.mjs`
- Runtime regression test: `tools/test-runtime-reliability.mjs`
- Atlas selection cancellation: `js/atlas-page.js`
- Atlas initialization retry: `js/map-runtime.js`
- Backend boundary doctrine: `docs/BACKEND_READINESS_AND_SERVICE_BOUNDARY_V90.md`
- Reliability record: `docs/RUNTIME_RELIABILITY_V90.md`

## v0.91 scalable application workspace

```text
apps/
  web/
    app-manifest.json
    index.template.html
    src/main.js
    src/templates/
    src/generated/
  api/
    src/
    test/

packages/
  validation/
  contracts/
  canon/
  game-core/

js/app/
js/api/
js/repositories/
js/services/

tests/architecture/
```

### Source authorities

- Edit route and shell markup under `apps/web/src/templates/`.
- Edit route declarations, runtime order and style declarations in `apps/web/app-manifest.json`.
- Run `node tools/build-app.mjs` to regenerate root `index.html` and generated runtime files.
- Run `node tools/export-shared-data.mjs` after browser canon or sample-character changes.
- Use `apps/api/` only as a development HTTP adapter until production persistence and authentication are selected.
- Keep authoritative gameplay rules outside DOM controllers and register them through `packages/game-core`.

### Build outputs

- `dist/web/`: normal Vite production application.
- `dist/index.html`: self-contained QA snapshot.
- root `index.html`: generated legacy-compatible development entry.

See `docs/SCALABLE_APPLICATION_ARCHITECTURE_V91.md` and `docs/DEVELOPMENT_WORKFLOW_V91.md`.

