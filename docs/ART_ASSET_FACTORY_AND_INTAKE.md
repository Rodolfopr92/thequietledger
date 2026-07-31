# Art Asset Factory and Intake Architecture

## Purpose

This intake separates source packages, concept boards, references, factory scenes and future runtime assets.

## Asset Factory

`art-source/asset-factory/` stores approved environment scenes used as style and integration laboratories. The New School is the first factory. Future factories may be added for other lighting, district and interior conditions.

Factory scenes validate how NPCs, creatures, weapons, objects and effects occupy The Quiet Ledger world. They are not automatically runtime artwork.

## Source packages

Complete creature packs are preserved under `art-packs/source-packages/creatures/`. Their internal manifests, native files, variants, validation and checksums remain intact.

The style-reworks bundle is stored separately under `art-packs/reference-packages/` so alternate neutral studies cannot silently supersede approved production packs.

## Concepts

Opaque NPC, location, object and weapon boards live under `art-source/concepts/`. They remain concept-only until an approved asset conversion creates transparent or responsive production files.

## Runtime boundary

`assets/creatures/` is reserved for selected runtime derivatives. This intake does not wire creature art into gameplay, dossiers or encounters. Runtime promotion requires a later patch with explicit canonical selection, bindings, validation and rollback.

## Registry

`data/art-intake-registry.json` records source provenance, normalized names, classifications, hashes, detected creature states and binding status.

`data/art-intake-validation.json` records deterministic intake checks.

## Versioning

This source-intake operation does not change the game build version because it does not alter runtime behavior. The version should increment only when assets are connected to the live application.

## Weapon and equipment concepts

Weapon boards are stored under `art-source/concepts/weapons/`. Equipment, consumables and non-weapon props remain under `art-source/concepts/objects/`.

These boards are concept-only. A weapon becomes an in-game asset only after a separate approved conversion produces an isolated native master, runtime derivatives, validation and explicit bindings.
