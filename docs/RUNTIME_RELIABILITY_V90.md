# Runtime Reliability · v0.90

## Fixed defects

### Standalone preview drift

The old builder maintained separate hardcoded CSS and JavaScript lists. It omitted the selected-arrow, Atlas-controls, and Atlas-experience systems and failed to remove query-versioned tags.

The v0.90 builder now:

- discovers local CSS and JavaScript from `index.html` in document order;
- strips query strings only for filesystem resolution;
- removes the exact discovered tags;
- inlines local assets;
- fails if local `assets/`, `styles/`, `js/`, `data/`, or `i18n.js` references remain;
- writes the discovered module graph to `dist/build-report.json`.

### Rapid Atlas selection race

Marker reaffirm listeners and timers now belong to the same choreography serial as camera movement and drawer settlement. A new selection cancels the previous selection's move-end listener and fallback timer.

### Atlas initialization deadlock

A base-style timeout now:

- rejects with `AtlasInitializationError` and code `STYLE_LOAD_TIMEOUT`;
- clears timers and listeners;
- removes the incomplete map;
- resets the initialization promise;
- permits a retry without reloading the browser page.

A verified-render timeout also resets the failed map and emits `quietledger:maprenderfailure`.

### Format priority

The Atlas drawer now lists AVIF before WebP, matching the project delivery policy.

### Shell lifecycle

Countdown intervals stop when no active countdown remains. The responsive `ResizeObserver`, interval, and pending alignment timers are released on `pagehide`.

## Public diagnostics

```js
QuietLedger.mapRuntime.get()
QuietLedger.mapRuntime.retry()
QuietLedger.mapRuntime.reset()
QuietLedger.services.mode
await QuietLedger.services.health()
```

## Validation gates

v0.90 validation checks:

- backend-boundary files and load order;
- centralized build version;
- Atlas reaffirm cancellation;
- initialization rejection and retry;
- AVIF-first drawer order;
- shell lifecycle cleanup;
- standalone module graph completeness;
- zero remaining local references in `dist/index.html`.
