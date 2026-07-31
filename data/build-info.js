(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  root.buildInfo = Object.freeze({
    version: '0.91',
    channel: 'development',
    builtAt: null,
    schemas: Object.freeze({
      applicationManifest: 1,
      routeRegistry: 1,
      backendContracts: 1,
      serviceContainer: 1,
      canonSnapshot: 1,
      gameCore: 1,
      assetCatalog: 1
    })
  });
})();
