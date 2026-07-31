# Resource HUD Health and Secondary Fix · v0.74

## Scope

This patch corrects two regressions introduced by v0.73:

1. The normal Health material remained visually blunt at sidebar scale.
2. The base CSS for the four secondary resources was omitted, leaving only responsive overrides and causing raw values to escape to the upper-left.

## Health material

- Normal Health RGB remains the color source.
- The supplied Poisoned Health diffuse is strongly aligned with the normal diffuse and has clearer cell-body separation.
- v0.74 uses 35% of its normalized luminance structure only.
- No poisoned green hue is transferred.
- Motion remains a 12-second microscopic loop with local swelling, contraction, and closed circulation.

## Secondary resources

The compact four-column grid is restored beneath Stamina:

- Insight
- Ciphers
- Ledger Coins
- Reputation

The grid now has explicit overflow containment and stable responsive dimensions.

## Explicit exclusions

- Mana asset and optics
- Stamina asset and optics
- Soul Point artwork, layout, state, and JavaScript
- Resource values and state API
