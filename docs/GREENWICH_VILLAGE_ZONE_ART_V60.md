# v0.60 · Greenwich Village Zone Art

## Canonical placement

The approved Washington Square Park artwork is not introduced as a twenty-first Zone. It is a physical location artwork bound to the existing canon:

- Zone: `Z02 · University Campuses`
- Atlas anchor: `reference.nyuWashingtonSquare`
- Coordinates: `[-73.9965, 40.7295]`
- Display district: `Greenwich Village`
- Landmark: `Washington Square Park`

This keeps the twenty-Zone pressure model intact while allowing recognizable neighborhoods and landmarks to receive their own visual identity.

## Asset matrix

The pack includes 21:9, 3:1, 16:9, 3:2, 4:3, 4:5, 9:16 and 1:1 crops in AVIF, WebP and JPEG. Runtime Atlas delivery uses 480, 960 and 1440 pixel 16:9 candidates with a JPEG fallback. Larger and alternate cuts remain available for future Operations, reports, mobile splashes, tooltips and zone-selection interfaces.

## Rendering behavior

Selecting `NYU · WASHINGTON SQUARE` opens the Atlas drawer with the Greenwich Village artwork. Other Z02 anchors continue to open the canonical University Campuses record without this district-specific art.

The art is lazy-loaded, responsive, accessible, and embedded into the self-contained preview by the build tool. No text or interface chrome is baked into the production images.
