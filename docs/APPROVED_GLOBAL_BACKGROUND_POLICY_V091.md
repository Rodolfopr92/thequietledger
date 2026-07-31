# Approved Global Background Policy · v0.91

## Canonical rule

Until another background is explicitly approved, the only static application-shell background is the responsive New York night family under:

```text
assets/backgrounds/new-york/
```

All ordinary routes inherit that shared shell background. The Atlas is the sole structural exception because it renders an interactive MapLibre map surface rather than a static page background.

## Forbidden behavior

Route templates must not define inline background images, `--page-art`, or references to `assets/art/`. A new route-specific background requires explicit art approval and an intentional update to `apps/web/app-manifest.json`.

## Legacy placeholder art

The former Sanctum, Grimoire, and Operations backgrounds were inherited prototype placeholders. They are not approved runtime backgrounds and are quarantined under `archive/legacy-route-backgrounds/` by the installation patch.

## Enforcement

The policy is enforced in three places:

1. `apps/web/app-manifest.json` declares the approved background root and disables route-specific backgrounds.
2. `tools/build-app.mjs` rejects generated HTML that violates the policy.
3. `tests/architecture/approved-background-policy.test.mjs` checks every route template, the shared background fragment, CSS, and generated HTML.
