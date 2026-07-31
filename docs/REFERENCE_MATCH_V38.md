# Reference-Match Shell · v0.38

## Objective

v0.38 abandons the previous application-dashboard composition and rebuilds the persistent shell to match the approved skyline browser-RPG reference as closely as practical with live HTML, CSS and JavaScript.

## Desktop geometry

At the 1368 × 891 reference viewport, the shell resolves to:

- Sidebar: 300.95 px wide.
- Home activity region: x 376.95 to 1280 px.
- Activity cards: y 413 to 689 px.
- Resource summary: x 376.95 to 1280 px, y 713 to 829 px.
- Floating resource rail: upper-right, independent of the workspace.

These measurements intentionally follow the supplied composition instead of the older top-bar application frame.

## Permanent shell

The shell contains only:

- translucent left identity and navigation rail;
- floating upper-right resource strip and portrait;
- current routed page occupying the remaining viewport;
- compact mobile controls at narrow widths.

There is no full-width workspace header and no duplicated Home identity block.

## Home page

The Home route uses the New York night image as a full-viewport scene. Two translucent activity panels occupy the lower middle and a four-resource panel sits below them. Open skyline remains the dominant visual material.

The current activities, resources, House, level and rank remain presentation placeholders rather than approved mechanics or canon.

## Atlas page

The Atlas is a separate route. When selected:

- the persistent sidebar remains;
- the floating resource rail remains;
- Home panels disappear;
- the existing MapLibre Atlas fills every pixel to the right of the sidebar;
- the temporary Zone dossier still opens from the right on desktop and from the bottom on mobile.

The Atlas rendering and canon registry were not redesigned in this pass.

## Standalone build repair

The standalone builder previously inserted concatenated JavaScript through a string replacement. JavaScript `$$` tokens were interpreted as replacement escapes and collapsed to `$`, creating a duplicate declaration and disabling the runtime.

v0.38 changes the insertion to a function replacer, preserving source text exactly. Validation now parses the embedded runtime bundle and explicitly confirms that the `$$` query helper survived packaging.
