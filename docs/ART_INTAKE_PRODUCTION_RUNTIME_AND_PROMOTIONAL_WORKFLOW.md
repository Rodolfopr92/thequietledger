# The Quiet Ledger
## Canonical Art Intake, Production, Runtime Promotion, and Promotional Publishing Workflow

**Project:** The Quiet Ledger  
**Setting:** New York City, 2018  
**Document role:** Canonical operational runbook for bringing new artwork into the repository, converting approved art into production assets, integrating selected assets into the browser game, and preparing promotional art for Instagram and other future channels.  
**Status:** Canonical operational workflow  
**Document version:** 1.1  
**Prepared:** 2026-07-28

---

# 1. Purpose

This document exists so a new chat can handle a new artwork batch without reconstructing the process from memory.

It governs five different operations:

1. **Art intake**: preserve, inventory, classify, register, and validate incoming artwork.
2. **Art production**: convert an approved source into controlled masters, crops, states, or transparent assets.
3. **Runtime promotion**: connect selected production assets to the live browser game.
4. **Promotional production**: create publication-ready Instagram and future social-media assets without polluting game runtime folders.
5. **Supersession and archival**: replace, reject, or retire art without losing provenance or accidentally loading old files.

These operations are related but must never be collapsed into one step.

A new batch entering the repository does **not** automatically become game art. Approved game art does **not** automatically become promotional art. Promotional art does **not** automatically become canon. Publication is never automatic.

---

# 2. Authority and Source of Truth

The canonical repository is:

```text
$HOME/quiet ledger browser game
```

Before any modification:

1. inspect the canonical folder;
2. verify the current project version;
3. inspect the current registries, folder structure, and relevant documentation;
4. compare the incoming batch against files already present;
5. treat current repository files as more authoritative than memory, old chats, old ZIPs, or old Repomix snapshots.

When sources disagree, use this priority:

1. explicit current user instruction;
2. explicitly approved native artwork;
3. current canonical repository and its manifests;
4. this workflow document;
5. current style bibles and asset-specific documentation;
6. older project snapshots and conversational memory.

Do not claim that a file exists, is approved, is transparent, is integrated, or has passed visual QA unless it was verified.

When asked to discuss, plan, diagnose, or review, do not modify files.

---

# 3. Core Principles

## 3.1 Preserve first

Every incoming batch must be preserved before normalization, conversion, cropping, editing, or integration.

The immutable original may be:

- the uploaded ZIP;
- a folder snapshot;
- an individual image;
- a complete asset package;
- a generated-image export;
- a user-curated reference collection.

Record its original filename and SHA-256 checksum. If it is an archive, preserve it byte-for-byte.

## 3.2 Approval is granular

Approval must be recorded separately for:

- visual concept;
- native source;
- identity or anatomy;
- transparency;
- state consistency;
- crop family;
- runtime integration;
- promotional composition;
- final publication.

Approval of one stage does not imply approval of later stages.

## 3.3 Native-resolution honesty

The approved native source is the real detail ceiling.

- Record its true dimensions.
- Never present an upscale as native.
- Never call an enlarged file a new high-resolution master unless it is clearly labeled as enhanced or upscaled.
- Do not generate large delivery files merely to display impressive pixel dimensions.
- Preserve the approved native source unchanged.

## 3.4 Crop first, resize second

Every aspect ratio receives an independent focal crop.

- Never stretch.
- Never scale width and height independently.
- Never use one careless center crop for every target.
- Protect the subject, gaze, action direction, signature anatomy, landmark, title, and required negative space.

## 3.5 Runtime and promotion are separate destinations

`assets/` is reserved for files loaded by the browser game.

Promotional exports belong under a dedicated `promotional/` root and must not be loaded by game code unless a later explicit runtime integration promotes a derivative.

## 3.6 Small reversible changes

Prefer a small reversible patch over a full-project ZIP.

Every modifying operation needs:

- expected version checks;
- backup;
- manifest;
- validation;
- rollback;
- installed-target list;
- checksums where appropriate.

Increment the game version only after successful runtime integration. Intake-only and promotional-only work do not change the game build version.

---

# 4. Operating Modes

Every request must be resolved into one of these modes before files are changed.

## Mode A: Discussion only

Use when the user asks for strategy, critique, planning, diagnosis, folder design, prompt analysis, or feasibility.

**File changes:** none.

## Mode B: Intake only

Use when the user supplies a batch and wants it safely imported, classified, or preserved.

**Allowed:** source preservation, inventory, normalized archival copies, registry entries, intake validation, backup, rollback.  
**Forbidden:** game bindings, runtime code changes, automatic publication, automatic conversion of unapproved art.

## Mode C: Production conversion

Use when a specific source is already approved and the user requests transparent masters, states, crops, device variants, web formats, or a validated asset pack.

**Allowed:** deterministic conversion and package creation.  
**Forbidden:** silent runtime binding or publication.

## Mode D: Runtime promotion

Use when the user explicitly requests that selected approved art appear in the browser game.

