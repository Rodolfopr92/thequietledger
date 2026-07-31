# v0.89 Approved Card Family and Typography Intake

This intake installs six approved raster card systems and two vector horizontal wordmarks without changing live UI bindings.

## Cards

Traditional, 2018 Algorithm, Werewolf, Vampire, Fae, and Mage are archived under `art-source/brand/cards/approved-family-v1/` and delivered under `assets/brand/cards/approved-family-v1/`. Canonical masters remain RGBA PNG raster art. Runtime and aspect variants use AVIF, lossless WebP, and PNG.

## Typography

The English and PT-BR wordmarks are path-based transparent SVGs with no font dependency or embedded raster image. They are resolution-independent and therefore ready for multiple sizes. They are not a complete multi-aspect system because only the horizontal lockups exist. Compact, stacked, and seal-sized lockups remain future work and require separate visual approval.

## Version

The build remains v0.89 because this patch installs and catalogs assets but does not change any runtime binding or visible screen.

## v2 de-duplication correction

The project integrity validator rejects byte-identical files across active source and runtime trees. This revision therefore keeps canonical card PNG masters only under `art-source/`, omits native-size PNG duplicates from runtime, retains native-size AVIF/WebP delivery, removes redundant QA PNG copies, and uses minified path-only runtime SVG derivatives while preserving the approved source SVGs unchanged.
