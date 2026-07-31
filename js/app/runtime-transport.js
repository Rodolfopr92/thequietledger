(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const params = new URLSearchParams(window.location.search);
  const requestedMode = params.get('transport');
  const requestedApi = params.get('api');

  const validBaseUrl = value => {
    if (!value) return '';
    const trimmed = String(value).trim().replace(/\/$/, '');
    if (trimmed.startsWith('/')) return trimmed;
    try {
      const url = new URL(trimmed);
      return ['http:', 'https:'].includes(url.protocol) ? url.href.replace(/\/$/, '') : '';
    } catch {
      return '';
    }
  };

  const baseUrl = validBaseUrl(requestedApi);
  const httpRequested = requestedMode === 'http' || Boolean(baseUrl);
  const override = Object.freeze({
    mode: httpRequested ? 'http' : 'local',
    ...(baseUrl ? { baseUrl } : {})
  });

  window.QuietLedgerRuntimeServicesOverride = override;
  root.runtimeTransport = Object.freeze({
    mode: override.mode,
    baseUrl: override.baseUrl || '/api',
    queryDriven: httpRequested,
    describe: () => override.mode === 'http'
      ? `HTTP backend at ${override.baseUrl || '/api'}`
      : 'Local browser repositories'
  });
})();
