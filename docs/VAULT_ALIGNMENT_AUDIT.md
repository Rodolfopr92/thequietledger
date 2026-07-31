# Vault Alignment Audit

## Result

The map is visually healthy, but the audit found one real terminology collision, one invented line of copy, several approved non-vault systems, and two unresolved adaptation conflicts.

Version 0.28 corrected the collision and invented copy. Version 0.29 carries that alignment onto the visible Map Foundation through restrained physical references rather than Zone graphics.

## What was missing and has now been added

| Missing source element | v0.28 action |
|---|---|
| Exact twenty-Zone registry | Added to `data/atlas-canon.js` |
| Zone codes and subtitles | Added |
| Primary pressures | Added and cross-validated against Pressure Tags |
| All 82 Pressure, Influence, Counter, and Negative Tags | Added |
| Zone Vibes and Narrative Functions | Added as source-only metadata |
| Canonical anchors and key-location names | Added as source metadata in v0.28; 44 physical references mapped in v0.29 |
| Load-bearing reasons | Added from the active load-bearing analysis |
| Five load-bearing Zone IDs | Added and validated |
| “Zones are pressure lenses, not scripts” doctrine | Added to the canon contract |
| “Scars are not marked on any map” rule | Added as a hard rendering rule |
| Underworld, Astral, and Shadow distinction | Added as future conditional-overlay metadata |
| Source-vault Base System layer terminology | Reserved to prevent naming collisions |
| Canonical Atlas subtitle | Added to the cartouche |
| Canonical city-memory principle | Replaced the invented tagline |
| Provenance on map features | Added to custom foundation data |
| Internal source contradictions | Recorded explicitly with atomic-note precedence |
| Repeatable drift validation | Added as `tools/validate-project.mjs` |


## Source-vault contradictions discovered

The vault is internally strong, but two active files disagree with the Atlas Index:

- **Z03:** the Index places `Trauma Saturation` in both subtitle and primary-pressure positions, while the active Zone file gives the subtitle `The White Noise`. The Zone file prevails for the subtitle.
- **Z14:** the Index says `JFK International`; the active Zone file says `JFK International Airport`. The Zone file prevails for the canonical name.

These were not silently normalized. They are recorded in `data/atlas-canon.js` under `sourceConflicts` and in the QA report.

## Additions made during this requested alignment pass

These are implementation safeguards, not new setting lore:

- a machine-readable canon registry enriched with all 82 Zone Tags, Vibes, Narrative Functions, and load-bearing reasons;
- a dependency-free validation tool for canon, localization, HTML, CSS assets, and retired terminology;
- provenance metadata on existing custom map features;
- documentation governing authority order and future rendering.

No new Zone, Scar, faction, supernatural event, New Jersey territory, or occult landmark was created.

## Added without explicit permission

These were assistant inventions rather than vault-derived or specifically requested decisions.

### 1. Invented tagline

Removed in v0.28:

```text
New York remembers. It always collects.
```

It was thematically adjacent to the vault but did not exist there.

Replaced with the vault’s actual principle:

```text
The city does not punish. It remembers.
```

### 2. Cartographic “Layer 1–4” architecture

The map implementation called its stack Layer 1, Layer 2, Layer 3, and Layer 4. That language was invented during prototyping and conflicts with the vault’s existing Base System terminology.

Corrected in v0.28:

- Map Foundation
- Atlas Ornament
- Zone Overlay
- Gameplay Interface

### 3. Outer Calibration Field

An “Outer Calibration Field” and “Outside City Ledger” treatment for New Jersey was suggested in conversation. It was not implemented.

The vault contains no New Jersey Zone. No such lore has been added.

## Non-vault additions made with direct user permission

These are not source canon, but the user requested or explicitly approved them:

- real MapLibre/OpenStreetMap geography;
- near-black land and deep-blue water;
- oxblood road hierarchy;
- coastal bloom;
- NOAA bathymetric treatment;
- hardware-style contrast/desaturation filter;
- custom survey cursor;
- frame and cartouche refinement;
- reactive compass;
- multilingual support;
- code-hygiene refactor;
- a famous-landmark reference layer;
- stronger crossings.

They remain in the project as adaptation and cartographic systems.

## Editorial choices made under broad permission

The user approved landmarks and crossings as categories, but the exact selections were chosen by the assistant.

### Reference landmarks selected by the assistant

- Statue of Liberty
- One World Trade Center
- Empire State Building
- Grand Central Terminal
- United Nations Headquarters
- Rockefeller Center
- Lincoln Center
- Apollo Theater
- Yankee Stadium
- Bronx Zoo
- New York Botanical Garden
- Unisphere
- Citi Field
- Brooklyn Navy Yard
- Parachute Jump
- Barclays Center
- St. George Ferry Terminal
- Fort Wadsworth

Only these have direct active-vault support as anchors or key locations:

- Grand Central Terminal, Z13
- St. George Ferry Terminal, Z01

The others remain useful real-world orientation references but are marked `user-approved-editorial-reference`.

### Crossing labels selected by the assistant

- George Washington Bridge
- Queensboro Bridge
- Williamsburg Bridge
- Manhattan Bridge
- Verrazzano–Narrows Bridge
- RFK Bridge

The vault makes the Brooklyn Bridge a Zone. The other crossing labels are cartographic context.

## Current alignment by subsystem

| Subsystem | Status |
|---|---|
| Real physical geography | Aligned with the visible-surface doctrine |
| Twenty Zones | Source registry complete; every Zone has physical Map Foundation context; gameplay overlay not implemented |
| Load-bearing Zones | Source registry complete; visual grammar not implemented |
| Scars | Correctly absent from the permanent map |
| Invisible geographies | Not implemented, which is safer than a generic visual filter |
| Roads | Approved adaptation, not vault canon |
| Water and bathymetry | Approved cartographic context |
| Landmarks | Provenance now explicit |
| Cartouche | Corrected to vault language |
| Compass | Approved ornament |
| New Jersey / western fringe | Five real-geography context labels added; no supernatural or playable content added |
| Setting year | Unresolved |
| Original-IP translation | Unresolved |

## Important interpretation of the “empty” western view

The vault’s Calibration Atlas is a New York Zone system. The empty western area is not a missing canon Zone. It is physical context outside the twenty-Zone registry.

Version 0.29 uses the cartographic option rather than inventing lore. It adds faint labels for New Jersey, Jersey City, Newark, the Hudson Palisades, and the Hackensack Meadowlands. These are marked `editorial-real-geography-context` and can be disabled with `?context=off`.

No supernatural New Jersey lore, Zone, faction, pressure field, or playable extension was added.

## Rule going forward

Every new feature should answer two questions in its data or documentation:

1. Where did this come from?
2. Does it alter canon, or only presentation?


## v0.29 visible-map disclosure

### Vault-derived additions

The Map Foundation now contains 44 city-scale point references taken from active Zone Anchors or Key Locations. They are represented as small survey rings and staged by zoom. The points cover universities, hospitals, subway interchanges, cemeteries, penal facilities, waterfront infrastructure, libraries, courts, religious institutions, museums, Newtown Creek, and Governors Island fortifications.

These points do not reveal Zone pressure, access state, hidden routes, ownership, load-bearing status, Scars, or supernatural interpretation.

### Editorial additions made during implementation

The following five western labels are not in the vault:

- New Jersey
- Jersey City
- Newark
- Hudson Palisades
- Hackensack Meadowlands

They were added solely to resolve the visually empty metropolitan fringe. Their names refer to ordinary real geography, and their provenance is explicit in runtime data.

### Coordinate authority

The vault provides names, not coordinates. The physical point placements are implementation coordinates suitable for city-scale orientation, not survey-grade or parcel-grade geometry. This is a cartographic implementation decision, not a canon addition.
