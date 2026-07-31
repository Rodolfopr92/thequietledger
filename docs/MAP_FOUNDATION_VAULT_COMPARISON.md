# Map Foundation vs. Source Vault

## Purpose

This audit determines which parts of the Quiet Ledger vault belong on the permanent physical map and which must wait for conditional gameplay layers.

The governing distinction is:

- **Map Foundation:** stable, ordinary physical geography that helps orientation.
- **Zone Overlay:** pressure lenses, gameplay selection, influence, counters, negative effects, and load-bearing status.
- **Conditional overlays:** Invisible Geographies, hidden infrastructure, faction territory, discovered Scars, and other knowledge the player does not possess by default.

A physical reference may be shown without revealing its Zone function. A hospital can exist on the map as a hospital while its Trauma Saturation remains hidden until the Zone system is active.

## Comparison result

| Zone | Permanent physical context now represented | Reserved for Zone Overlay or discovery |
|---|---|---|
| Z01 Staten Island | Borough label, St. George terminal, Fresh Kills, Snug Harbor | Jurisdictional Ambiguity, sovereignty pressure, unseen territory |
| Z02 University Campuses | Columbia, NYU, Fordham, The New School | Multi-site Zone extent, Cognitive Attrition, institutional access |
| Z03 Major Hospitals | Bellevue, NewYork-Presbyterian, Kings County, Mount Sinai | Trauma Saturation, morgue/ward pressure, credential states |
| Z04 Times Square | Square marker, label, Port Authority | Neon Blindfold pressure, backstage and sublevel networks |
| Z05 Chinatown | District label, Confucius Plaza | Silent Maze pressure, relational access, basement networks |
| Z06 Central Park | Park label and real basemap silhouette | Boundary Dissolution, load-bearing state, internal occult anchors |
| Z07 Subway System | Rail styling plus Union Square, Atlantic Terminal, 168th Street | Whole network as a Zone, abandoned stations, service corridors, Liminal Drift |
| Z08 Large Cemeteries | Green-Wood, Woodlawn, Calvary, Trinity Church Cemetery | Thanatic Density, load-bearing state, spirit ecology |
| Z09 Penal Complex | Rikers, Manhattan Detention Complex, Vernon C. Bain Center | Carceral Stagnation, holding tunnels, internal authority |
| Z10 Waterfront | Gowanus Canal, Red Hook Grain Terminal, Sunset Park piers, Hunts Point | Rust Belt pressure, derelict access, faction use |
| Z11 Great Libraries | NYPL Schwarzman Building, New-York Historical Society | Memory Vault pressure, restricted collections, the 1912 Grimoire Scar |
| Z12 Coney Island | District label, Cyclone, Aquarium, Parachute Jump | Structural Rot, winter pressure, hidden Steeplechase remnants |
| Z13 Midtown | District label, Grand Central, road and tower context | Institutional Inertia, corporate subbasements, Zone extent |
| Z14 JFK Airport | Airport label and runway orientations | Transit Purgatory pressure, terminal/cargo access states |
| Z15 Courts | 60 Centre Street, 100 Centre Street, Surrogate's Court | Procedural Attrition, load-bearing legitimacy, underground connection |
| Z16 Religious Institutions | St. Patrick's, Trinity, St. John the Divine, Riverside, Islamic Cultural Center | Consecrated Weight, load-bearing metaphysics, belief-dependent effects |
| Z17 Museum Mile | Corridor, label, Met, Guggenheim, Jewish Museum, El Museo | Historical Weight, collection pressure, storage and conservation access |
| Z18 Brooklyn Bridge | Main span line and label | Threshold Stress, towers, anchorages, underside access |
| Z19 Deep Sewers | Newtown Creek treatment plant and surface waterways | Sewer network, Water Tunnel No. 3, decommissioned sections, Digestive Attrition |
| Z20 Governors Island | Island label, Fort Jay, Castle Williams | Administrative Void, southern-half pressure, seasonal access logic |

## Runtime additions in v0.29

### Vault-derived physical references

`data/map-foundation-data.js` now contains 44 points tagged as either:

- `vault-physical-anchor`
- `vault-key-location`

They are rendered as restrained survey rings. They are not Zone markers and do not expose pressure, tags, load-bearing status, supernatural ownership, or narrative hooks.

### Existing coverage retained

Several Zones were already represented through approved Map Foundation features:

- Times Square point;
- Museum Mile corridor;
- Brooklyn Bridge line;
- JFK runways;
- Central Park, Coney Island, Rikers Island, Governors Island, Midtown, and Staten Island labels;
- Grand Central Terminal and St. George Ferry Terminal landmarks.

These are counted when validating that all twenty Zones have at least one physical reference.

## Explicit non-vault additions

Five labels were added to make the western metropolitan context legible:

- New Jersey;
- Jersey City;
- Newark;
- Hudson Palisades;
- Hackensack Meadowlands.

These labels are real-geography editorial context. They do not imply Quiet Ledger Zones, occult jurisdiction, playable territory, or an expansion of canon beyond New York City. Their provenance is `editorial-real-geography-context`.

They can be disabled with:

```text
?context=off
```

The 44 vault-derived reference points can be disabled independently with:

```text
?canonrefs=off
```

## What was deliberately not added

- Zone polygons or colored territories;
- pressure heatmaps;
- load-bearing highlights;
- Scars;
- Underworld, Astral, or Shadow filters;
- faction boundaries;
- invisible sewer and abandoned-subway geometry;
- supernatural New Jersey content;
- invented municipal boundaries;
- full campus, hospital, court, cemetery, or religious-institution footprints.

## Coordinate caveat

The vault supplies names and narrative roles, not survey coordinates. The point coordinates in the Map Foundation are editorial placement coordinates for orientation at city scale. They should be independently verified against a frozen production dataset before public release or detailed neighborhood-scale zooming.

## Validation rule

The project validator now confirms:

- 44 vault physical references;
- 5 regional context labels;
- valid localization keys in all supported languages;
- valid Zone IDs on every canon reference;
- at least one permanent physical reference for each of the twenty Zones.
