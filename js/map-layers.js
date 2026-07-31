(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const { config, mapFoundationData: data, utils } = root;
  const {
    addSourceOnce,
    addLayerOnce,
    addImageOnce,
    getStyleFont
  } = utils;

  const toFeatureCollection = features => ({ type: 'FeatureCollection', features });

  function addPermanentAnchors(map) {
    addSourceOnce(map, 'ql-permanent-anchors', {
      type: 'geojson',
      data: data.permanentAnchors
    });

    addLayerOnce(map, {
      id: 'ql-jfk-runway-casing',
      type: 'line',
      source: 'ql-permanent-anchors',
      filter: ['==', ['get', 'kind'], 'runway'],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': '#080a0d',
        'line-opacity': .86,
        'line-width': ['interpolate', ['linear'], ['zoom'], 8, 1.4, 11.4, 4.2]
      }
    });

    addLayerOnce(map, {
      id: 'ql-jfk-runways',
      type: 'line',
      source: 'ql-permanent-anchors',
      filter: ['==', ['get', 'kind'], 'runway'],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': '#a9a29b',
        'line-opacity': .72,
        'line-width': ['interpolate', ['linear'], ['zoom'], 8, .45, 11.4, 1.5],
        'line-dasharray': [5, 1.4]
      }
    });

    addLayerOnce(map, {
      id: 'ql-brooklyn-bridge-casing',
      type: 'line',
      source: 'ql-permanent-anchors',
      filter: ['==', ['get', 'kind'], 'bridge'],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': '#08080b',
        'line-opacity': .90,
        'line-width': ['interpolate', ['linear'], ['zoom'], 8, 1.2, 11.4, 3.3]
      }
    });

    addLayerOnce(map, {
      id: 'ql-brooklyn-bridge',
      type: 'line',
      source: 'ql-permanent-anchors',
      filter: ['==', ['get', 'kind'], 'bridge'],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': '#c0a98d',
        'line-opacity': .80,
        'line-width': ['interpolate', ['linear'], ['zoom'], 8, .45, 11.4, 1.25]
      }
    });

    addLayerOnce(map, {
      id: 'ql-museum-mile',
      type: 'line',
      source: 'ql-permanent-anchors',
      filter: ['==', ['get', 'kind'], 'corridor'],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: {
        'line-color': '#a99272',
        'line-opacity': .58,
        'line-width': ['interpolate', ['linear'], ['zoom'], 8, .45, 11.4, 1.15],
        'line-dasharray': [1.1, 1.4]
      }
    });

    addLayerOnce(map, {
      id: 'ql-times-square-ring',
      type: 'circle',
      source: 'ql-permanent-anchors',
      filter: ['==', ['get', 'kind'], 'square'],
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 8, 2.8, 11.4, 5.5],
        'circle-color': '#35161d',
        'circle-opacity': .92,
        'circle-stroke-color': '#b74a52',
        'circle-stroke-opacity': .88,
        'circle-stroke-width': 1.2
      }
    });
  }


  const referenceStrokeColor = [
    'match', ['get', 'category'],
    'academic', '#9584a7',
    'medical', '#a16f78',
    'transit', '#aa9877',
    'cemetery', '#79867a',
    'carceral', '#765a65',
    'industrial', '#6f7b82',
    'archive', '#a38c71',
    'civic', '#986775',
    'sacred', '#b1a184',
    'museum', '#9a8aa1',
    'landscape', '#71877f',
    'fortification', '#87908c',
    'culture', '#98827d',
    'infrastructure', '#71858d',
    '#93877d'
  ];

  function addCanonReferences(map, i18n) {
    if (!config.featureFlags.canonReferences || !Array.isArray(data.canonReferences)) return;

    const font = getStyleFont(map);
    const features = data.canonReferences.map((item, index) => ({
      type: 'Feature',
      id: index,
      properties: {
        key: item.key,
        name: i18n.t(item.key),
        category: item.category,
        importance: item.importance,
        provenance: item.provenance,
        zoneId: item.zoneId
      },
      geometry: { type: 'Point', coordinates: item.coordinates }
    }));

    addSourceOnce(map, 'ql-canon-references', {
      type: 'geojson',
      data: toFeatureCollection(features)
    });

    const addReferenceDots = (id, importance, minzoom, opacityValue) => addLayerOnce(map, {
      id,
      type: 'circle',
      source: 'ql-canon-references',
      filter: ['all', ['==', ['get', 'importance'], importance], ['!=', ['get', 'zoneId'], 'Z02']],
      minzoom,
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], minzoom, 1.8, 10.4, 2.45, 11.4, 3.2],
        'circle-color': '#111218',
        'circle-opacity': .86,
        'circle-stroke-color': referenceStrokeColor,
        'circle-stroke-opacity': opacityValue,
        'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], minzoom, .75, 11.4, 1.15],
        'circle-blur': .02
      }
    });

    addReferenceDots('ql-canon-reference-dots-primary', 1, 9.05, .84);
    addReferenceDots('ql-canon-reference-dots-secondary', 2, 9.95, .68);

    /* v0.66 · University Campuses is a distributed Zone. Keep all four
       resolved campus anchors legible at city scale rather than allowing the
       representative NYU artwork ring to imply that the Zone is singular. */
    addLayerOnce(map, {
      id: 'ql-university-campus-rings',
      type: 'circle',
      source: 'ql-canon-references',
      filter: ['==', ['get', 'zoneId'], 'Z02'],
      minzoom: 8.65,
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 8.65, 4.5, 10.2, 6.2, 11.4, 8.0],
        'circle-color': 'rgba(7,8,12,.30)',
        'circle-stroke-color': '#ad5360',
        'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 8.65, .85, 11.4, 1.35],
        'circle-stroke-opacity': ['interpolate', ['linear'], ['zoom'], 8.65, .60, 11.4, .92],
        'circle-blur': .025
      }
    });

    addLayerOnce(map, {
      id: 'ql-university-campus-centers',
      type: 'circle',
      source: 'ql-canon-references',
      filter: ['==', ['get', 'zoneId'], 'Z02'],
      minzoom: 8.65,
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 8.65, 1.15, 11.4, 2.15],
        'circle-color': '#d2b5a7',
        'circle-opacity': .92,
        'circle-stroke-color': '#451923',
        'circle-stroke-width': .65,
        'circle-stroke-opacity': .95
      }
    });

    addLayerOnce(map, {
      id: 'ql-university-campus-names',
      type: 'symbol',
      source: 'ql-canon-references',
      filter: ['==', ['get', 'zoneId'], 'Z02'],
      minzoom: 9.18,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': font,
        'text-size': ['interpolate', ['linear'], ['zoom'], 9.18, 7.7, 11.4, 10.0],
        'text-letter-spacing': .075,
        'text-offset': [0, 1.28],
        'text-anchor': 'top',
        'text-padding': 5,
        'text-allow-overlap': false,
        'text-optional': true,
        'symbol-sort-key': ['get', 'importance']
      },
      paint: {
        'text-color': '#d7c7bc',
        'text-opacity': .82,
        'text-halo-color': '#090a0e',
        'text-halo-width': 1.55,
        'text-halo-blur': .34
      }
    });

    addLayerOnce(map, {
      id: 'ql-zone-art-reference-ring',
      type: 'circle',
      source: 'ql-canon-references',
      filter: ['==', ['get', 'key'], 'reference.nyuWashingtonSquare'],
      minzoom: 8.7,
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 8.7, 5.5, 10.4, 8.5, 11.4, 11],
        'circle-color': 'rgba(0,0,0,0)',
        'circle-stroke-color': '#a84450',
        'circle-stroke-width': 1.15,
        'circle-stroke-opacity': ['interpolate', ['linear'], ['zoom'], 8.7, .48, 11.4, .88],
        'circle-blur': .05
      }
    });

    const addReferenceNames = (id, importance, minzoom, textOpacity) => addLayerOnce(map, {
      id,
      type: 'symbol',
      source: 'ql-canon-references',
      filter: ['all', ['==', ['get', 'importance'], importance], ['!=', ['get', 'zoneId'], 'Z02']],
      minzoom,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': font,
        'text-size': ['interpolate', ['linear'], ['zoom'], minzoom, 7.4, 11.4, importance === 1 ? 9.3 : 8.7],
        'text-letter-spacing': .065,
        'text-offset': [0, 1.0],
        'text-anchor': 'top',
        'text-padding': 5,
        'text-allow-overlap': false,
        'text-optional': true,
        'symbol-sort-key': ['get', 'importance']
      },
      paint: {
        'text-color': '#c9beb1',
        'text-opacity': textOpacity,
        'text-halo-color': '#090b0f',
        'text-halo-width': 1.35,
        'text-halo-blur': .3
      }
    });

    addReferenceNames('ql-canon-reference-names-primary', 1, 10.1, .70);
    addReferenceNames('ql-canon-reference-names-secondary', 2, 10.72, .54);
  }

  function addRegionalContext(map, i18n) {
    if (!config.featureFlags.regionalContext || !Array.isArray(data.regionalContext)) return;

    const font = getStyleFont(map);
    const features = data.regionalContext.map((item, index) => ({
      type: 'Feature',
      id: index,
      properties: {
        key: item.key,
        name: i18n.t(item.key),
        kind: item.kind,
        provenance: item.provenance
      },
      geometry: { type: 'Point', coordinates: item.coordinates }
    }));

    addSourceOnce(map, 'ql-regional-context', {
      type: 'geojson',
      data: toFeatureCollection(features)
    });

    addLayerOnce(map, {
      id: 'ql-outer-region-labels',
      type: 'symbol',
      source: 'ql-regional-context',
      filter: ['==', ['get', 'kind'], 'outer-region'],
      minzoom: 8.0,
      maxzoom: 10.75,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': font,
        'text-size': ['interpolate', ['linear'], ['zoom'], 8, 12, 10.75, 17],
        'text-letter-spacing': .24,
        'text-allow-overlap': false,
        'text-padding': 14
      },
      paint: {
        'text-color': '#8e8585',
        'text-opacity': .34,
        'text-halo-color': '#111217',
        'text-halo-width': 1.6,
        'text-halo-blur': .5
      }
    });

    addLayerOnce(map, {
      id: 'ql-outer-city-labels',
      type: 'symbol',
      source: 'ql-regional-context',
      filter: ['==', ['get', 'kind'], 'outer-city'],
      minzoom: 8.7,
      maxzoom: 11.4,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': font,
        'text-size': ['interpolate', ['linear'], ['zoom'], 8.7, 8.2, 11.4, 10.8],
        'text-letter-spacing': .11,
        'text-allow-overlap': false,
        'text-padding': 8
      },
      paint: {
        'text-color': '#9f9693',
        'text-opacity': .42,
        'text-halo-color': '#111217',
        'text-halo-width': 1.3,
        'text-halo-blur': .35
      }
    });

    addLayerOnce(map, {
      id: 'ql-outer-landform-labels',
      type: 'symbol',
      source: 'ql-regional-context',
      filter: ['==', ['get', 'kind'], 'outer-landform'],
      minzoom: 9.0,
      maxzoom: 11.4,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': font,
        'text-size': ['interpolate', ['linear'], ['zoom'], 9, 7.5, 11.4, 9.4],
        'text-letter-spacing': .10,
        'text-allow-overlap': false,
        'text-padding': 7
      },
      paint: {
        'text-color': '#78868b',
        'text-opacity': .36,
        'text-halo-color': '#111217',
        'text-halo-width': 1.2,
        'text-halo-blur': .3
      }
    });
  }

  function createLandmarkIcon(category) {
    const size = 64;
    const scale = 2;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    ctx.translate(.5, .5);
    ctx.lineWidth = 1.15;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(231, 211, 181, .92)';
    ctx.fillStyle = 'rgba(56, 18, 25, .88)';
    ctx.shadowColor = 'rgba(0, 0, 0, .72)';
    ctx.shadowBlur = 2;

    const center = 15.5;

    if (category === 'monument') {
      ctx.beginPath();
      ctx.moveTo(center, 5);
      ctx.lineTo(26, center);
      ctx.lineTo(center, 26);
      ctx.lineTo(5, center);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(center, center, 2.4, 0, Math.PI * 2);
      ctx.stroke();
    } else if (category === 'institution') {
      ctx.beginPath();
      ctx.rect(6, 6, 19, 19);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(center, 9);
      ctx.lineTo(center, 22);
      ctx.moveTo(10, center);
      ctx.lineTo(21, center);
      ctx.stroke();
    } else if (category === 'culture') {
      ctx.beginPath();
      ctx.moveTo(center, 4.5);
      ctx.lineTo(18.6, 12.4);
      ctx.lineTo(26.5, center);
      ctx.lineTo(18.6, 18.6);
      ctx.lineTo(center, 26.5);
      ctx.lineTo(12.4, 18.6);
      ctx.lineTo(4.5, center);
      ctx.lineTo(12.4, 12.4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(center, center, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(8, center);
      ctx.lineTo(23, center);
      ctx.moveTo(center, 8);
      ctx.lineTo(center, 23);
      ctx.stroke();
    }

    return ctx.getImageData(0, 0, size, size);
  }

  function addLandmarks(map, i18n) {
    if (!config.featureFlags.landmarks) return;

    ['monument', 'institution', 'culture', 'transport'].forEach(category => {
      addImageOnce(map, `ql-landmark-${category}`, createLandmarkIcon(category), { pixelRatio: 2 });
    });

    const features = data.landmarks.map((item, index) => ({
      type: 'Feature',
      id: index,
      properties: {
        key: item.key,
        name: i18n.t(item.key),
        category: item.category,
        importance: item.importance,
        icon: `ql-landmark-${item.category}`,
        provenance: item.provenance,
        zoneId: item.zoneId || ''
      },
      geometry: { type: 'Point', coordinates: item.coordinates }
    }));

    addSourceOnce(map, 'ql-landmarks', {
      type: 'geojson',
      data: toFeatureCollection(features)
    });

    addLayerOnce(map, {
      id: 'ql-landmark-symbols-primary',
      type: 'symbol',
      source: 'ql-landmarks',
      filter: ['==', ['get', 'importance'], 1],
      minzoom: 8.45,
      layout: {
        'icon-image': ['get', 'icon'],
        'icon-size': ['interpolate', ['linear'], ['zoom'], 8.45, .50, 10.2, .66, 11.4, .80],
        'icon-allow-overlap': false,
        'icon-padding': 5
      },
      paint: { 'icon-opacity': .88 }
    });

    addLayerOnce(map, {
      id: 'ql-landmark-symbols-secondary',
      type: 'symbol',
      source: 'ql-landmarks',
      filter: ['==', ['get', 'importance'], 2],
      minzoom: 9.15,
      layout: {
        'icon-image': ['get', 'icon'],
        'icon-size': ['interpolate', ['linear'], ['zoom'], 9.15, .44, 10.5, .58, 11.4, .70],
        'icon-allow-overlap': false,
        'icon-padding': 5
      },
      paint: { 'icon-opacity': .75 }
    });

    const font = getStyleFont(map);

    addLayerOnce(map, {
      id: 'ql-landmark-names-primary',
      type: 'symbol',
      source: 'ql-landmarks',
      filter: ['==', ['get', 'importance'], 1],
      minzoom: 9.65,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': font,
        'text-size': ['interpolate', ['linear'], ['zoom'], 9.65, 8.2, 11.4, 10.5],
        'text-letter-spacing': .075,
        'text-offset': [0, 1.35],
        'text-anchor': 'top',
        'text-padding': 6,
        'text-allow-overlap': false,
        'text-optional': true
      },
      paint: {
        'text-color': '#d8cfc3',
        'text-opacity': .78,
        'text-halo-color': '#090b0f',
        'text-halo-width': 1.45,
        'text-halo-blur': .35
      }
    });

    addLayerOnce(map, {
      id: 'ql-landmark-names-secondary',
      type: 'symbol',
      source: 'ql-landmarks',
      filter: ['==', ['get', 'importance'], 2],
      minzoom: 10.35,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': font,
        'text-size': ['interpolate', ['linear'], ['zoom'], 10.35, 7.8, 11.4, 9.6],
        'text-letter-spacing': .065,
        'text-offset': [0, 1.25],
        'text-anchor': 'top',
        'text-padding': 5,
        'text-allow-overlap': false,
        'text-optional': true
      },
      paint: {
        'text-color': '#bfb5aa',
        'text-opacity': .64,
        'text-halo-color': '#090b0f',
        'text-halo-width': 1.35,
        'text-halo-blur': .3
      }
    });
  }

  function addCuratedLabels(map, i18n) {
    const font = getStyleFont(map);
    const features = data.labels.map((item, index) => ({
      type: 'Feature',
      id: index,
      properties: {
        name: i18n.t(item.key),
        key: item.key,
        kind: item.kind,
        provenance: item.provenance,
        zoneId: item.zoneId || ''
      },
      geometry: { type: 'Point', coordinates: item.coordinates }
    }));

    addSourceOnce(map, 'ql-curated-labels', {
      type: 'geojson',
      data: toFeatureCollection(features)
    });

    addLayerOnce(map, {
      id: 'ql-water-labels',
      type: 'symbol',
      source: 'ql-curated-labels',
      filter: ['==', ['get', 'kind'], 'water'],
      minzoom: 8.4,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': font,
        'text-size': ['interpolate', ['linear'], ['zoom'], 8, 9, 11, 11, 14, 13],
        'text-letter-spacing': .12,
        'text-allow-overlap': false
      },
      paint: {
        'text-color': '#7893a5',
        'text-opacity': .72,
        'text-halo-color': '#081f2e',
        'text-halo-width': 1.4,
        'text-halo-blur': .3
      }
    });

    addLayerOnce(map, {
      id: 'ql-coastal-district-labels',
      type: 'symbol',
      source: 'ql-curated-labels',
      filter: ['==', ['get', 'kind'], 'coastal-district'],
      minzoom: 9.6,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': font,
        'text-size': ['interpolate', ['linear'], ['zoom'], 9.6, 8.2, 11, 10.1, 14, 12.4],
        'text-letter-spacing': .12,
        'text-anchor': 'center',
        'text-offset': [0, -.12],
        'text-allow-overlap': false,
        'text-padding': 10
      },
      paint: {
        'text-color': '#bdb4ad',
        'text-opacity': .78,
        'text-halo-color': '#080a0e',
        'text-halo-width': 2.15,
        'text-halo-blur': .42
      }
    });

    addLayerOnce(map, {
      id: 'ql-district-labels',
      type: 'symbol',
      source: 'ql-curated-labels',
      filter: ['==', ['get', 'kind'], 'district'],
      minzoom: 9.6,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': font,
        'text-size': ['interpolate', ['linear'], ['zoom'], 9.6, 8.5, 11, 10.5, 14, 13],
        'text-letter-spacing': .11,
        'text-allow-overlap': false,
        'text-padding': 8
      },
      paint: {
        'text-color': '#b7aea8',
        'text-opacity': .76,
        'text-halo-color': '#0d0c10',
        'text-halo-width': 1.35,
        'text-halo-blur': .3
      }
    });

    addLayerOnce(map, {
      id: 'ql-landmark-area-labels',
      type: 'symbol',
      source: 'ql-curated-labels',
      filter: ['==', ['get', 'kind'], 'landmark-area'],
      minzoom: 8.8,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': font,
        'text-size': ['interpolate', ['linear'], ['zoom'], 8.8, 8.5, 11, 10.5, 14, 13],
        'text-letter-spacing': .08,
        'text-allow-overlap': false,
        'text-padding': 7
      },
      paint: {
        'text-color': '#d9d0c6',
        'text-opacity': .84,
        'text-halo-color': '#0d0c10',
        'text-halo-width': 1.5,
        'text-halo-blur': .35
      }
    });

    addLayerOnce(map, {
      id: 'ql-anchor-labels',
      type: 'symbol',
      source: 'ql-curated-labels',
      filter: ['==', ['get', 'kind'], 'anchor'],
      minzoom: 8.7,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': font,
        'text-size': ['interpolate', ['linear'], ['zoom'], 8.7, 8.3, 11.4, 11.2],
        'text-letter-spacing': .10,
        'text-allow-overlap': false,
        'text-padding': 9,
        'text-offset': [0, 1.05]
      },
      paint: {
        'text-color': '#ddd1c2',
        'text-opacity': .88,
        'text-halo-color': '#0a0b0f',
        'text-halo-width': 1.6,
        'text-halo-blur': .35
      }
    });

    if (config.featureFlags.crossings) {
      addLayerOnce(map, {
        id: 'ql-crossing-labels',
        type: 'symbol',
        source: 'ql-curated-labels',
        filter: ['==', ['get', 'kind'], 'crossing'],
        minzoom: 9.65,
        layout: {
          'text-field': ['get', 'name'],
          'text-font': font,
          'text-size': ['interpolate', ['linear'], ['zoom'], 9.65, 7.8, 11.4, 9.8],
          'text-letter-spacing': .07,
          'text-allow-overlap': false,
          'text-padding': 7
        },
        paint: {
          'text-color': '#c8b493',
          'text-opacity': .62,
          'text-halo-color': '#0a0b0f',
          'text-halo-width': 1.4,
          'text-halo-blur': .3
        }
      });
    }

    addLayerOnce(map, {
      id: 'ql-borough-labels',
      type: 'symbol',
      source: 'ql-curated-labels',
      filter: ['==', ['get', 'kind'], 'borough'],
      minzoom: 8.2,
      maxzoom: 11.4,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': font,
        'text-size': ['interpolate', ['linear'], ['zoom'], 8.2, 12, 10.5, 18, 12.4, 22],
        'text-letter-spacing': .20,
        'text-allow-overlap': false,
        'text-padding': 14
      },
      paint: {
        'text-color': '#f0e8de',
        'text-opacity': .86,
        'text-halo-color': '#0d0d11',
        'text-halo-width': 1.8,
        'text-halo-blur': .45
      }
    });
  }

  root.mapLayers = Object.freeze({
    addPermanentAnchors,
    addCanonReferences,
    addRegionalContext,
    addLandmarks,
    addCuratedLabels
  });
})();
