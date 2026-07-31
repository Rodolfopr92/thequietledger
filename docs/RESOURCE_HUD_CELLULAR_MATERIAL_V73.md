# Resource HUD Cellular Material · v0.73

## Scope

This patch changes Health, Mana, and Stamina only. Soul Points are explicitly excluded.

## Material architecture

1. Preserved native DDS diffuse source.
2. Clearly labelled 3× enhanced working preview.
3. Resource-specific color family.
4. Transparent 286 × 32 animated WebP diffuse loop.
5. Static PNG reduced-motion fallback.
6. Existing reservoir depth and glass layers remain separate.
7. Existing live values remain DOM text.

## Motion contract

The material behaves like a microscopic cell:

- local swelling and contraction;
- tiny closed-loop circulation;
- subtle membrane undulation;
- faint internal luminosity pulses;
- no full-texture horizontal travel.

## Fill contract

The material stays at full vessel width. JavaScript supplies `--resource-empty-percent`, and CSS clips the right side. Texture scale therefore remains stable as values rise and fall.

## Source honesty

The supplied DDS files are 256 × 256 native sources. The 768 × 768 files are enhanced working previews, not native masters. Stamina is a documented amber derivative of the Mana working texture.
