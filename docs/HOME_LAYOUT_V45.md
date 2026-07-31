# Home layout v0.45

The Home route is the future game-news surface. v0.45 does not invent news items; it prepares the layout contract.

## Contract

- `.home-dashboard-frame` is the sole alignment frame for Home content.
- The frame has one width ceiling on ultrawide screens and shared inline edges on ordinary desktops.
- Feature panels use a stable two-column desktop grid.
- At tablet widths the content compacts without absolute-position collisions.
- At phone widths the panels stack, the resource grid becomes 2×2 when needed, and the frame scrolls inside the available workspace.
- Sidebar selection uses the Atlas road core color `#8a2d3b`.
- The sidebar has no hard right border; separation comes from translucency and a soft shadow.
