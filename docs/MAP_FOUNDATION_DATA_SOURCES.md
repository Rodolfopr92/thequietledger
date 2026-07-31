# Map Foundation Data Sources and Caveats

## OpenFreeMap / OpenStreetMap vector geography

The prototype loads the OpenFreeMap Liberty style:

```text
https://tiles.openfreemap.org/styles/liberty
```

It supplies the real vector geography used for land, water, roads, rail, waterways, and most crossings. The Atlas hides the provider’s generic labels and restyles semantic layers at runtime.

### Contract caveat

The external style is not version-pinned by this repository. Layer IDs, filters, ordering, glyphs, sprites, or source-layer names may change. Production should store a reviewed style JSON and test its expected source schema.

## NOAA bathymetric contours

The prototype adds a raster tile source from the NOAA Office for Coastal Management ArcGIS service:

```text
OceanReports/BathymetricContours/MapServer
```

The request is made in EPSG:3857 with a transparent PNG response and inserted below transportation layers.

### Interpretation caveats

- The contours provide geographic depth context, not live water level.
- The layer is not suitable for navigation.
- Survey source, date, density, uncertainty, and vertical datum can vary across the covered waters.
- The Atlas intentionally renders the information at very low opacity.
- A future local bathymetric package should preserve source metadata and datum information.

The layer can be disabled with:

```text
?bathymetry=off
```

## Editorial anchors and landmark points

`data/map-foundation-data.js` contains:

- the featured Brooklyn Bridge line;
- the Museum Mile corridor;
- Times Square;
- JFK runway orientation lines;
- curated label points;
- eighteen landmark reference points;
- forty-four vault-derived physical-reference points;
- five western metropolitan context labels.

These features are editorial cartographic anchors. They support orientation and visual composition. They are not legal boundaries, parcel locations, navigation waypoints, or survey control coordinates.

## Localization

Geographic names are localized through `i18n.js`. Brand and proper names remain untranslated where translation would be misleading or uncommon.

## Runtime attribution

MapLibre displays source attribution in the lower map controls. Custom sources must keep their attribution metadata intact when the project moves to a bundled or self-hosted architecture.


## Source-vault provenance

The physical map includes both vault-derived anchors and non-canon orientation context.

Custom features carry one of these provenance values:

| Value | Meaning |
|---|---|
| `vault-zone` | directly corresponds to one of the twenty Zones |
| `vault-anchor` | named as an Anchor in an active Zone note |
| `vault-physical-anchor` | physical point selected from an active Zone Anchor list |
| `vault-key-location` | named under Key Locations in an active Zone note |
| `real-geography-context` | factual orientation context, not source canon |
| `editorial-real-geography-context` | explicitly non-vault context added to improve metropolitan legibility |
| `user-approved-editorial-reference` | selected during map design under broad user approval |

The provenance field does not certify survey accuracy. It records design authority.

## Canon registry

`data/atlas-canon.js` is derived from the active atomic Zone notes and stores the source-vault structure separately from physical map geometry.

No Scar geometry is present because the vault states that Scars are not marked on ordinary maps.


## Vault physical-reference coordinates

The source vault names physical anchors and key locations but does not provide coordinates. Version 0.29 assigns city-scale point coordinates to 44 selected references so they can be rendered beneath the future Zone Overlay.

These coordinates are:

- orientation points, not legal or survey boundaries;
- not intended for navigation;
- not full footprints for campuses, hospitals, cemeteries, courts, museums, or religious complexes;
- separate from Zone geometry;
- subject to independent production verification before neighborhood-scale use.

The points can be hidden with `?canonrefs=off`.

## Western metropolitan context

The five labels under `regionalContext` are not sourced from the Quiet Ledger vault. They are ordinary geographic context introduced to make the rectangular city viewport legible where New York's discontinuous borough shape exposes large portions of New Jersey.

Their presence does not extend the Calibration Atlas canon beyond New York City. They can be hidden with `?context=off`.
