# Canon Contract

## Authority order

When the Atlas implementation and the source vault disagree, use this order:

1. explicit user instruction in the current project;
2. active atomic notes in the uploaded Quiet Ledger vault;
3. documented adaptation decision;
4. approved cartographic implementation;
5. archived monolith files;
6. assistant inference.

Assistant inference may propose a solution. It may not silently become canon.

## Source snapshot

The current registry was extracted from the uploaded `the quiet ledger.zip`.

Source-vault facts recorded in `data/atlas-canon.js`:

- root content version: v0.7.0, with older front matter still showing v0.6.0 in places;
- source setting: New York City, 2018;
- source ruleset: Chronicles of Darkness 2nd Edition;
- twenty Zone files;
- five load-bearing Zones;
- three invisible geographies;
- the discovery-only Scar rule.

The browser-game adaptation may diverge, but divergence requires a named decision.

## Reserved terminology

The vault already uses:

- **Layer 1–2** for common base merits and foundations;
- **Layer 3** for Groups;
- **Layer 4** for Factions.

The cartographic stack therefore uses:

- **Map Foundation**
- **Atlas Ornament**
- **Zone Overlay**
- **Gameplay Interface**

Do not reintroduce map “Layer 1–4” language.

## Zone contract

Each Zone has:

- an ID from Z01 to Z20;
- a canonical name;
- a subtitle;
- a full code;
- a primary pressure;
- designation, classification, and access framing;
- named anchors and key locations;
- Pressure, Influence, Counter, and Negative Tags in its source file;
- a Vibe and Narrative Function;
- a source path and, where applicable, a load-bearing reason.

A Zone is a pressure lens. It may be:

- one bounded place;
- a distributed institution class;
- a network;
- a corridor;
- an infrastructure system;
- an island or borough.

Therefore, do not assume every Zone can be rendered as one polygon.

Examples:

- Z06 Central Park can use bounded real geography.
- Z02 University Campuses requires multiple sites.
- Z07 Subway System is a network.
- Z10 Waterfront is a distributed edge and industrial system.
- Z16 Religious Institutions is a multi-site institutional class.
- Z19 Deep Sewers is partly hidden network geography.


## Source-conflict contract

Summary indexes are navigation aids. Active atomic notes carry the detailed canonical value when the two disagree.

Current recorded conflicts:

- Z03 subtitle: Index `Trauma Saturation`; atomic Zone file `The White Noise`.
- Z14 name: Index `JFK International`; atomic Zone file `JFK International Airport`.

Every conflict must be preserved in the machine-readable `sourceConflicts` collection. Do not silently overwrite one source with another.

## Validation contract

Run:

```bash
node tools/validate-project.mjs
```

A canon-affecting change is incomplete until this check passes. The validator confirms the twenty sequential Zones, eighty-two valid Zone Tags, primary-pressure agreement, load-bearing rules, translations, local references, and absence of retired runtime terminology.

## Load-bearing contract

The five load-bearing Zones are:

- Z06 Central Park
- Z07 The Subway System
- Z08 Large Cemeteries
- Z15 The Courts
- Z16 Religious Institutions

Their visual distinction should communicate structural consequence without implying that they are merely “higher level” or universally more dangerous.

## Scar contract

The vault is explicit: Scars are not marked on ordinary maps.

A Scar may appear only when a mechanic justifies discovery, such as:

- research;
- contact with a remembering entity;
- sufficient investigation;
- a revealed historical layer;
- an explicit narrator or story-state unlock.

A permanent public Scar-pin layer would contradict the source.

## Invisible-geography contract

The Underworld, Astral, and Shadow are not ornamental filters.

Each is a conditional map mode with its own sensory and mechanical logic:

- **Underworld:** entropy, filing, cold, weight, tolls;
- **Astral:** meaning becomes material;
- **Shadow:** parallel geography and zone-specific Gauntlet conditions.

They should not be flattened into three palette swaps.

## Physical-map contract

The Map Foundation may include real-world orientation information that is absent from the vault, provided it is labeled as cartographic context and does not become canon automatically.

Examples:

- roads;
- waterways;
- bathymetric context;
- borough labels;
- famous landmarks;
- non-Zone bridges.

Every custom feature should carry provenance.

## Adaptation conflicts requiring decisions

### Date

The vault is set in 2018. The browser-game brief has also used “present-day New York.”

Current action: keep the visible map date-neutral.

### Intellectual-property translation

The vault is written for Chronicles of Darkness. The browser game is intended as an original product.

Current action: use the vault as a design source, but do not silently expose or commercialize ruleset-specific splat terminology in the public interface.

### Real history versus fictional Scars

Real locations and infrastructure should remain factual. Supernatural history is fictional and should be clearly controlled by game-state visibility.

## Change discipline

Every future addition should be tagged in the changelog as one of:

- `vault-derived`
- `user-approved adaptation`
- `cartographic context`
- `assistant proposal`
- `unresolved`

## Physical-reference contract

A named Zone Anchor or Key Location may appear on the Map Foundation when all of the following are true:

- it is an ordinary physical place or surface facility;
- showing its name does not reveal hidden knowledge;
- the marker does not imply the full spatial extent of the Zone;
- the feature carries a valid Zone ID and provenance;
- its symbol remains visually subordinate to the future Zone Overlay.

Physical references must not encode:

- pressure type or intensity;
- load-bearing status;
- supernatural ownership;
- faction influence;
- hidden access routes;
- Scars or narrative hooks;
- current gameplay state.

A multi-site Zone may use several reference points. These points are a constellation of ordinary locations, not a boundary.

Regional context outside New York City must remain in a separate data collection with explicitly non-canon provenance. It may improve orientation, but it may not expand the setting or Atlas jurisdiction by implication.