**Allowed:** runtime derivatives, registry and binding updates, CSS or JavaScript changes, preview rebuild, version increment after success.  
**Required:** reversible integration patch and rendered QA.

## Mode E: Promotional production

Use when the user requests Instagram posts, carousel sets, Stories, Reels covers, profile-grid panoramas, campaign artwork, announcement graphics, or other outward-facing material.

**Allowed:** campaign masters, placement-specific crops, typography, logos, captions, alt text, upload exports, grid previews, promotional registry updates.  
**Forbidden:** automatic posting, storing account credentials, silent alteration of canon, or placing promotional exports in browser runtime folders.

## Mode F: Replacement or supersession

Use when new artwork replaces an older concept, source, runtime asset, or promotional release.

The prior file must remain traceable. Mark it superseded or move it outside runtime. Never overwrite an approved source without retaining the previous version.

---

# 5. Required Preflight Information

Before intake or production, determine as much of the following as possible from the repository, batch, filenames, manifests, and current conversation:

```text
Current repository version
Batch identifier
Original archive or file name
Whether the batch is intake-only, production, runtime, promotional, or mixed
Approval status of each item
Asset category
Canonical subject or entity
Zone and location, when applicable
State, pose, expression, or tier
Intended game use, when applicable
Intended promotional placement, when applicable
Whether the asset is new, replacement, alternate, rejected, or external reference
Whether transparency is required
Whether text is baked into the image
Whether a source is user-owned, generated, licensed, or external reference
```

Do not ask the user for information that can be resolved by inspecting the repository or the batch.

When a binding or approval state remains genuinely ambiguous, stage the asset safely and leave the binding unset. Do not invent canon.

---

# 6. Canonical Asset Taxonomy

Each incoming file receives one primary category and may receive tags.

## 6.1 Production and concept categories

```text
zone-concept
location-concept
building-concept
object-concept
npc-concept
creature-concept
encounter-concept
sanctum-concept
sanctum-room-concept
sanctum-module-concept
ui-concept
brand-concept
card-concept
sky-reference
environment-reference
style-reference
external-reference
approved-native-source
approved-transparent-master
approved-state-master
responsive-crop-master
runtime-derivative
complete-source-package
reference-package
audio-source
promotional-concept
promotional-campaign-master
promotional-placement-master
promotional-upload-export
promotional-preview
```

## 6.2 Status vocabulary

Use explicit statuses rather than vague labels such as “done.”

```text
unreviewed-intake
external-reference-only
concept-only
approved-concept
approved-native-source
conversion-in-progress
conversion-ready
production-ready-unbound
runtime-ready-unbound
runtime-bound
promotional-draft
promotional-approved
publication-ready
published
superseded
rejected
archived
validation-failed
```

## 6.3 Binding vocabulary

```text
not-applicable
unresolved
staged-not-bound
bound-to-zone
bound-to-location
bound-to-npc
bound-to-creature
bound-to-encounter
bound-to-sanctum
bound-to-ui
bound-to-brand
promotional-only
```

---

# 7. Canonical Directory Contract

The assistant must inspect the live repository before applying this structure. Existing canonical paths take precedence. New folders should be added only when required and documented.

```text
art-packs/
├── imported/                         Immutable incoming archives and batch checksums
├── source-packages/                  Complete approved production packages
└── reference-packages/               Alternate studies and non-canonical comparison packs

art-source/
├── asset-factory/                    Approved calibration scenes and integration laboratories
├── concepts/
│   ├── zones/
│   ├── locations/
│   ├── buildings/
│   ├── objects/
│   ├── npcs/
│   ├── creatures/
│   ├── encounters/
│   ├── sanctums/
│   ├── ui/
│   └── brand/
├── reference/
│   ├── style/
│   ├── external/
│   ├── creatures/
│   ├── architecture/
│   └── promotional/
├── zones/                            Approved zone and location native sources
├── characters/                       Approved character-native sources when adopted
├── creatures/                        Approved creature-native sources when adopted outside packs
├── sanctums/                         Approved Sanctum sources and modular room families
├── brand/                            Approved cards, wordmarks, campaign marks
└── promotional/
    └── instagram/
        └── campaigns/
            └── <campaign-id>/
                ├── source/           Approved clean art and immutable selected sources
                ├── master/           Editable campaign and placement masters
                ├── copy/             Captions, alt text, post plan, hashtags
                ├── previews/         Grid, device, carousel, and safe-zone proofs
                └── docs/

assets/                               Browser-runtime files only
├── zones/
├── characters/
├── creatures/
├── sanctums/
├── ui/
├── brand/
└── ...

promotional/                          Publication-ready files, never loaded by the game by default
└── instagram/
    └── <campaign-id>/
        ├── feed/
        ├── carousel/
        ├── stories/
        ├── reels/
        ├── profile-grid/
        ├── previews/
        ├── manifest.json
        ├── post-plan.json
        ├── validation.json
        ├── SHA256SUMS.txt
        └── README.md

archive/                              Rejected, superseded, or historical material; never loaded

data/
├── art-intake-registry.json
├── art-intake-validation.json
├── asset-catalog.json
├── zone-art-registry.js
└── promotional-art-registry.json     Add when promotional production enters the repository

docs/
└── ART_INTAKE_PRODUCTION_RUNTIME_AND_PROMOTIONAL_WORKFLOW.md
```

