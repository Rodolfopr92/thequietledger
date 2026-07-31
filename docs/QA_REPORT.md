# QA Report · v0.41

## Automated checks

- JavaScript syntax validation.
- Routed-page consistency and one live `#map` element.
- Atlas viewport sizing contract.
- Local HTML, CSS, `src`, `href`, and multi-candidate `srcset` references.
- Twenty-Zone canon validation.
- Modular dossier asset validation.
- Background manifest parsing.
- Exact dimensions for thirty AVIF/WebP delivery files.
- HTML binding for every responsive background file.
- Standalone embedded-runtime syntax.
- Standalone responsive WebP data-URI packaging using the largest candidate in each media family.

## Background review

- The approved master is present and unchanged.
- Fifteen crop variants share one visual canon.
- AVIF is selected first and WebP remains available as fallback.
- Desktop, 16:10 laptop, ultrawide, tablet landscape, tablet portrait, mobile portrait, mobile landscape fallback, and extra-tall phone conditions are represented.
- The duplicated CSS center sigil has been removed.

## Manual device review still useful

- Safari behavior on older macOS/iOS versions that fall back to WebP;
- real-device safe-area behavior on unusually tall Android phones;
- card contrast over the brightest windows at maximum display brightness;
- transition into the Atlas on low-memory mobile browsers.

## v0.44 occult asset integration

- Project validator passed after the occult integration.
- Ten approved transparent raster assets are present, dimension-checked, alpha-checked and connected to HTML or CSS.
- Home was visually inspected at 1600×1000.
- Factions was visually inspected at 1600×1000.
- Mobile Home was visually inspected at a 390×844 CSS viewport with a 2× device scale factor.
- The complete 56-asset source pack was not embedded in the site; only ten used assets were copied into the runtime build.
