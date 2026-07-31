(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const override = window.QuietLedgerRuntimeServicesOverride || {};
  const mode = override.mode === 'http' ? 'http' : 'local';
  const baseUrl = typeof override.baseUrl === 'string' && override.baseUrl.trim()
    ? override.baseUrl.trim().replace(/\/$/, '')
    : '/api';

  root.runtimeServicesConfig = Object.freeze({
    schemaVersion: 1,
    mode,
    baseUrl,
    requestTimeoutMs: Number.isFinite(Number(override.requestTimeoutMs))
      ? Math.max(1000, Number(override.requestTimeoutMs))
      : 8000,
    storageNamespace: 'quiet-ledger',
    endpoints: Object.freeze({
      health: '/v1/health',
      zones: '/v1/atlas/zones',
      characters: '/v1/characters',
      saves: '/v1/saves',
      news: '/v1/news'
    })
  });
})();
