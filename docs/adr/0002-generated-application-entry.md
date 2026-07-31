# ADR 0002: Generated Application Entry

**Status:** Accepted in v0.91

The persistent shell remains one browser document, but the editable source is split into governed shell and route templates. `tools/build-app.mjs` generates root `index.html`. Runtime HTML fragment fetching and JavaScript template-string markup are rejected because they introduce boot ordering and partial-load failures.
