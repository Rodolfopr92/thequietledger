# Occult asset integration · v0.44

The approved raster compendium is now connected to the browser-game shell without vector reconstruction.

## Connected systems

- The Hollow Gate: practitioner identity, Sanctum navigation and Sanctum route.
- Echo of Verity: Home current-ritual card.
- The Archivist: active-study card, Grimoire navigation and Grimoire route.
- Oathbound, Nexus Seal, Blood Pact and The Last Light: resource marks in the floating bar and Home summary.
- Vermillion Hand, The Ashen Veil and The Glass Covenant: Factions visual registry.

The site copies only the ten files it actually loads. The complete 56-asset production pack remains separate, avoiding a 156 MB payload inside the game build.

Resource marks use the transparent raster alpha as a CSS mask. This keeps the approved geometry while allowing the shell to apply violet, teal, red and gold state colors. Large emblems use the original transparent PNG directly.