## 7.1 Folder meanings

### `art-packs/imported/`

Stores immutable incoming batches and their checksums. The original user archive should remain byte-for-byte identical.

### `art-source/`

Stores native sources, approved masters, concepts, references, prompts, provenance, and calibration material. Runtime code must not load these files directly unless an explicit patch promotes a derivative.

### `art-packs/source-packages/`

Stores complete, validated asset packages with their own manifests, states, variants, QA, and checksums.

### `assets/`

Stores only browser-delivery files used by the game. A file under `assets/` should have a known owner, purpose, registry entry, and live or planned binding.

### `promotional/`

Stores publication-ready outward-facing assets. This root is deliberately separate from `assets/` to prevent social-media files, typography, captions, and campaign variants from increasing game payload or becoming accidental runtime dependencies.

### `archive/`

Stores rejected and superseded material. Runtime code and promotional manifests must never reference this root.

---

# 8. Art Intake Workflow

## Step 1: Verify the repository

- Confirm the canonical folder exists.
- Read the current build version from the live project.
- Inspect current art and data roots.
- Search for duplicate hashes, filenames, subjects, and batch IDs.
- Stop if the repository version does not match the requested patch baseline.

## Step 2: Preserve the incoming source

For a batch archive:

```text
art-packs/imported/<normalized-batch-id>.zip
art-packs/imported/<normalized-batch-id>.zip.sha256
```

For loose files, create an immutable batch folder or archive before normalization.

Record:

- original filename;
- normalized batch ID;
- upload date;
- checksum;
- file count;
- preserved-byte-for-byte status;
- known source or generation method.

## Step 3: Extract to a temporary staging area

Do not classify directly inside runtime folders.

Inspect every file for:

- filename;
- format;
- byte size;
- dimensions;
- color mode;
- alpha channel;
- animation frames;
- embedded profile;
- duplicate hash;
- obvious corruption;
- contact-sheet or multi-panel status;
- possible category and subject;
- whether text is baked into the image.

## Step 4: Classify

Place normalized archival copies under the appropriate `art-source/`, `art-packs/source-packages/`, or `art-packs/reference-packages/` path.

External inspiration images belong under `art-source/reference/external/` and must remain clearly marked as non-publishable reference unless rights are verified.

Concept boards remain concepts. A concept board is not a transparent NPC, creature sprite, location hero, or runtime room.

## Step 5: Register

Update `data/art-intake-registry.json` or its current replacement.

Each normalized file entry should include at least:

```json
{
  "id": "stable-kebab-case-id",
  "batchId": "batch-id",
  "category": "npc-concept",
  "status": "concept-only",
  "sourceArchivePath": "original/path/in/archive.png",
  "projectPath": "art-source/concepts/npcs/<batch>/npc-concept-example-native.png",
  "originalFilename": "Original File.png",
  "sha256": "...",
  "dimensions": [1536, 1024],
  "mode": "RGB",
  "hasAlpha": false,
  "approval": {
    "visual": false,
    "nativeSource": false,
    "runtime": false,
    "promotional": false
  },
  "bindingStatus": "staged-not-bound",
  "notes": "Opaque concept board; not a runtime NPC asset."
}
```

Do not silently change existing IDs. Stable IDs outlive display names.

## Step 6: Validate intake

Confirm:

- immutable source exists;
- source checksum matches;
- every installed file exists;
- dimensions and modes match registry data;
- normalized filenames are valid;
- no file was placed under `assets/` or `promotional/` without an explicit later stage;
- no duplicate file silently superseded an approved source;
- rollback targets are recorded.

## Step 7: Deliver intake report

The intake report should summarize:

- batch ID;
- observed project version;
- files imported;
- classifications;
- approvals detected;
- duplicates;
- unresolved items;
- runtime bindings changed: yes or no;
- promotional outputs created: yes or no;
- backup path;
- rollback command;
- validation status.

---

# 9. Production Conversion Workflow

Production begins only from an explicitly approved source.

## Phase 1: Source lock

- Copy or reference the approved native source without altering it.
- Record true dimensions and checksum.
- Record the approved identity, anatomy, palette, lighting, composition, and intended use.
- Identify whether the source is opaque, transparent, animated, or multi-panel.

## Phase 2: Conversion plan

Define only the outputs that serve an actual use.

Possible output families:

- transparent master;
- encounter scene;
- neutral, attack, defeated states;
- portrait;
- card crop;
- desktop, tablet, mobile crops;
- Sanctum room shell;
- Sanctum module overlay;
- runtime background;
- promotional feed crop;
- promotional Story or Reel crop.

Do not create a giant variant matrix automatically.

## Phase 3: Deterministic conversion

- Crop first.
- Resize uniformly.
- Use alpha-safe resizing for RGBA assets.
- Preserve edge light and negative spaces.
- Export useful formats only.
- Record crop coordinates and uniform scale.

