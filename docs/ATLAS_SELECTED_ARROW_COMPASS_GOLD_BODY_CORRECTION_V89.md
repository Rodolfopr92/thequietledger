# Atlas Selected Arrow · Compass-Gold Body Correction · v0.89

## Defect

v0.88 successfully changed the aura, local map light, rings, contact field, and
leader filament to compass gold. Its body conversion used a conservative
red-channel dominance test. Smoky and low-luminance oxblood planes could fall
outside that test, leaving a red arrow inside a gold field.

The old validation checked dimensions, alpha, hashes, memory, and deterministic
rebuilding. It did not inspect the final body's material-family distribution,
so the visual defect could pass every technical gate.

## Correction

v0.89 replaces that mask with a complete oxblood-family detector using:

- hue family;
- channel ordering;
- saturation;
- dark smoked-red fallback;
- a residual-red cleanup pass.

Detected oxblood material is mapped through the compass hierarchy:

1. blackened brass `31, 27, 21`;
2. dark bronze `73, 58, 34`;
3. antique brass `126, 98, 53`;
4. warm gold `177, 145, 91`;
5. pale brass `221, 204, 163`.

The source luminance controls the ramp position, preserving the approved 3D
shading rather than painting the body one flat color.

## Preserved

- canonical V4.6 GLB and raster master;
- exact outer silhouette and alpha;
- blackened structural regions;
- existing ivory planes;
- cool environmental reflections;
- 2.7-second vertical hover;
- scale and zoom response;
- collision displacement and leader geometry;
- complete original red `selected` runtime.

## New validation gate

The final 2x compass-gold body must:

- differ from the red body in RGB;
- retain byte-equivalent alpha;
- contain no more than 0.1% residual red-family opaque pixels;
- contain at least 8% brass/gold-family opaque pixels;
- report complete conversion of the detected source oxblood mask;
- reproduce identically through the deterministic build check.

This gate specifically prevents a gold glow around a red body from being
accepted again.
