# Backend Readiness and Service Boundary · v0.90

## Status

The Quiet Ledger remains a frontend-only browser prototype in v0.90. No application backend, database, authentication system, or server-authoritative game state is introduced by this release.

v0.90 creates a stable boundary so future backend work can replace adapters without rewriting page controllers.

## Architecture

```text
UI controllers
  ↓
Domain services
  ↓
Repository ports
  ↓
Local adapters today | HTTP adapters later
```

### UI controllers

Current pages continue to render and interact with the browser. New gameplay work should request data and mutations from `QuietLedger.services` rather than directly calling `fetch`, reading static globals, or treating `localStorage` as canonical state.

### Domain services

- `QuietLedger.services.atlas`
- `QuietLedger.services.characters`
- `QuietLedger.services.saves`
- `QuietLedger.services.news`

All service methods are asynchronous, even in local mode. This keeps the call shape compatible with a later network backend.

### Repository ports and adapters

Local adapters use the existing canon registries and namespaced browser storage:

- `LocalAtlasRepository`
- `LocalCharacterRepository`
- `LocalSaveRepository`
- `LocalNewsRepository`

HTTP adapters use the single `ApiClient`:

- `HttpAtlasRepository`
- `HttpCharacterRepository`
- `HttpSaveRepository`
- `HttpNewsRepository`

No page should create its own network client.

## Runtime configuration

`data/runtime-services-config.js` defaults to:

```text
mode: local
baseUrl: /api
request timeout: 8000 ms
```

A future server-enabled build can define this before the configuration script loads:

```js
window.QuietLedgerRuntimeServicesOverride = {
  mode: 'http',
  baseUrl: 'https://example.invalid/api',
  requestTimeoutMs: 8000
};
```

The production URL must come from deployment configuration, not player-controlled query parameters.

## Proposed API surface

```text
GET    /api/v1/health
GET    /api/v1/atlas/zones
GET    /api/v1/atlas/zones/:zoneId
GET    /api/v1/atlas/zones/:zoneId/locations
GET    /api/v1/atlas/zones/:zoneId/locations/:locationId
GET    /api/v1/characters
GET    /api/v1/characters/:characterId
PUT    /api/v1/characters/:characterId
DELETE /api/v1/characters/:characterId
GET    /api/v1/saves
GET    /api/v1/saves/:slotId
PUT    /api/v1/saves/:slotId
DELETE /api/v1/saves/:slotId
GET    /api/v1/news
GET    /api/v1/news/:newsId
```

Responses may be plain contract values or wrapped as:

```json
{ "data": {} }
```

## Authority boundary

Frontend-owned:

- rendering;
- responsive layout;
- animation;
- localization;
- public Atlas presentation;
- accessibility preferences;
- non-authoritative visual settings.

Backend-owned when implemented:

- authentication and sessions;
- persistent characters;
- inventory and currency;
- save slots;
- operation and combat outcomes;
- progression and unlocks;
- hidden discoveries;
- messages, market, rankings, and moderation;
- authoritative timestamps and revision checks.

## Migration rule

Move one feature at a time:

1. define or tighten its contract;
2. route the page through a domain service;
3. keep the local repository as a test and offline adapter;
4. implement the HTTP repository;
5. switch deployment configuration to `http`;
6. never let the page know which adapter is active.

The current Atlas controller still reads some established static registries synchronously. New Atlas data work should use the service boundary, and later migrations can retire those direct reads incrementally.