For browser delivery:

```text
AVIF first
WebP second
PNG fallback for transparency or exact lossless needs
JPEG fallback for opaque photographic or painted scenes
```

For Instagram upload:

```text
JPEG in sRGB for opaque painted artwork
PNG in sRGB for typography-heavy or transparency-dependent compositions
MP4/H.264 with AAC audio for motion exports
```

Do not use AVIF or WebP as the only publication upload file.

## Phase 4: Asset-package validation

Confirm:

- every file decodes;
- dimensions match filenames and manifest;
- alpha is genuine when required;
- no baked checkerboard or matte exists;
- no clipped anatomy or focal element exists;
- no stretching occurred;
- crop metadata is valid;
- package checksums match;
- ZIP integrity passes;
- visual QA was actually rendered and inspected.

---

# 10. Runtime Promotion Workflow

Runtime promotion means the art becomes part of the playable browser project.

## 10.1 Required conditions

- explicit runtime-integration request;
- approved native or production master;
- correct category and canonical binding;
- validated runtime derivative family;
- current repository version verified;
- relevant current registry inspected;
- rollback available.

## 10.2 Runtime tasks

Depending on asset type:

- create AVIF/WebP/PNG/JPEG derivatives;
- update `data/asset-catalog.json`;
- update the correct Zone, location, NPC, creature, card, UI, Sanctum, or encounter registry;
- update CSS or JavaScript only where required;
- add preload or responsive `<picture>` logic where required;
- avoid giant data URIs;
- keep source and rejected files outside runtime roots;
- rebuild `dist/index.html` or the current standalone preview;
- render and inspect desktop, tablet, and mobile;
- increment version and update changelog only after success.

## 10.3 Runtime patch format

```text
quiet-ledger-runtime-art-patch-vNN/
├── patch-manifest.json
├── README.md
├── validation.json
├── SHA256SUMS.txt
├── rollback.sh or supported rollback metadata
└── payload/
    ├── assets/...
    ├── art-source/...
    ├── data/...
    ├── styles/...
    ├── js/...
    ├── index.html
    ├── README.md
    └── CHANGELOG.md
```

The patch must contain only changed files.

## 10.4 Runtime visual QA

Do not claim visual QA after checking files alone.

Render the relevant page and inspect:

- desktop;
- tablet landscape and portrait when relevant;
- mobile portrait;
- fallback format behavior;
- loading and decoding;
- crop and focal point;
- UI overlap;
- state changes;
- responsive behavior;
- old approved assets for regression.

---

# 11. Promotional Art Doctrine

Promotional art is a first-class production system, not a loose folder of resized screenshots.

It may draw from approved game art, but it has a different purpose:

- attract attention;
- communicate one clear subject;
- preserve the Quiet Ledger identity;
- survive platform cropping and compression;
- support captions, sequencing, and profile-grid behavior;
- remain traceable to approved sources.

Promotional art must not silently rewrite game canon. Campaign-only compositions, lighting, copy, or symbolic elements must be labeled as promotional when they are not canonical game assets.

## 11.1 Promotional master hierarchy

Each campaign may have five levels:

```text
1. immutable selected source
2. clean art master
3. composed campaign master
4. placement-specific master
5. upload export
```

### Immutable selected source

The approved game or generated artwork used as the visual source. Never overwrite it.

### Clean art master

A text-free, logo-free, high-quality campaign composition. It may be a new artwork or a controlled recomposition of approved art.

### Composed campaign master

Adds approved wordmark, campaign typography, border, CTA, date, or other requested promotional elements.

### Placement-specific master

A focal crop or layout created for one aspect ratio. It remains editable and may include safe-zone guides outside the export area.

### Upload export

The final flattened file prepared for Instagram. It must contain no guides, crop marks, hidden metadata notes, or accidental transparent borders.

## 11.2 Promotional campaign types

```text
character reveal
creature reveal
location reveal
Zone reveal
Sanctum or mechanics feature
lore fragment
card-family showcase
development update
milestone or release announcement
carousel narrative
profile-grid panorama or triptych
Story announcement
Reel cover
short motion teaser
```

Each campaign must have one primary communication goal. Do not cram a full dossier, multiple unrelated characters, mechanics explanation, and launch announcement into one image.

## 11.3 Clean master versus text version

Whenever text or branding is added, preserve both:

- the clean art master;
- the composed promotional master.

This allows later translation, caption changes, platform changes, and reuse without repainting the art.

## 11.4 Copy remains separate

Captions, alt text, hashtags, post order, and publication notes belong in `copy/` and `post-plan.json`, not only inside image pixels.

Do not bake long lore paragraphs into the image unless explicitly requested.

---

# 12. Instagram Production Standard

Platform specifications can change. Before final export, verify the current official Instagram or Meta documentation. The baseline below was verified on 2026-07-28.

Instagram currently preserves shared photos up to a width of 1080 pixels when their aspect ratio remains within the supported range from 1.91:1 to 3:4. Reels support ratios up to full-screen 9:16; boosted Reels require full-screen 9:16 and currently have additional eligibility rules.

