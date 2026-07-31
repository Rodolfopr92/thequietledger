# Transitions and Atlas Loader v0.58

## Home alignment

The desktop release ledger begins at `clamp(138px, 13.5vh, 160px)`, visually aligning its upper edge with the operator rank line while preserving the centered single-column reading contract.

## Route transition contract

- 180 ms cover phase.
- Page state changes behind an opaque dark veil.
- 340 ms reveal with a brief page-entry focus treatment.
- Reduced-motion users receive an immediate route change.

## Atlas calibration contract

- The raw MapLibre canvas begins at zero opacity.
- The calibration overlay is visible before map initialization.
- Base-map restyling, bathymetry, canonical layers, labels, and camera fitting run behind the overlay.
- The Atlas reveals after the first `idle` event and a minimum 1050 ms ritual duration.
- A 3600 ms fallback prevents indefinite loading if a remote source never reaches idle.
- The loader uses only existing approved layered compass assets.
