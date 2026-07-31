# Compass Instrument v0.51

The approved layered compass remains visually unchanged. Its desktop and trackpad behavior now uses a true cursor-heading calculation.

## Cursor behavior

- The red north needle points directly from the compass pivot toward the current pointer position.
- Rotation uses the shortest angular path, avoiding full-circle jumps at the ±180° boundary.
- A nine-pixel center dead-zone prevents jitter when the pointer crosses the pivot.
- On pointer exit, the rotor eases back to map north.
- Map bearing remains authoritative underneath the cursor offset, so rotating the Atlas does not break pointer alignment.

## Touch behavior

Android and tablet touch sessions do not emulate hover. The compass remains map-bearing aware and continues to react to drag and zoom movement. Mouse or trackpad input on a tablet automatically enables cursor following through Pointer Events.

## Responsive delivery

- Phone: 122 px display with 128–512 source selection depending on pixel density.
- Mobile/tablet shell: 142–190 px display.
- Regular desktop: 246–330 px display.
- Ultrawide: 320–370 px display.
- Transparent 128, 256, 512 and 1024 PNG/WebP candidates allow the browser to select for CSS size and device pixel ratio.