## 12.1 Feed image targets

### Preferred maximum portrait

```text
1080 × 1440
3:4
```

Use when maximum portrait area is desired and the current Instagram profile/feed behavior has been verified.

### Compatibility portrait

```text
1080 × 1350
4:5
```

Use for broad compatibility, many carousel workflows, and campaigns that need established 4:5 framing.

### Square

```text
1080 × 1080
1:1
```

Use for card families, icons, balanced reveals, or carousel compatibility.

### Landscape

```text
1080 × 566
1.91:1
```

Use only when the panoramic composition materially benefits. Portrait generally gives the artwork more screen presence.

## 12.2 Carousel standard

- Use one aspect ratio for the complete carousel.
- The first slide establishes the visual contract for the sequence.
- Keep titles, margins, and border systems consistent.
- Give every slide a stable slide ID and visual order.
- Do not let automatic filename sorting determine narrative order.
- Partnership-ad documentation currently recommends 1:1 for carousel ads; organic Quiet Ledger carousels may use 4:5 or 3:4 after previewing the current app behavior.

Recommended production families:

```text
Carousel portrait: 1080 × 1350, 4:5
Carousel maximum portrait: 1080 × 1440, 3:4, after current-behavior verification
Carousel square: 1080 × 1080, 1:1
```

## 12.3 Stories and Reels

```text
1080 × 1920
9:16
```

Use for:

- Stories;
- Reel frames;
- motion teasers;
- vertical announcements;
- full-screen promotional art.

Current Reel guidance supports a minimum resolution of 720 pixels and a minimum frame rate of 30 FPS. Quiet Ledger should normally master at 1080 × 1920 rather than target the minimum.

### Internal conservative safe-zone proof

Platform controls vary by device and can change. Until a current official safe-zone template is supplied, use this internal QA heuristic:

- keep essential logos and text inside the central 84% of width;
- keep essential text below the top 14% and above the bottom 22%;
- allow atmosphere and nonessential anatomy to extend beyond that area;
- render a phone preview before approval.

This is an internal safety margin, not a permanent platform guarantee.

## 12.4 Reel cover

Instagram currently recommends a Reel cover size of 420 × 654, approximately 1:1.55.

For production:

1. preserve an editable high-resolution vertical working master;
2. export a 420 × 654 cover proof;
3. preview the profile-grid crop;
4. keep the title and subject readable in both the cover and grid crop;
5. never rely on edge text.

## 12.5 Profile-grid panorama and three-post triptych

A panorama must be generated or composed **once** as one continuous master, then divided mathematically. Never generate the three tiles independently.

### 4:5 triptych master

```text
Continuous master: 3240 × 1350
Three tiles: 1080 × 1350 each
```

### 3:4 triptych master

```text
Continuous master: 3240 × 1440
Three tiles: 1080 × 1440 each
```

### Required process

1. Approve the complete panorama.
2. Freeze color, lighting, horizon, skyline, moon, and cloud continuity.
3. Split at exact pixel columns with no scaling between slices.
4. Name tiles by visual position: `left`, `center`, `right`.
5. Record publication order separately.
6. Generate a simulated grid preview with realistic gutters.
7. Keep faces, wordmarks, moons, and critical landmarks away from tile seams.
8. Upload in reverse visual order when required by the current grid behavior: right, center, left.
9. Verify the live profile before pinning. Platform pin ordering and grid cropping must be checked at publication time.

No overlap or duplicated seam pixels should be added to upload exports. Gutter tolerance belongs in the composition, not through repeated pixels.

## 12.6 Profile avatar and circular proof

For a brand avatar, preserve a square source, preferably 1080 × 1080, and create a circular-crop preview. Keep the emblem or wordmark well inside the circle. Do not publish the proof mask itself.

## 12.7 Color and compression

- Convert final upload exports to sRGB.
- Use high-quality JPEG for opaque painted art.
- Use PNG when sharp typography, flat graphic edges, or transparency requires it.
- Inspect gradients and dark blue-black fields after export because social compression can create banding.
- Avoid unnecessary sharpening and noisy microtexture; both deteriorate under platform compression.
- Preserve a lossless or maximum-quality campaign master before creating the upload export.

---

# 13. Promotional File Naming

Use lowercase kebab-case.

## 13.1 Campaign source and masters

```text
quiet-ledger-<campaign>-<subject>-clean-master-native-<width>x<height>.png
quiet-ledger-<campaign>-<subject>-composed-master-v<revision>-<width>x<height>.png
```

## 13.2 Placement exports

```text
quiet-ledger-<campaign>-<subject>-instagram-feed-4x5-1080x1350-v01.jpg
quiet-ledger-<campaign>-<subject>-instagram-feed-3x4-1080x1440-v01.jpg
quiet-ledger-<campaign>-<subject>-instagram-story-9x16-1080x1920-v01.jpg
quiet-ledger-<campaign>-<subject>-instagram-reel-cover-420x654-v01.jpg
```

