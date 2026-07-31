# Building the Calibration Atlas

This document records the method used to construct The Quiet Ledger’s New York map so the same reasoning can be reused in other browser-game and cartographic-interface projects.

## 1. Begin with a layer contract

The most important decision was not a color. It was deciding what each layer is allowed to know.

### Map Foundation: permanent city

Contains stable physical facts:

- coastlines and water;
- roads, rail, crossings, runways;
- borough and broad district orientation;
- famous landmarks useful for navigation;
- bathymetric context.

### Atlas Ornament: map object

Contains the apparatus that makes the geography feel like an authored Atlas:

- frame and corner marks;
- title cartouche;
- scale and coordinates;
- compass.

### Zone Overlay: game state

Will contain information that changes:

- territorial Zones;
- occult pressure;
- active routes;
- node states;
- hover, selection, and mission signals.

This separation prevents permanent geography from competing with gameplay and prevents decorative effects from masquerading as information.

## 2. Use real geography first

Several early visual directions failed because generated or low-resolution maps could not preserve New York’s actual geometry. The successful foundation uses MapLibre GL JS with real vector tiles.

The lesson is transferable:

> When geography affects play, aesthetics must be built on top of authoritative geometry rather than used as a substitute for it.

Vector rendering also preserves line quality under zoom and avoids the blurred-label problem of pre-rendered raster artwork.

## 3. Constrain the camera as a product decision

A game map should not inherit generic consumer-map freedom automatically.

The Atlas defines:

- playable bounds containing all five boroughs;
- slightly looser pan bounds for comfortable repositioning;
- a maximum zoom that stops before address-level browsing;
- a dynamic minimum zoom equal to the whole-city fit on the current viewport.

The minimum zoom must be recalculated after resizing or device rotation. A value captured only at startup can clip the city or create excess margins later.

## 4. Restyle the provider instead of fighting it blindly

The base style is inspected at runtime. Layers are classified by:

- MapLibre layer type;
- style-layer ID;
- vector `source-layer` name.

The Atlas then:

- suppresses provider symbols and POI clutter;
- flattens land into one continuous material;
- recolors water;
- establishes a road hierarchy;
- retains only useful rail, waterway, boundary, and transportation structure.

### The contract risk

Runtime semantic matching is useful during prototyping but fragile in production. An external provider can rename a layer and silently alter the result.

The production cure is to freeze and version:

1. the style JSON;
2. source-layer assumptions;
3. glyph and sprite dependencies;
4. a small visual-regression image set.

## 5. Constructing the coastal bloom

### Failed attempt: searching for a coastline layer

The first bloom implementation searched for line layers named `coastline` or `shoreline`. The Liberty style represented the coast mainly as the edge of a water polygon, so the search legitimately found nothing.

### Correct approach: derive linework from water geometry

MapLibre can render the boundary of a polygon source as a line layer. The bloom therefore reuses the real water polygon source and source-layer.

### Failed attempt: tracing every water layer

Several filtered water layers overlapped. Semi-transparent strokes accumulated at narrow channels, tile boundaries, and polygon intersections, producing electric dots.

### Correct approach: one canonical water layer

Candidate water fills are scored. The broadest, least-filtered base layer is selected. Four strokes are then stacked:

1. wide low-opacity aura;
2. narrower turquoise middle band;
3. sharp cyan edge;
4. fine pale lip.

Round caps and joins reduce junction artifacts. The opacity falloff is intentionally nonlinear.

### General lesson

When translucent geometry glows unexpectedly, inspect **how many geometries are being drawn at the same position** before tuning the color. The problem may be additive topology rather than excessive opacity.

## 6. Bathymetry without invented depth

A simple distance-from-coast gradient can look plausible but is not bathymetry. Dredged channels can run close to shore and offshore shelves can remain shallow.

The Atlas therefore uses a real NOAA bathymetric contour raster service. It is rendered as a subdued overlay below roads and labels and above the base water.

The current hierarchy is:

```text
coastline lip
coastal bloom
NOAA depth contours
base water
```

The contours are desaturated and restricted to very low opacity so the map does not turn into a nautical chart.

### Honest scope

This is a contextual bathymetric treatment. It is not:

- a live tide or water-level system;
- a navigation product;
- a complete locally processed BlueTopo DEM;
- a promise that every visible survey has equal age or density.

