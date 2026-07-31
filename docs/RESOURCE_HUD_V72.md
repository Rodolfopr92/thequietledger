# Resource HUD v0.72 · Translucent Reservoir Material

## Visual correction

The v0.71 liquid read as procedural gel. v0.72 replaces it with the pale-blue reservoir language supplied as reference: translucent glass, cloudy internal volume, deep edge refraction, and asymmetrical reflection.

## Modular architecture

The three resources no longer need separate material textures. They share four optical layers and differ only through CSS custom properties. This makes later color and density changes local and reversible.

## Footer correction

The bilingual wordmark and legal copy remain beside one another, but use centralized responsive size tokens for legibility.

## Runtime files

- `assets/ui/resource-hud/liquid-material/`
- `styles/resource-hud.css`
- `styles/shell.css`
- `styles/responsive.css`

## Source files

- `art-source/ui/resource-hud/materials/`