## 13.3 Carousel

```text
quiet-ledger-<campaign>-carousel-slide-01-cover-4x5-1080x1350-v01.jpg
quiet-ledger-<campaign>-carousel-slide-02-character-4x5-1080x1350-v01.jpg
quiet-ledger-<campaign>-carousel-slide-03-location-4x5-1080x1350-v01.jpg
```

## 13.4 Triptych

Visual position and publication order are separate metadata.

```text
quiet-ledger-<campaign>-triptych-left-4x5-1080x1350-v01.jpg
quiet-ledger-<campaign>-triptych-center-4x5-1080x1350-v01.jpg
quiet-ledger-<campaign>-triptych-right-4x5-1080x1350-v01.jpg
```

Do not encode upload order into the visual-position filename. Store upload order in `post-plan.json`.

---

# 14. Promotional Registry

Create `data/promotional-art-registry.json` when the first canonical promotional campaign is added.

Suggested schema:

```json
{
  "schemaVersion": 1,
  "platformBaselineVerified": "2026-07-28",
  "campaigns": [
    {
      "id": "new-york-red-moon-triptych",
      "title": "New York Red Moon Profile Triptych",
      "platform": "instagram",
      "status": "publication-ready",
      "canonicality": "promotional-derived-from-canon",
      "sourceAssets": [
        "art-source/promotional/instagram/campaigns/new-york-red-moon-triptych/source/..."
      ],
      "master": "art-source/promotional/instagram/campaigns/new-york-red-moon-triptych/master/...",
      "exportsRoot": "promotional/instagram/new-york-red-moon-triptych",
      "placements": [
        {
          "id": "triptych-left",
          "type": "profile-grid-tile",
          "visualOrder": 1,
          "publishOrder": 3,
          "ratio": "4:5",
          "dimensions": [1080, 1350],
          "file": "promotional/instagram/new-york-red-moon-triptych/profile-grid/...jpg",
          "sha256": "..."
        }
      ],
      "copy": {
        "captionFile": ".../copy/caption.md",
        "altTextFile": ".../copy/alt-text.md",
        "hashtagsFile": ".../copy/hashtags.txt"
      },
      "approval": {
        "art": true,
        "layout": true,
        "copy": false,
        "publication": false
      }
    }
  ]
}
```

Do not store Instagram passwords, tokens, recovery codes, or account credentials in the repository.

---

# 15. Promotional Campaign Package

A complete campaign package should look like:

```text
quiet-ledger-instagram-<campaign-id>-v1/
├── source/
│   └── selected-approved-source.*
├── master/
│   ├── clean/
│   └── composed/
├── exports/
│   ├── feed/
│   ├── carousel/
│   ├── stories/
│   ├── reels/
│   └── profile-grid/
├── previews/
│   ├── phone-feed-preview.jpg
│   ├── story-safe-zone-preview.jpg
│   ├── carousel-sequence-preview.jpg
│   └── profile-grid-preview.jpg
├── copy/
│   ├── caption.md
│   ├── alt-text.md
│   ├── hashtags.txt
│   └── publication-notes.md
├── campaign-brief.md
├── manifest.json
├── post-plan.json
├── validation.json
├── SHA256SUMS.txt
└── README.md
```

A campaign package is not a runtime patch and does not increment the game build version.

---

# 16. Promotional QA Gates

## Gate 1: Source approval

Confirm:

- source is approved or explicitly permitted for promotional use;
- external references are not being published;
- native dimensions and provenance are recorded;
- source is not superseded or rejected.

## Gate 2: Campaign concept approval

Confirm:

- one clear message;
- correct subject;
- correct Quiet Ledger style;
- New York 2018 lock when relevant;
- no invented lore or canon;
- clean master preserved.

## Gate 3: Placement approval

Confirm:

- aspect ratio and dimensions are exact;
- crop is intentional;
- text and logo are readable;
- safe-zone proof passes;
- no important element is clipped;
- carousel order is coherent;
- triptych seams align.

## Gate 4: Technical export approval

Confirm:

- file decodes;
- sRGB profile or correct conversion;
- filename dimensions are correct;
- no guide layers or accidental alpha border;
- compression does not introduce unacceptable banding;
- checksum recorded.

## Gate 5: Publication approval

Confirm separately:

- caption;
- alt text;
- hashtags;
- final post order;
- whether it will be pinned;
- whether music or other copyrighted material is used;
- user approval to publish.

This workflow prepares files. It does not publish them automatically.

---

# 17. New Art-Type Onboarding

When a genuinely new art type enters the project, do not force it into the closest existing folder merely because the name sounds similar.

Examples of future new types:

- modular Sanctum rooms;
- Sanctum furniture overlays;
- faction headquarters;
- operational-node illustrations;
- dialogue portraits;
- animated environmental loops;
- Instagram motion teasers;
- Steam capsule art;
- website press-kit art;
- soundtrack covers;
- merchandise concepts.

Before importing the new type, define:

```text
Canonical category ID
Whether it is concept, source, runtime, promotional, or reference
Required source root
Required production root
Required runtime or publication root
Approval gates
Required metadata
Aspect ratios and format targets
Transparency requirements
Relevant registry
Validator rules
Whether it changes the game build version
Whether it changes canon
Archive and supersession behavior
```

Then:

1. update this document if the rule is general;
2. update `PROJECT_MAP.md` or its current replacement;
3. add or extend the relevant registry schema;
4. extend validation with tests;
5. import the first example through a reversible patch;
6. verify the new path is not loaded accidentally by runtime code;
7. document a complete canonical example.

Never bypass validation because a category is new. Add the category to validation first.

---

# 18. Provenance, Rights, and External References

Every source should record what is known about origin:

- user-created;
- generated for the project;
- derived from approved project art;
- licensed;
- public-domain;
- external reference only;
- unknown.

External references must remain clearly separated from publishable and runtime art.

Do not publish or integrate an external reference as if it were original Quiet Ledger art. A reference may guide anatomy, clothing, architecture, composition, or mood, but production artwork must be newly created or legally usable.

For generated artwork, record where available:

- generation date;
- generation tool;
- source filename;
- generation or image ID;
- parent references;
- approval status;
- known edits;
- native dimensions.

Promotional campaigns should record their source assets so future reuse never becomes an archaeological dig through unnamed PNGs.

---

# 19. Failure Conditions

Stop the operation when:

- the canonical repository cannot be inspected;
- the project version does not match the patch baseline;
- a destination would overwrite an approved source;
- source provenance conflicts with an existing entry;
- an asset claimed to be RGBA is actually opaque;
- alpha contains holes, halos, checkerboard, matte, or clipped anatomy;
- the intended binding cannot be identified confidently;
- a promotional source is an external reference without publication rights;
- a triptych was generated as independent tiles rather than one panorama;
- platform dimensions or safe zones have not been verified for a high-stakes campaign;
- validation fails;
- visual QA was not rendered;
- two similar attempts have failed and prompt drift, reference contamination, source quality, or format failure has not been diagnosed.

Failure must leave the project unchanged or restore it automatically.

---

# 20. Patch Types and Version Rules

## 20.1 Intake patch

```text
quiet-ledger-art-intake-<batch-id>-v1/
```

May change:

- `art-packs/imported/`;
- `art-source/`;
- intake registries;
- intake documentation.

Does not change runtime bindings or the game build version.

### 20.1.1 Executable intake protocol

Art intake must be applied by code, not by manually dragging normalized files into the repository. The human-facing classification plan becomes a machine-readable intake patch.

The reusable project command is:

```bash
node tools/apply-art-intake.mjs /absolute/path/to/quiet-ledger-art-intake-<batch-id>-v1
```

A self-contained intake patch may also include a bootstrap command for a project that does not yet contain the reusable tool:

```bash
node apply.mjs "$HOME/quiet ledger browser game"
```

The intake installer must perform this order:

1. locate and verify the canonical project root;
2. read and record the current game version without changing it;
3. verify that the version satisfies the patch's supported baseline;
4. verify the immutable archive SHA-256;
5. validate every normalized source hash, dimensions, format, mode, and alpha status against the intake manifest;
6. reject path traversal, runtime destinations, promotional destinations, and unexpected overwrite requests;
7. stop on a different pre-existing file unless replacement is explicitly authorized for a protocol document or tool;
8. create a timestamped backup before the first write;
9. copy the immutable archive, checksum file, and normalized archival copies;
10. create a per-batch registry and validation record;
11. merge the batch into the additive intake index;
12. run the project validator when available;
13. generate an installed-target list, state record, rollback script, and `LAST_INTAKE` pointer;
14. automatically restore the pre-intake state if any write or validation step fails.

An intake patch uses this structure:

```text
quiet-ledger-art-intake-<batch-id>-v1/
├── apply.mjs
├── apply.sh
├── rollback-last.mjs
├── rollback-last.sh
├── patch-manifest.json
├── intake-manifest.json
├── payload/
│   ├── art-packs/imported/
│   ├── art-source/
│   ├── docs/
│   └── tools/
├── README.md
└── SHA256SUMS.txt
```

The project stores new batch records additively:

```text
data/
├── art-intake-registry.json                 legacy intake snapshot; preserve unchanged
├── art-intake-validation.json               legacy intake validation; preserve unchanged
├── art-intake-index.json                    additive index of later intakes
├── art-intakes/
│   └── <intake-id>.json                     complete per-batch registry
└── art-intake-validations/
    └── <intake-id>.json                     complete per-batch validation
```

Do not overwrite the legacy one-shot registry merely to append a new batch. Batch-per-file records prevent unrelated intakes from colliding and preserve independent rollback.

The installer must be idempotent. Reapplying an already installed intake with the same archive hash and identical targets should report that it is already present. A matching intake ID with a different archive hash is a hard failure.

The backup root is:

```text
.art-intake-backups/<timestamp>-<intake-id>/
```

It must contain:

```text
previous/                  files that existed before intake
installed-targets.txt
patch-state.json
rollback.mjs
rollback.sh
```