For a later production upgrade, preprocess a controlled bathymetric dataset into local raster or vector tiles and render a few feathered tonal ranges with the source datum documented.

## 7. Roads and crossings

Roads carry both orientation and future gameplay potential, so their hierarchy is intentionally prominent.

### Road palette

- motorway/trunk: brightest oxblood;
- primary: strong red-wine;
- secondary/tertiary: muted wine;
- local: charcoal with a red undertone.

### Crossings

Bridges should feel structurally distinct without becoming Zones by default. Where the provider exposes bridge layers, the Atlas gives them:

- aged-bone casing;
- oxblood core;
- slightly higher opacity.

Tunnels become dimmer and dashed. Editorial labels enter only at closer zoom levels.

Do not hand-draw bridge geometry merely to guarantee a visual. Prefer the real basemap geometry, and use custom geometry only when a deliberate permanent anchor requires it and can be verified.

## 8. Landmark curation

The goal is orientation, not completeness.

A landmark belongs in the Map Foundation when it helps the player recognize or mentally partition the city even when it is not a strategic Zone.

The Atlas uses four categories:

| Category | Symbol logic |
|---|---|
| Monument | diamond with central mark |
| Institution | squared cross |
| Culture | eight-point star |
| Transport | ring and crosshair |

Symbols are generated as tiny high-DPI canvas images and registered once with MapLibre. Names are staged by importance and zoom.

### Curation rules

- keep the entire city under roughly two dozen permanent landmark anchors;
- show symbols before names;
- avoid ordinary pins;
- do not duplicate area labels already doing the same orientation work;
- reserve stronger marks, glow, and interaction for the Zone Overlay.

## 9. Post-render contrast treatment

The canvas uses:

```css
filter: contrast(1.08) saturate(.85);
```

This is not a true sharpening kernel. It increases perceived crispness by deepening dark separation and reducing ambient color competition. It is applied only to the MapLibre canvas, leaving ornament and future UI untouched.

Always provide an A/B switch. In this project:

```text
?sharpen=off
```

## 10. Making the compass feel alive

The compass is divided into fixed and moving SVG groups.

### Fixed

- outer housing;
- cardinal letters;
- true-north lancet.

### Moving

- tracery ring;
- secondary needles;
- central mechanism.

Signals:

- pointer position produces subtle parallax;
- map drag produces lag opposite movement;
- zoom velocity changes scale and rotation briefly;
- idle drift prevents total stillness.

JavaScript writes CSS variables through one `requestAnimationFrame` loop. Rendering stops after the values settle. Reduced-motion preferences reset the instrument to neutral.

The important principle is asymmetry: the instrument may react, but north remains authoritative.

## 11. Localization as map architecture

Localization is applied before custom text layers are created, so GeoJSON feature properties already contain translated names.

The translation catalog includes:

- ornament copy;
- accessibility labels;
- boroughs and districts;
- waterways;
- crossings;
- landmarks.

A completeness validator compares every locale to English. Browser storage is treated as optional rather than guaranteed.

For future live language switching without reload, custom GeoJSON source data should be regenerated and assigned through `source.setData()`.

## 12. Code-hygiene refactor

Rapid visual iteration produced two predictable forms of debt:

1. one very large JavaScript file containing unrelated responsibilities;
2. CSS override strata labeled by version.

The v0.27 refactor separates:

- configuration and defensive utilities;
- editorial data;
- map styling;
- custom layers;
- compass motion;
- lifecycle/bootstrap;
- CSS tokens, page, map, ornament, and responsive concerns.

### Idempotence

Every source, image, and layer is guarded before creation. This prevents duplicate-ID errors during future style reloads and development hot refreshes.

### Diagnostics

Style mutation helpers catch provider-contract failures, but warnings appear only under `?debug=1`. This keeps production quiet without making development blind.

### No visual-change rule

Refactors of visual systems should first preserve output exactly. New features can then be layered on a clean base. Mixing a large refactor with uncontrolled aesthetic changes makes regressions difficult to diagnose.

## 13. A reusable workflow

For similar projects:

1. define the permanent, ornamental, gameplay, and interface layers;
2. choose real geographic data and a renderer;
3. constrain camera behavior to the product’s scale;
4. inventory provider layers before styling;
5. suppress generic map clutter;
6. establish land, water, and transportation hierarchy;
7. build effects from real geometry;
8. verify translucent overlaps and topology;
9. add only curated orientation anchors;
10. expose A/B flags for every controversial treatment;
11. freeze the base before adding gameplay;
12. modularize before the first major interactive layer.

