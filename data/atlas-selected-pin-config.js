(() => {
  'use strict';

  const selectedAssets = Object.freeze({
    body: Object.freeze({
      webp1x: 'assets/ui/atlas/selected-arrow/body/webp/selected-arrow-body-128x256-1x.webp?v=4.6',
      webp2x: 'assets/ui/atlas/selected-arrow/body/webp/selected-arrow-body-256x512-2x.webp?v=4.6',
      png1x: 'assets/ui/atlas/selected-arrow/body/png/selected-arrow-body-128x256-1x.png?v=4.6',
      png2x: 'assets/ui/atlas/selected-arrow/body/png/selected-arrow-body-256x512-2x.png?v=4.6'
    }),
    aura: Object.freeze({
      webp1x: 'assets/ui/atlas/selected-arrow/effects/webp/selected-arrow-aura-192x192-1x.webp',
      webp2x: 'assets/ui/atlas/selected-arrow/effects/webp/selected-arrow-aura-384x384-2x.webp',
      png1x: 'assets/ui/atlas/selected-arrow/effects/png/selected-arrow-aura-192x192-1x.png',
      png2x: 'assets/ui/atlas/selected-arrow/effects/png/selected-arrow-aura-384x384-2x.png'
    }),
    rings: Object.freeze({
      webp1x: 'assets/ui/atlas/selected-arrow/effects/webp/selected-arrow-rings-192x192-1x.webp',
      webp2x: 'assets/ui/atlas/selected-arrow/effects/webp/selected-arrow-rings-384x384-2x.webp',
      png1x: 'assets/ui/atlas/selected-arrow/effects/png/selected-arrow-rings-192x192-1x.png',
      png2x: 'assets/ui/atlas/selected-arrow/effects/png/selected-arrow-rings-384x384-2x.png'
    }),
    calibration: Object.freeze({
      webp1x: 'assets/ui/atlas/selected-arrow/effects/webp/selected-arrow-calibration-192x192-1x.webp',
      webp2x: 'assets/ui/atlas/selected-arrow/effects/webp/selected-arrow-calibration-384x384-2x.webp',
      png1x: 'assets/ui/atlas/selected-arrow/effects/png/selected-arrow-calibration-192x192-1x.png',
      png2x: 'assets/ui/atlas/selected-arrow/effects/png/selected-arrow-calibration-384x384-2x.png'
    }),
    particles: Object.freeze({
      webp1x: 'assets/ui/atlas/selected-arrow/effects/webp/selected-arrow-particles-192x192-1x.webp',
      webp2x: 'assets/ui/atlas/selected-arrow/effects/webp/selected-arrow-particles-384x384-2x.webp',
      png1x: 'assets/ui/atlas/selected-arrow/effects/png/selected-arrow-particles-192x192-1x.png',
      png2x: 'assets/ui/atlas/selected-arrow/effects/png/selected-arrow-particles-384x384-2x.png'
    }),
    contact: Object.freeze({
      webp1x: 'assets/ui/atlas/selected-arrow/effects/webp/selected-arrow-contact-192x192-1x.webp',
      webp2x: 'assets/ui/atlas/selected-arrow/effects/webp/selected-arrow-contact-384x384-2x.webp',
      png1x: 'assets/ui/atlas/selected-arrow/effects/png/selected-arrow-contact-192x192-1x.png',
      png2x: 'assets/ui/atlas/selected-arrow/effects/png/selected-arrow-contact-384x384-2x.png'
    })
  });

  const themedAssets = theme => Object.freeze(
    Object.fromEntries(
      Object.entries(selectedAssets).map(([layer, files]) => [
        layer,
        Object.freeze(
          Object.fromEntries(
            Object.entries(files).map(([kind, path]) => [
              kind,
              path.replace(
                'assets/ui/atlas/selected-arrow/',
                `assets/ui/atlas/selected-arrow/themes/${theme}/`
              ).replace(/\?.*$/, '') + '?v=compass-gold-2'
            ])
          )
        )
      ])
    )
  );

  const compassGoldAssets = themedAssets('compass-gold');

  window.QuietLedgerAtlasSelectedPinConfig = Object.freeze({
    version: '0.89',
    theme: 'compass-gold',
    themes: Object.freeze({
      selected: Object.freeze({
        label: 'Approved oxblood',
        assets: selectedAssets,
        visual: Object.freeze({
          oxbloodRgb: '151, 39, 48',
          leaderRgb: '220, 82, 91',
          leaderCoreRgb: '215, 95, 103'
        }),
        lighting: Object.freeze({
          colorRgb: '166, 36, 48',
          opacity: 0.20,
          coreAlpha: 0.100,
          midAlpha: 0.028
        })
      }),
      'compass-gold': Object.freeze({
        label: 'Compass antique brass body v2',
        assets: compassGoldAssets,
        visual: Object.freeze({
          oxbloodRgb: '177, 145, 91',
          leaderRgb: '190, 160, 103',
          leaderCoreRgb: '221, 204, 163'
        }),
        lighting: Object.freeze({
          colorRgb: '161, 132, 81',
          opacity: 0.17,
          coreAlpha: 0.080,
          midAlpha: 0.022
        })
      })
    }),
    geometry: Object.freeze({
      stageSize: 128,
      bodyWidth: 42,
      bodyHeight: 84,
      bodyTipOffset: 7,
      auraSize: 106,
      ringsSize: 110,
      calibrationSize: 100,
      particlesSize: 106,
      contactSize: 66,
      verticalOffset: 0
    }),
    animation: Object.freeze({
      cycleMs: 2700,
      hoverDistancePx: 4,
      easing: 'cubic-bezier(.37, 0, .63, 1)'
    }),
    zoom: Object.freeze({
      minimum: 7,
      maximum: 14,
      minimumScale: 0.68,
      maximumScale: 1.0,
      easingPower: 1.3,
      updateThreshold: 0.0025
    }),
    visual: Object.freeze({
      bodyOpacity: 1.0,
      bodyDensityOpacity: 0.26,
      fieldRestOpacity: 0.64,
      fieldPeakOpacity: 0.84,
      auraOpacity: 0.52,
      ringsOpacity: 0.27,
      calibrationOpacity: 0.2,
      particlesOpacity: 0.1,
      contactRestOpacity: 0.28,
      contactPeakOpacity: 0.5,
      bodyGlowOpacity: 0,
      oxbloodRgb: '151, 39, 48',
      leaderRgb: '220, 82, 91',
      leaderCoreRgb: '215, 95, 103'
    }),
    lighting: Object.freeze({
      enabled: true,
      size: 116,
      opacity: 0.2,
      blurPx: 5,
      colorRgb: '166, 36, 48',
      coreAlpha: 0.1,
      midAlpha: 0.028,
      coreStopPercent: 10,
      midStopPercent: 36,
      outerStopPercent: 68
    }),
    focus: Object.freeze({
      reaffirmBeforeFlight: true,
      reaffirmAfterFlight: true,
      reaffirmDelayMs: 1080
    }),
    effects: Object.freeze({
      aura: true,
      rings: true,
      calibration: true,
      particles: true,
      contact: true
    }),
    performance: Object.freeze({
      realtimeGlb: false,
      staticImageLayers: 6,
      bodyVisualCopies: 2,
      cssGeneratedMapLight: true,
      animatedElements: 3,
      animatedProperties: Object.freeze(['transform', 'opacity']),
      mapRenderListener: false,
      blendGroups: 2,
      targetDecodedMiB: 3.4,
      pauseWhenHidden: true
    })
  });
})();
