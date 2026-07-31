# The Quiet Ledger v0.91
## Development Workflow

## Prerequisites

- Node.js 22.12 or newer. The project pins 22.16 through `.nvmrc`.
- npm matching the installed Node release.
- Python 3 and Pillow for existing art validators.
- Internet access for MapLibre/OpenFreeMap, Google Fonts and NOAA data while using the Atlas.
- Blender only for selected-arrow source production, not ordinary application development.

## One-time workspace setup

```bash
cd "$HOME/quiet ledger browser game"
npm install
```

The exact Vite version is pinned in `package.json`. A lockfile should be generated and retained when the repository is prepared for Git publication.

## Daily full-stack development

```bash
npm run dev:full
```

This starts:

- Vite frontend: `http://127.0.0.1:8000/`
- development API: `http://127.0.0.1:8787/api`

Vite proxies `/api` to the development API. The frontend still defaults to local repositories. To exercise HTTP adapters, open:

```text
http://127.0.0.1:8000/?transport=http#atlas
```

## Frontend-only development

```bash
npm run dev
```

The legacy-compatible static workflow remains available:

```bash
node tools/build-app.mjs
python3 -m http.server 8000 --bind 127.0.0.1
```

The Python server does not provide API endpoints. It uses local browser repositories.

## API-only development

```bash
npm run dev:api
```

Health check:

```text
GET http://127.0.0.1:8787/api/v1/health
```

The v0.91 API uses volatile in-memory state. Restarting it erases writes.

## Source generation

After changing the application manifest or any HTML template:

```bash
npm run build:app
```

After changing browser canon or the sample dossier:

```bash
npm run build:shared
```

Do not edit these generated files directly:

- `index.html`
- `data/app-route-registry.js`
- `apps/web/src/generated/runtime-loader.js`
- `apps/web/src/generated/build-report.json`
- `packages/canon/data/*.snapshot.json`

## Validation

Fast architectural and regression suite:

```bash
npm test
npm run validate:architecture
```

Complete gate:

```bash
npm run check
```

The complete gate regenerates shared data and application sources, runs package, API, architecture and legacy reliability tests, builds the standalone preview, then runs both architecture and full-project validation.

## Production and QA builds

Normal deployable build:

```bash
npm run build:web
```

Output:

```text
dist/web/
```

Self-contained QA snapshot:

```bash
npm run build:standalone
```

Output:

```text
dist/index.html
```

The standalone file is expected to be large because it embeds local runtime assets.

## Adding a route

1. Add a template under `apps/web/src/templates/pages/`.
2. Add one route record to `apps/web/app-manifest.json`.
3. Add navigation only when the route should be reachable.
4. Run `npm run build:app`.
5. Add lifecycle behavior through `QuietLedger.routeLifecycle` rather than putting route-specific conditionals into the shell.
6. Add tests.

## Adding a backend-backed feature

1. Define or extend shared contracts in `packages/contracts/`.
2. Add server behavior behind the API route layer.
3. Add a state-store method only when persistence is required.
4. Add a browser repository port implementation.
5. Expose domain-facing methods through a service.
6. Keep the local adapter contract-compatible.
7. Add parity and API integration tests.

## Adding gameplay rules

1. Define the command and result contract.
2. Implement deterministic rule logic in `packages/game-core` or a future domain package.
3. Do not read DOM, local storage, clock time or network state directly inside rules.
4. Inject random sources, clocks and repositories through execution context when needed.
5. Test the rule without a browser or server.
6. Let the backend become authoritative before competitive or transactional play is exposed.

## Troubleshooting

### Vite command not found

Run `npm install` from the project root.

### Port 8000 or 8787 already in use

Stop the previous development process before starting `npm run dev:full`.

### Generated source drift

Run the corresponding generator. Do not patch generated output by hand.

### Atlas cannot load map data

Confirm internet access. The application shell and local services can still load without remote map providers, but the live Atlas requires them.
