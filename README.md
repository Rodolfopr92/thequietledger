# The Quiet Ledger · Browser Game v0.91

A scalable modular-monolith foundation for The Quiet Ledger, a modern occult browser RPG set in New York in 2018. The current vertical slice preserves the routed shell, live Atlas, responsive art systems and dossiers while establishing governed frontend, API, contract, canon and future gameplay boundaries.

## Start development

One-time setup:

```bash
cd "$HOME/quiet ledger browser game"
npm install
```

Start the frontend and development API together:

```bash
npm run dev:full
```

Open `http://127.0.0.1:8000/`. The frontend remains local-first. Open `http://127.0.0.1:8000/?transport=http#atlas` to exercise the HTTP adapters and development API.

The legacy-compatible static workflow remains available after generating the application entry:

```bash
node tools/build-app.mjs
python3 -m http.server 8000 --bind 127.0.0.1
```

The Atlas requires internet access for MapLibre, OpenFreeMap vector tiles, Google Fonts, and NOAA bathymetric data.

## Scalable application foundation

v0.91 separates editable templates, generated runtime entry, application lifecycle, services, repositories, shared contracts, canon snapshots, deterministic game-core commands and a development API:

```text
apps/web/        browser composition and bootstrap
apps/api/        development HTTP application
packages/        validation, contracts, canon and game-core boundaries
js/app/          application lifecycle, events and transport selection
js/services/     domain-facing service API
js/repositories/ local and HTTP adapters
tools/           deterministic generation, build, tests and validation
```

Architecture and workflow:

- `docs/SCALABLE_APPLICATION_ARCHITECTURE_V91.md`
- `docs/DEVELOPMENT_WORKFLOW_V91.md`
- `docs/adr/`

The root `index.html` is generated. Edit `apps/web/index.template.html`, `apps/web/src/templates/`, or `apps/web/app-manifest.json`, then run `npm run build:app`.


## Runtime and future backend boundary

v0.91 remains a local-first vertical slice, but page code now has a stable transport-neutral boundary:

```text
UI controllers → domain services → repository ports → local or HTTP adapters
```

Current local services expose Atlas, character, save-slot, and news operations through `window.QuietLedger.services`. A later backend can activate the HTTP adapters without changing page-level call shapes.

- Runtime configuration: `data/runtime-services-config.js`
- API contracts and client: `js/api/`
- Local and HTTP adapters: `js/repositories/`
- Domain services and container: `js/services/`
- Architecture doctrine: `docs/BACKEND_READINESS_AND_SERVICE_BOUNDARY_V90.md`
- Reliability changes: `docs/RUNTIME_RELIABILITY_V90.md`

The browser remains non-authoritative for future accounts, progression, inventory, economy, operations, combat, hidden discoveries, messages, markets, and rankings.

## Current pages

- **Home:** centered build-dispatch archive over the permanent skyline.
- **Atlas:** live Calibration Atlas with the layered compass, a translucent twenty-Zone focus index, and a Zone-to-location dossier hierarchy.
- **Dossiers:** data-driven character-card renderer and editor.
- **Sanctum, Grimoire, Operations, Factions, Market, Messages, Rankings:** structural prototype routes.

## Asset architecture

```text
art-source/                 archival source files and masters
assets/                     optimized runtime files only
dist/index.html             self-contained preview
```

The Greenwich Village zone art follows the same split:

- archival board, approved crop, and production master: `art-source/zones/greenwich-village/`
- reusable production cuts: `assets/zones/greenwich-village/`
- Atlas binding: `Z02 · University Campuses`, anchor `reference.nyuWashingtonSquare`

The ouroboros remains an approved reserve emblem:

- archival source and masters: `art-source/occult/ouroboros/`
- responsive runtime variants: `assets/occult/symbols/`

The sidebar uses the approved Compass as the foundation for a live resource HUD. In v0.76, Health, Mana, and Stamina use a corrected modular modern-terror system under `assets/ui/resource-hud/modern-vitals/`: steel chassis, trim, socket, ring, icon, animated cellular liquid, glass, state overlays, and status light are separate. Soul Points remain unchanged.

The permanent skyline master is:

```text
assets/backgrounds/new-york/master/new-york-night-approved-master.png
```

Production delivery uses responsive AVIF and WebP families for desktop, laptop, ultrawide, tablet, and mobile viewports.

## Build and validation

```bash
npm run build:web       # normal deployable build in dist/web/
npm run build:standalone
npm test
npm run validate
npm run check           # complete generation, test, build and validation gate
```