## 14. Production path

The next technical maturation would be:

- TypeScript and Vite;
- MapLibre installed locally rather than loaded from a CDN;
- self-hosted fonts;
- frozen style JSON;
- controlled PMTiles for NYC;
- preprocessed local bathymetry;
- source-schema tests;
- screenshot regression tests at canonical viewport sizes;
- one complete Zone vertical slice.

The Map Foundation should now change only when a permanent physical-city requirement is discovered. Its purpose is to become quiet infrastructure beneath the game.


## Vault-alignment workflow

Before adding a visual system:

1. search the active atomic vault notes;
2. identify whether the feature is canon, adaptation, or real-world context;
3. record provenance in data;
4. check whether the proposal conflicts with reserved terminology;
5. add the decision to the changelog;
6. do not promote an assistant proposal to canon silently.

### Rendering source concepts

Some vault concepts are intended to be visible only after discovery:

- Scars;
- faction territories;
- supernatural pressure;
- invisible geographies;
- hidden infrastructure.

The Map Foundation must not reveal them simply because the renderer can.

### Avoiding terminology collisions

Project terminology should be checked against the wider design vault before naming code modules. The abandoned map “Layer 1–4” terminology collided with the Base System and was replaced by Map Foundation, Atlas Ornament, Zone Overlay, and Gameplay Interface.

### Provenance is part of map data

Custom map features should carry a provenance field. Recommended values:

```text
vault-zone
vault-anchor
vault-key-location
real-geography-context
user-approved-editorial-reference
assistant-proposal
```

This makes later audits mechanical instead of archaeological.

## Canon drift prevention

A visual prototype can remain technically healthy while drifting away from its design source. The v0.28 alignment pass introduced a separate source registry instead of relying on conversation memory.

The registry records:

- all twenty Zones;
- eighty-two Zone Tags and their effects;
- Vibe and Narrative Function text;
- designations, classifications, access framing, anchors, and key locations;
- five load-bearing reasons;
- Scar visibility doctrine;
- invisible-geography policy;
- internal source contradictions and their resolution.

The active atomic notes outrank summary indexes when they disagree. Such disagreements must remain visible in `sourceConflicts`; normalization without a record simply creates a quieter form of drift.

Run after changes:

```bash
node tools/validate-project.mjs
```

The tool checks canon cardinality and sequencing, Zone Tag types, primary-pressure matching, load-bearing rules, translation completeness, HTML IDs, local references, CSS assets, and retired terminology. The useful lesson is simple: canon should be testable data, not atmosphere remembered by whoever touched the project last.


## 15. Translating a lore vault into permanent map context

A design vault often mixes three spatial categories:

1. ordinary physical places;
2. gameplay regions and pressures;
3. hidden or conditional knowledge.

Do not render all three merely because they appear in the same source note. For the Quiet Ledger alignment pass, each Zone was decomposed into:

- **physical references:** named campuses, hospitals, terminals, cemeteries, courts, institutions, and infrastructure suitable for the permanent map;
- **Zone semantics:** pressure, influence, counters, negative effects, access rules, and load-bearing status reserved for the Zone Overlay;
- **discovery content:** Scars, invisible geographies, hidden tunnels, supernatural ownership, and narrative hooks withheld from the ordinary map.

### Use points as references, not counterfeit boundaries

The vault names many multi-site Zones but does not define formal polygons. Drawing a campus, hospital, waterfront, or religious-institution Zone boundary without source geometry would convert narrative scope into invented cartography.

The safe intermediate representation is a staged point constellation:

- small survey rings at city scale;
- names only at closer zoom;
- provenance and Zone ID in data;
- no pressure color, ownership fill, or selected-state behavior;
- a URL flag for direct removal during comparison.

### Treat empty context honestly

A rectangular viewport around a discontinuous city can expose large non-playable regions. The choices are to constrain the camera, add ordinary geographic context, or redesign the composition. Inventing lore to fill the gap is the worst option.

Version 0.29 adds only faint real-geography labels to the western fringe. They are stored separately from canon references and marked as editorial context.

### Validate coverage without confusing coverage with gameplay

The validator confirms that every Zone has at least one permanent physical reference. This does not mean every Zone is rendered. It means the base map contains enough ordinary geography for the future Zone Overlay to attach to without appearing from nowhere.
