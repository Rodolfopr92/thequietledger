# v0.70 · Sidebar Resource Instrument

## Placement

The former practitioner identity card is removed from the sidebar. The order is now:

1. wordmark;
2. resource HUD;
3. primary navigation;
4. legal notice.

Dossier access remains available through the existing `DOSSIERS` navigation button.

## Resource hierarchy

- Soul Points: five discrete sockets, slow and scarce.
- Health: current / maximum.
- Mana: current / maximum.
- Stamina: travel and tiredness resource, current / maximum.
- Insight, Ciphers, Ledger Coins, Reputation: compact secondary strip.

The values are placeholders until game-state mechanics are approved.

## Rendering

The approved Compass remains behind the bars. The bar chassis, liquid, overlay, and text are separate runtime layers. Liquid movement is restrained and disabled under reduced-motion preferences.

## Runtime API

`window.QuietLedger.resourceHud` exposes:

- `get()`
- `set(partialState)`
- `update(name, current, maximum)`
- `reset()`

Changes dispatch `quietledger:resourceschange` on `document`.

## Alignment

Home release-ledger alignment now measures `[data-home-ledger-anchor]` inside the resource HUD instead of the removed `.operator-rank` row.

## Asset ownership

- archival source: `art-source/ui/resource-hud/`
- runtime: `assets/ui/resource-hud/`
- compass dependency: `assets/compass/`
