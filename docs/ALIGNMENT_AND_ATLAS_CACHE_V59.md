# v0.59 · Alignment and Atlas Cache

## Home
The release ledger no longer relies on a guessed viewport padding. `shell.js` measures the live top coordinate of the operator rank row and writes it to `--home-ledger-top`. The Home scroll container is reset when the route is reopened.

## Operator identity
A low-opacity oxblood radial field now sits inside the operator card. It has no visible frame or backing plate.

## Atlas
The loader reports five real stages: cache, base style, Quiet Ledger cartography, pressure-line indexing, and verified render. The raw map stays both transparent and hidden until a frame rendered after custom styling. The timeout may reveal only a verified styled frame, never the untouched MapLibre base. Session storage records a warm cache state for subsequent initialization within the same browser session.
