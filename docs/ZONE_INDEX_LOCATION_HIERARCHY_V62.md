# v0.62 · Zone Index and Location Hierarchy

## Canon distinction

The Calibration Atlas now treats a **Zone** and a **physical location** as separate records.

A Zone is a pressure lens defined by the canonical vault. It may be:

- a bounded site;
- a distributed institution;
- a corridor;
- an infrastructure network;
- a borough or island;
- a collection of related anchors across several boroughs.

A selected location is only one physical expression of that Zone. It does not collapse the Zone into a single point or imply that the illustration depicts the entire pressure profile.

## Drawer hierarchy

The Atlas dossier now renders information in this order:

1. canonical Zone identity and subtitle;
2. optional location artwork;
3. selected physical location and representative-anchor status;
4. scope explanation connecting the location to the broader Zone;
5. Narrative Function from the source vault;
6. designation, classification, access, pressure and canonical anchors;
7. active tags;
8. Vibe / atmosphere from the source vault.

For the first art-enabled record:

- **Zone:** Z02 · University Campuses · The Ideological Crucible
- **Selected location:** Washington Square Park
- **Context:** Greenwich Village · NYU
- **Artwork binding:** `reference.nyuWashingtonSquare`

## Twenty-Zone navigator

A translucent, blurred index preloads all twenty canonical Zones from `data/atlas-canon.js`.

Each Zone has one representative focus target drawn from existing permanent labels, canonical references or landmark anchors in `data/map-foundation-data.js`. Selecting a Zone:

- activates its index row;
- opens the Zone record;
- marks the representative location;
- smoothly flies the map to that anchor;
- preserves the Zone's full list of canonical anchors in the dossier.

The representative targets are interface navigation decisions. They do not replace the atomic Zone files or create uniform Zone polygons.

## Washington Square crop correction

The image no longer inherits the full height of the scrollable dossier. It uses a dedicated bounded 16:9 crop and an explicit responsive viewport:

- 640 × 360 WebP/AVIF;
- 960 × 540 WebP/AVIF;
- 1440 × 810 WebP/AVIF/JPEG fallback;
- WebP is preferred in the drawer for sharper high-detail delivery;
- the viewport is capped with `height: clamp(184px, 23vh, 252px)` on desktop.

The crop preserves the complete arch, park paths, gate, skyline and wet-stone reflections without magnifying the monument into the entire drawer.

## Responsive behavior

- Desktop and tablet: the Zone index remains a persistent glass rail below the Atlas cartouche.
- Mobile: the index becomes an explicit `ZONES` overlay and closes after a selection.
- The existing Zone record remains a bottom drawer on small screens.
- Reduced-motion preferences replace the map flight with an immediate focus.