Validation covers:

- JavaScript syntax and route integrity
- local HTML/CSS asset references
- Atlas viewport and 20-Zone canon contract
- dossier, wordmark, compass, background, and occult assets
- image decoding and corruption checks
- ouroboros center/corner alpha
- absence of the removed circular backing plate
- responsive resource-HUD markup, liquid layers, meters, and runtime API
- exact duplicate payload detection
- zone-art dimensions, decoding, dedicated drawer crop, canonical anchor binding, and standalone delivery
- twenty unique Zone-navigation targets and Zone/location drawer structure

## Prototype status

Resource values, reputation, timers, and Home activities remain interface placeholders rather than approved game mechanics. See `docs/ADDITIONS_DISCLOSURE.md`.

The v0.69 consolidated baseline and patch workflow are recorded in `docs/PROJECT_BASELINE_AND_ART_PATCH_WORKFLOW_V69.md`; the v0.68 University golden-pattern rebuild is recorded in `docs/UNIVERSITY_ART_GOLDEN_PATTERN_V68.md`; the v0.67 campus-location hierarchy is recorded in `docs/UNIVERSITY_LOCATION_HIERARCHY_V66.md`; the v0.65 Atlas-index and compass-damping correction remains recorded in `docs/ATLAS_INDEX_COMPASS_V65.md`; the v0.64 compact-index correction remains recorded in `docs/COMPACT_ZONE_INDEX_V64.md`; the v0.63 compass and typography correction remains recorded in `docs/COMPASS_TYPOGRAPHY_V63.md`; the Zone index and location hierarchy remain documented in `docs/ZONE_INDEX_LOCATION_HIERARCHY_V62.md`; the underlying high-resolution restoration remains documented in `docs/WASHINGTON_SQUARE_HQ_V61.md`. Transition and Atlas-loading details remain in the v0.58 and v0.59 architecture notes. Full development history remains in `CHANGELOG.md`.


## v0.69 baseline

Start with `PROJECT_MAP.md`, `data/asset-catalog.json`, and `docs/PROJECT_BASELINE_AND_ART_PATCH_WORKFLOW_V69.md`. Future art changes should use `tools/apply-art-patch.mjs` rather than another full-project rebuild.

## v0.72 sidebar correction

The HUD is now compact, uses CSS-generated volumetric liquids, and the bilingual wordmark is locked into the legal footer rather than occupying the top of the sidebar.

## v0.73 cellular vital materials

The three vital bars use transparent animated WebP diffuse loops with static PNG reduced-motion fallbacks. Their motion is local and microscopic rather than directional. Fill changes clip the full vessel and do not resize the texture. Soul Points were deliberately excluded.

## v0.74 Health and secondary-resource correction

Health now uses a structured red cellular material that preserves the supplied normal Health color while borrowing only aligned luminance structure from the supplied poisoned variant. The four secondary resources are again contained in their compact row beneath Stamina. Mana, Stamina, and Soul Points are unchanged.


## v0.75 Modern Terror vital instruments

- Replaced medieval vital-bar ornament with modular 2018 steel and smoked-glass instrumentation.
- Corrected the liquid viewport to x=72, y=15, 286×32.
- Added automatic Normal, Low, and Critical visual states.
- Preserved Soul Points and secondary resource artwork.

## v0.76 vital reservoir correction

The nested animated liquid now receives explicit absolute positioning and fills
the exact 286×32 viewport. Initial fill percentages are present in HTML as a
pre-JavaScript fallback. Chassis and trim remain modular but use restrained
gradient masks and reduced optical weight so the liquid remains dominant.

## v0.77 resource asset URL correction

JavaScript still owns the resource asset registry, but every registry path is
now resolved through `new URL(path, document.baseURI).href` before it becomes a
CSS custom-property value. This prevents the browser from interpreting
`assets/...` relative to `styles/resource-hud.css`.

## v0.78 modular Atlas selected pin

The selected Atlas location is a MapLibre DOM marker built from four independent
assets: base, halo, pulse, and locator. Geometry, zoom scaling, durations,
opacity, and effect switches live in `data/atlas-selected-pin-config.js`.
The selection flow remains owned by `js/atlas-page.js`, which falls back to the
previous circle layer when the marker module is unavailable.


## v0.79 selected-pin mount reliability

The selected pin now has two modular DOM rendering engines. It prefers the
MapLibre Marker API and automatically falls back to a manual overlay whose
position is recalculated through `map.project()` on move, zoom, resize, and
render. The original circle layer remains installed as a final fallback.