`LAST_INTAKE` may point to the latest successful backup, but rollback metadata inside each backup remains authoritative.

The intake installer must not:

- write to `assets/`;
- write to `promotional/`;
- update runtime registries or bindings;
- rebuild or modify production art;
- increment the game build version;
- silently adopt text embedded in concept boards as canon.

## 20.2 Production-package patch

Creates or updates a source package or reference package. Does not change the game build version unless a separate runtime promotion follows.

## 20.3 Runtime integration patch

May change:

- `assets/`;
- runtime registries;
- HTML, CSS, JavaScript;
- current preview;
- changelog and project version.

Increments the game build version only after validation and visual QA succeed.

## 20.4 Promotional patch

```text
quiet-ledger-promotional-instagram-<campaign-id>-v1/
```

May change:

- `art-source/promotional/`;
- `promotional/`;
- `data/promotional-art-registry.json`;
- campaign documentation.

Does not change the game build version. The campaign has its own version.

---

# 21. Deliverables

## Intake-only deliverables

```text
immutable source archive or preserved batch
intake manifest
registry update
intake validation report
installed-target list
backup
rollback
brief classification summary
```

## Production-conversion deliverables

```text
approved native source preserved
masters
useful variants
crop data
manifest
validation
checksums
previews
README
validated package
```

## Runtime-promotion deliverables

```text
runtime assets
catalog and binding updates
code changes only when required
integration patch
validation report
rendered QA evidence
release notes
version update
rollback
```

## Promotional-production deliverables

```text
clean art master
composed campaign master
placement masters
upload exports
caption and alt text files
post plan
grid, carousel, and safe-zone previews
manifest
validation
checksums
campaign README
```

---

# 22. New-Chat Startup Protocol

A user may paste this block into a new chat:

```text
Read docs/ART_INTAKE_PRODUCTION_RUNTIME_AND_PROMOTIONAL_WORKFLOW.md before handling this batch.

Inspect the canonical repository at $HOME/quiet ledger browser game and verify its current version. Treat uploaded art as intake-only unless I explicitly request production conversion, runtime promotion, or promotional production. Preserve originals and archives, record provenance, dimensions, alpha status, and SHA-256 checksums, classify every file, avoid invented canon or bindings, and use the executable intake-patch protocol with version checks, backup, manifest, validation, installed-target list, and rollback. Do not manually drag normalized files into project folders.

Keep native sources, browser runtime assets, external references, rejected work, and promotional exports in their proper separate roots. Do not increment the game build version for intake-only or promotional-only work. Do not bind an asset to the game or prepare it for publication without explicit approval. For Instagram work, create independent placement crops, preserve a clean master, validate current platform specifications, and render feed, grid, carousel, Story, or Reel previews before claiming QA.
```

---

# 23. Assistant Decision Checklist

Before changing files:

```text
[ ] I inspected the canonical repository.
[ ] I verified the current version.
[ ] I identified the operating mode.
[ ] I preserved the incoming source.
[ ] I know whether each item is concept, reference, approved source, runtime, or promotional.
[ ] I know whether the user requested integration or publication preparation.
[ ] I identified the correct registry.
[ ] I created a reversible plan.
```

Before completing intake:

```text
[ ] Immutable source exists and checksum matches.
[ ] Every file is inventoried and classified.
[ ] Normalized paths are valid.
[ ] No runtime or promotional binding was added accidentally.
[ ] Registry and validation records are complete.
[ ] Backup and rollback exist.
```

Before completing runtime promotion:

```text
[ ] Native source is approved and preserved.
[ ] Runtime variants are validated.
[ ] Bindings resolve.
[ ] JavaScript and CSS parse.
[ ] Preview rebuild succeeds.
[ ] Required viewport renders were inspected.
[ ] Version and changelog were updated only after success.
```

Before completing promotional production:

```text
[ ] Promotional use is approved.
[ ] Clean master is preserved.
[ ] Platform specifications were verified.
[ ] Every placement has an independent crop.
[ ] Text and logo safe zones pass.
[ ] Carousel or triptych order is recorded.
[ ] Grid and phone previews were inspected.
[ ] Caption and alt text are separate files.
[ ] Publication approval remains explicit.
```

---

# 24. Final Rule

The complete art path is:

```text
Incoming source
    → preserved intake
    → classified and registered
    → approved native source
    → controlled production conversion
    → validated production package
    → runtime promotion and/or promotional production
    → rendered QA
    → explicit release or publication approval
```

Never reverse this order.

A tidy folder cannot rescue an unapproved source. A large pixel count cannot rescue missing detail. A successful file copy cannot substitute for rendered QA. A promotional composition cannot silently become canon. A runtime asset cannot be inferred from a reference image. And no new chat should have to guess where the art belongs.

---

# 25. Platform Baseline Note

Instagram specifications in this document were checked against current official Instagram and Meta help material on 2026-07-28. Reverify before final export because platform limits, profile-grid crops, Reel covers, advertising eligibility, and safe-zone overlays may change without corresponding changes to the Quiet Ledger repository.
