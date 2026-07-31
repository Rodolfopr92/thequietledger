# Resource HUD Vital Visibility · v0.76

## Failure diagnosed

The v0.75 selector positioned only direct child `span` elements. The animated
`.resource-hud-liquid` span is nested inside `.resource-hud-liquid-clip`, so it
remained an inline zero-area element even though its animated WebP loaded.

## Correction

- `.resource-hud-liquid` is explicitly absolute-positioned and displayed.
- Ring, icon, and status layers have explicit modular layer geometry.
- HTML contains initial empty-percent values before JavaScript initializes.
- The live JavaScript registry remains authoritative after initialization.

## Frame treatment

The steel chassis, metallic trim, and socket use lower opacity and horizontal
gradient masks. The frame remains readable at the icon and vessel edges while
receding behind the high-contrast cellular reservoir.

## Exclusions

- Soul Points unchanged
- Secondary resource artwork and values unchanged
- Cellular animations unchanged
- Normal, Low, and Critical thresholds unchanged
- Compass unchanged
