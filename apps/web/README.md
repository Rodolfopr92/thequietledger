# Quiet Ledger Web Application

The web application is a persistent-shell browser client.

- Editable HTML authority: `index.template.html` and `src/templates/`
- Route and runtime graph: `app-manifest.json`
- Bootstrap: `src/main.js`
- Generated files: `src/generated/`
- Existing feature controllers: project-root `js/`
- Runtime styles: project-root `styles/`

The root project is the Vite root so approved runtime assets and the existing controller tree remain available during incremental migration.
