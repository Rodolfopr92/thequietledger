# v0.91 Atlas Bootstrap Hotfix

The v0.91 modular loader dynamically imports retained browser modules. `shell.js`, `atlas-controls.js`, and `character-card.js` still assumed they would always execute before `DOMContentLoaded`. When imported after that event, their startup hooks could never fire.

This hotfix makes startup explicit, idempotent, and safe both before and after DOM readiness. The modular bootstrap awaits shell startup before declaring the application ready. Atlas controls also wait to mark themselves mounted until their required DOM nodes exist.

The public build remains v0.91 because this repairs the newly installed v0.91 foundation rather than introducing a new feature baseline.
