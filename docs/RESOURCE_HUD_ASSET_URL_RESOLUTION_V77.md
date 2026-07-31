# Resource HUD Asset URL Resolution · v0.77

## Symptom

The server logged successful `/assets/...` requests from stylesheet defaults,
followed by failed `/styles/assets/...` requests after JavaScript initialized.

## Cause

The JavaScript registry assigned relative `url("assets/...")` values to CSS
custom properties. When those values were consumed by declarations in
`styles/resource-hud.css`, the browser resolved them against the stylesheet
directory.

## Correction

Each registry path is converted to an absolute document URL:

```js
new URL(path, document.baseURI).href
```

The resulting CSS custom-property values cannot drift into `/styles/assets/`.

## Exclusions

- No CSS geometry change
- No liquid asset change
- No animation timing change
- No chassis or glass change
- Soul Points unchanged
- Secondary resources unchanged
