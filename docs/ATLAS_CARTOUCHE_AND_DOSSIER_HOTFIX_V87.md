# Atlas Cartouche and Dossier Hotfix · v0.87

## Problems corrected

The v0.86 location state replaced the approved Quiet Ledger raster wordmark with a textual `THE QUIET LEDGER · Z##` seal followed by a location name. That duplicated information already visible in the Atlas Index and dossier while weakening the established brand asset.

The same release also concealed every dossier content block during camera movement. Because record data was already rendered synchronously, the concealment created a large blank drawer for roughly the duration of the camera flight. Rapid location changes made the regression especially visible.

## v0.87 behavior

- City overview retains the full cartouche.
- Zone overview retains the reduced wordmark and Zone subtitle.
- Physical-location focus shows only the approved bilingual raster wordmark at the existing sidebar-lockup scale.
- The selected Zone and location remain identified in the Atlas Index and dossier.
- Dossier content changes immediately when a record is selected.
- Drawer width reservation and camera movement remain ordered.
- Marker collision scoring runs after camera settlement.
- A stale `data-reveal="pending"` value cannot blank dossier content.

## JFK airport lines

The crossing lines around JFK are intentional runway-orientation geometry for the four principal runway alignments. They are permanent physical context for canonical Zone Z14, not a rendering defect, so v0.87 preserves them unchanged.

## Scope

No selected-arrow asset, Index opacity behavior, compass asset, Zone registry, location artwork, or JFK geometry was replaced.