## v0.80 layered focus pin

The selected pin retains its four runtime images while gaining three CSS-only
layers: blurred glass, directional sheen, and a luminous center. The base image
is partially transparent and screen-blended so the map remains visible beneath
the instrument.

The Atlas bridge now remounts before each selection and reaffirms coordinates
before and after every focus animation.


## v0.81 production selected arrow

The Atlas selected location uses the approved downward prismatic arrow under
`assets/ui/atlas/selected-arrow/`. The browser never loads the GLB. Six static
RGBA images are composed by CSS, with only `transform` and `opacity` animated.
The live aura uses the dim approved profile and remains fixed to the map plane.

Production commands:

```bash
python3 tools/build-atlas-selected-arrow.py
python3 tools/build-atlas-selected-arrow.py --check
python3 tools/validate-atlas-selected-arrow.py
```

Theme presets and geometry locks live under
`art-source/ui/atlas/selected-arrow/config/`. Public release is blocked until
the free seed's license is documented or the model is replaced by a clean-room
source.


## v0.82 adaptive selected arrow

The selected Atlas arrow is smaller at overview zooms and scales non-linearly
toward close location zooms. Its motion path is compositor-oriented: one body
transform, one grouped field opacity, and one contact-light opacity. MapLibre's
continuous `render` event is no longer used for marker synchronization.

Diagnostics:

```js
QuietLedger.atlasSelectedPin.getZoomProfile()
await QuietLedger.atlasSelectedPin.measureMotionFps(2500)
```


## v0.83.1 illuminated selected arrow
The selected arrow now uses a 2.7-second hover, a configurable density overlay, and a CSS-generated screen-blended aura light. All three are independently editable through `setMotion`, `setMaterial`, and `setAuraLight`.


## v0.83.1 restrained aura

The selected-arrow map illumination is now a faint local lift. The denser body and faster hover remain unchanged. Light size, opacity, blur, core alpha, and mid alpha remain independently tunable through `setAuraLight()`.


## v0.84 Atlas calibration

The Atlas Index now exposes more of the map through a compact readable glass
treatment. A small calibration button beside the Index heading controls the
pane and the modular selected marker without touching Zone canon or map
focus logic.

The selected arrow uses the approved V4.6 body. Its former wide red strip is
now a narrow internal oxblood filament. Full source lineage and the
deterministic pipeline are documented in
`docs/ATLAS_SELECTED_ARROW_AND_CONTROLS_V84.md`.


## v0.85 clean Atlas instrumentation

The Atlas calibration panel now controls compass opacity and persists it beside
the existing index and marker settings. Generated MapLibre attribution UI is
removed from the framed map; provider credits remain accessible in the Atlas
calibration panel. No compass image or map source is replaced.


## v0.86 Atlas contextual choreography

- three-state title cartouche;
- idle/active/selected Atlas Index glass hierarchy;
- label-aware selected-marker displacement with a true-coordinate leader;
- camera-settle dossier reveal sequencing;
- modular runtime configuration in `data/atlas-experience-config.js`.
## v0.87 Atlas cartouche and dossier hotfix

Location focus now retains the approved bilingual wordmark at the compact sidebar-lockup scale. Zone and location names remain in the Atlas Index and dossier rather than being repeated in the cartouche. Dossier content updates immediately during record changes; camera settlement and marker-collision resolution remain sequenced without blanking the drawer.


## v0.89 compass-gold arrow body correction

The active selected-arrow body now converts the complete oxblood material family
into the approved compass brass hierarchy. The original red theme remains intact
and selectable. Validation now measures the body pixels themselves, rejecting any
build where a gold effect field surrounds a substantially red arrow. Geometry,
alpha, motion, scale, and collision behavior remain unchanged.

## v0.88 compass-gold selected arrow

The Atlas selected destination now defaults to `compass-gold`, derived from the
approved compass antique-brass and ivory hierarchy. The original red V4.6 theme
remains available as `selected` and its runtime files are untouched.

```js
QuietLedger.atlasSelectedPin.setTheme('compass-gold');
QuietLedger.atlasSelectedPin.setTheme('selected');
```

Rebuild and validate the active gold derivative with:

```bash
python3 tools/build-atlas-selected-arrow.py --theme compass-gold
python3 tools/build-atlas-selected-arrow.py --theme compass-gold --check
python3 tools/validate-atlas-selected-arrow.py
```