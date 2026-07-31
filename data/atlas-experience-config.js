(() => {
  'use strict';

  window.QuietLedgerAtlasExperienceConfig = Object.freeze({
    version: '0.87',
    cartouche: Object.freeze({
      transitionMs: 280,
      overviewLabel: 'THE CALIBRATION ATLAS · NEW YORK · 2018',
      overviewTagline: 'The city does not punish. It remembers.'
    }),
    index: Object.freeze({
      idleDelayMs: 1500,
      idleOpacityMin: 0.34,
      idleOpacityMax: 0.40,
      idleOpacityDelta: 0.24,
      selectedRowOpacity: 0.82
    }),
    choreography: Object.freeze({
      drawerReserveDelayMs: 230,
      dossierRevealDelayMs: 0,
      fallbackSettleMs: 1550
    }),
    collision: Object.freeze({
      enabled: true,
      leaderThresholdPx: 7,
      queryPaddingPx: 5,
      bodyBoundsPx: Object.freeze({ left: 25, right: 25, top: 84, bottom: 12 }),
      viewportMarginPx: 14,
      candidates: Object.freeze([
        Object.freeze([0, 0]),
        Object.freeze([0, -18]),
        Object.freeze([18, 0]),
        Object.freeze([-18, 0]),
        Object.freeze([0, 18]),
        Object.freeze([14, -14]),
        Object.freeze([-14, -14])
      ]),
      labelLayerIds: Object.freeze([
        'ql-university-campus-names',
        'ql-canon-reference-names-primary',
        'ql-canon-reference-names-secondary',
        'ql-landmark-names-primary',
        'ql-landmark-names-secondary',
        'ql-anchor-labels',
        'ql-landmark-area-labels',
        'ql-coastal-district-labels',
        'ql-district-labels',
        'ql-borough-labels',
        'ql-crossing-labels'
      ]),
      locationOffsets: Object.freeze({})
    })
  });
})();