(() => {
  'use strict';

  window.QuietLedgerAtlasControlConfig = Object.freeze({
    version: '0.86',
    storageKey: 'quiet-ledger:atlas-controls:v2',
    legacyStorageKey: 'quiet-ledger:atlas-controls:v1',
    index: Object.freeze({
      surfaceOpacity: 0.62,
      surfaceOpacityMin: 0.48,
      surfaceOpacityMax: 0.72,
      rowHeightPx: 42,
      rowHeightMinPx: 38,
      rowHeightMaxPx: 50
    }),
    compass: Object.freeze({
      opacity: 0.96,
      opacityMin: 0.35,
      opacityMax: 1.00
    }),
    marker: Object.freeze({
      scale: 1.0,
      scaleMin: 0.75,
      scaleMax: 1.15,
      bodyDensityOpacity: 0.26,
      bodyDensityMin: 0,
      bodyDensityMax: 0.70,
      cycleMs: 2700,
      cycleMinMs: 1800,
      cycleMaxMs: 4200,
      auraLightOpacity: 0.20,
      auraLightMin: 0,
      auraLightMax: 0.40
    })
  });
})();
