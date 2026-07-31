(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const { config, utils } = root;
  const {
    low,
    has,
    width,
    opacity,
    safePaint,
    safeLayout,
    addSourceOnce,
    addLayerOnce,
    firstLayerId,
    warnOnce
  } = utils;

  const ROAD_WIDTHS = Object.freeze({
    motorway: width([8, .18], [10, .38], [12, .76], [14, 1.55], [16, 3.55]),
    primary: width([8, .14], [10, .30], [12, .62], [14, 1.25], [16, 2.90]),
    secondary: width([8, .06], [10, .16], [12, .38], [14, .82], [16, 2.00]),
    local: width([8, .02], [10, .05], [11.5, .12], [13, .28], [14, .52], [16, 1.28]),
    rail: width([8, .08], [10, .18], [12, .36], [14, .74], [16, 1.45]),
    waterway: width([8, .10], [10, .22], [12, .44], [14, .90], [16, 1.80]),
    boundary: width([8, .13], [10, .23], [12, .40], [14, .64], [16, .95])
  });

  function styleRoad(map, layer, name) {
    const isCasing = has(name, 'casing', 'outline');
    const isBridge = has(name, 'bridge');
    const isTunnel = has(name, 'tunnel');

    safePaint(map, layer.id, 'line-gap-width', 0);
    safePaint(map, layer.id, 'line-blur', isCasing ? .10 : .025);
    safeLayout(map, layer.id, 'line-cap', 'round');
    safeLayout(map, layer.id, 'line-join', 'round');

    if (has(name, 'motorway', 'trunk')) {
      safePaint(map, layer.id, 'line-color', isCasing ? '#160f14' : '#801f2c');
      safePaint(map, layer.id, 'line-opacity', isTunnel ? .30 : (isCasing ? .66 : .84));
      safePaint(map, layer.id, 'line-width', isCasing
        ? width([8, .27], [10, .52], [12, 1.00], [14, 2.02], [16, 4.10])
        : ROAD_WIDTHS.motorway);
    } else if (has(name, 'primary')) {
      safePaint(map, layer.id, 'line-color', isCasing ? '#151015' : '#6b202b');
      safePaint(map, layer.id, 'line-opacity', isTunnel ? .28 : (isCasing ? .60 : .80));
      safePaint(map, layer.id, 'line-width', isCasing
        ? width([8, .22], [10, .43], [12, .82], [14, 1.65], [16, 3.35])
        : ROAD_WIDTHS.primary);
    } else if (has(name, 'secondary', 'tertiary')) {
      safePaint(map, layer.id, 'line-color', isCasing ? '#161317' : '#4d2830');
      safePaint(map, layer.id, 'line-opacity', isTunnel ? .22 : (isCasing ? .44 : .68));
      safePaint(map, layer.id, 'line-width', isCasing
        ? width([8, .10], [10, .23], [12, .50], [14, 1.04], [16, 2.40])
        : ROAD_WIDTHS.secondary);
    } else {
      safePaint(map, layer.id, 'line-color', isCasing ? '#151417' : '#3a2c31');
      safePaint(map, layer.id, 'line-opacity', isTunnel
        ? opacity([8, .02], [11, .05], [13, .12], [16, .24])
        : (isCasing
          ? opacity([8, .02], [10, .06], [12, .16], [14, .28], [16, .40])
          : opacity([8, .02], [10, .08], [11.5, .18], [13, .35], [14, .48], [16, .60])));
      safePaint(map, layer.id, 'line-width', isCasing
        ? width([8, .03], [10, .08], [12, .20], [14, .64], [16, 1.55])
        : ROAD_WIDTHS.local);
    }

    if (config.featureFlags.crossings && isBridge) {
      // Bridges retain the road's oxblood core but acquire a pale structural
      // casing, making crossings legible without turning them into Zone nodes.
      safePaint(map, layer.id, 'line-color', isCasing ? '#bca585' : '#8a2d3b');
      safePaint(map, layer.id, 'line-opacity', isCasing ? .58 : .88);
      safePaint(map, layer.id, 'line-blur', isCasing ? .12 : .02);
    }

    if (config.featureFlags.crossings && isTunnel) {
      // Tunnels remain subordinate and interrupted, suggesting buried routes.
      safePaint(map, layer.id, 'line-color', isCasing ? '#2b252b' : '#5d3540');
      safePaint(map, layer.id, 'line-opacity', isCasing ? .20 : .34);
      safePaint(map, layer.id, 'line-dasharray', isCasing ? [1.4, 2.2] : [1.2, 1.8]);
    }
  }

  function hideProviderLabels(map, layer, name) {
    if (layer.type !== 'symbol') return;
    safePaint(map, layer.id, 'icon-opacity', 0);
    safeLayout(map, layer.id, 'icon-size', 0);
    safeLayout(map, layer.id, 'visibility', 'none');
  }

  function styleBaseMap(map) {
    const style = map.getStyle();
    if (!style || !Array.isArray(style.layers)) return;

    style.layers.forEach(layer => {
      const id = low(layer.id);
      const sourceLayer = low(layer['source-layer']);
      const name = `${id} ${sourceLayer}`;

      if (layer.type === 'background') {
        safePaint(map, layer.id, 'background-color', '#090d12');
        return;
      }

      if (layer.type === 'raster') {
        safePaint(map, layer.id, 'raster-opacity', 0);
        return;
      }
      if (layer.type === 'heatmap') {
        safePaint(map, layer.id, 'heatmap-opacity', 0);
        return;
      }
      if (layer.type === 'hillshade') {
        safeLayout(map, layer.id, 'visibility', 'none');
        return;
      }

      if (layer.type === 'fill') {
        if (has(name, 'water', 'ocean', 'river', 'lake')) {
          safePaint(map, layer.id, 'fill-color', '#081f2e');
          safePaint(map, layer.id, 'fill-outline-color', 'rgba(0,0,0,0)');
          safePaint(map, layer.id, 'fill-opacity', 1);
        } else if (has(name,
          'wetland', 'marsh', 'saltmarsh', 'salt_marsh', 'swamp', 'reed',
          'bog', 'mangrove', 'wet_meadow', 'tidal', 'tidalflat',
          'tidal_flat', 'mudflat', 'mud_flat', 'mud', 'shoal', 'sand',
          'beach', 'foreshore', 'intertidal', 'building'
        )) {
          safePaint(map, layer.id, 'fill-opacity', 0);
          safePaint(map, layer.id, 'fill-outline-color', 'rgba(0,0,0,0)');
        } else {
          safePaint(map, layer.id, 'fill-color', '#15161c');
          safePaint(map, layer.id, 'fill-outline-color', 'rgba(0,0,0,0)');
          safePaint(map, layer.id, 'fill-opacity', 1);
        }
        return;
      }

      if (layer.type === 'line') {
        if (has(name, 'coastline', 'shoreline', 'water-boundary', 'water_boundary')) {
          safePaint(map, layer.id, 'line-color', '#587d8a');
          safePaint(map, layer.id, 'line-opacity', opacity([8, .38], [9.5, .52], [11.4, .68]));
          safePaint(map, layer.id, 'line-width', width([8, .22], [9.5, .36], [11.4, .58]));
          safePaint(map, layer.id, 'line-blur', .05);
        } else if (has(name, 'waterway', 'river', 'stream', 'canal')) {
          safePaint(map, layer.id, 'line-color', '#628694');
          safePaint(map, layer.id, 'line-opacity', .58);
          safePaint(map, layer.id, 'line-width', ROAD_WIDTHS.waterway);
        } else if (has(name, 'rail', 'transit', 'subway')) {
          safePaint(map, layer.id, 'line-color', '#554650');
          safePaint(map, layer.id, 'line-opacity', opacity([8, .10], [10, .18], [12, .34], [14, .48], [16, .55]));
          safePaint(map, layer.id, 'line-width', ROAD_WIDTHS.rail);
          safePaint(map, layer.id, 'line-dasharray', [2, 2]);
        } else if (has(name, 'road', 'street', 'highway', 'transportation', 'motorway', 'trunk', 'primary', 'secondary', 'tertiary')) {
          styleRoad(map, layer, name);
        } else if (has(name, 'boundary', 'admin')) {
          safePaint(map, layer.id, 'line-color', '#79545e');
          safePaint(map, layer.id, 'line-opacity', .38);
          safePaint(map, layer.id, 'line-width', ROAD_WIDTHS.boundary);
          safePaint(map, layer.id, 'line-dasharray', [3, 2]);
        } else {
          safePaint(map, layer.id, 'line-opacity', 0);
        }
        return;
      }

      if (layer.type === 'symbol') {
        hideProviderLabels(map, layer, name);
        return;
      }

      if (layer.type === 'circle') safePaint(map, layer.id, 'circle-opacity', 0);
      if (layer.type === 'fill-extrusion') safePaint(map, layer.id, 'fill-extrusion-opacity', 0);
    });
  }

  function getWaterGeometryLayer(map) {
    const layers = map.getStyle()?.layers || [];
    const candidates = layers.filter(layer => {
      if (layer.type !== 'fill' || !layer.source || !layer['source-layer']) return false;
      const id = low(layer.id);
      const sourceLayer = low(layer['source-layer']);
      return sourceLayer === 'water' || id === 'water' || id.includes('water-fill');
    });

    const score = layer => {
      const id = low(layer.id);
      let value = 0;
      if (id === 'water') value += 120;
      if (id.includes('water-fill')) value += 80;
      if (!layer.filter) value += 50;
      if (layer.minzoom == null || layer.minzoom <= 1) value += 15;
      if (layer.maxzoom == null || layer.maxzoom >= 12) value += 10;
      if (has(id, 'intermittent', 'pattern', 'shadow')) value -= 80;
      return value;
    };

    return [...candidates].sort((a, b) => score(b) - score(a))[0] || null;
  }

  function addBathymetry(map) {
    if (!config.featureFlags.bathymetry) return;

    const source = config.noaaBathymetry;
    addSourceOnce(map, source.sourceId, {
      type: 'raster',
      tiles: [source.tileUrl],
      tileSize: 256,
      minzoom: source.minZoom,
      maxzoom: source.maxZoom,
      attribution: source.attribution
    });

    const beforeId = firstLayerId(map, layer =>
      layer.type === 'line' && low(layer['source-layer']) === 'transportation'
    );

    addLayerOnce(map, {
      id: source.layerId,
      type: 'raster',
      source: source.sourceId,
      minzoom: source.minZoom,
      maxzoom: source.maxZoom,
      paint: {
        'raster-opacity': opacity([8, .018], [9.2, .042], [10.4, .066], [11.4, .078]),
        'raster-hue-rotate': 8,
        'raster-brightness-min': 0,
        'raster-brightness-max': .62,
        'raster-saturation': -.34,
        'raster-contrast': .24,
        'raster-resampling': 'linear',
        'raster-fade-duration': 0
      }
    }, beforeId);
  }

  function addCoastlineGradient(map) {
    const waterLayer = getWaterGeometryLayer(map);
    if (!waterLayer) {
      warnOnce('coastline:no-water', 'No polygon water layer was found; coastal bloom skipped.');
      return;
    }

    const beforeId = firstLayerId(map, layer =>
      layer.type === 'line' && low(layer['source-layer']) === 'transportation'
    );

    const bands = [
      {
        suffix: 'aura',
        color: '#087b98',
        opacity: opacity([8, .006], [9.5, .009], [11.4, .013]),
        lineWidth: width([8, 8.2], [9.5, 11.2], [11.4, 15.5]),
        blur: 3.2
      },
      {
        suffix: 'middle',
        color: '#16a8ba',
        opacity: opacity([8, .013], [9.5, .019], [11.4, .027]),
        lineWidth: width([8, 3.5], [9.5, 4.9], [11.4, 6.8]),
        blur: 1.15
      },
      {
        suffix: 'edge',
        color: '#63cbd0',
        opacity: opacity([8, .029], [9.5, .041], [11.4, .056]),
        lineWidth: width([8, .92], [9.5, 1.28], [11.4, 1.72]),
        blur: .18
      },
      {
        suffix: 'lip',
        color: '#b7e2df',
        opacity: opacity([8, .062], [9.5, .078], [11.4, .094]),
        lineWidth: width([8, .22], [9.5, .31], [11.4, .42]),
        blur: 0
      }
    ];

    const shared = {
      type: 'line',
      source: waterLayer.source,
      'source-layer': waterLayer['source-layer'],
      minzoom: waterLayer.minzoom,
      maxzoom: waterLayer.maxzoom,
      filter: waterLayer.filter,
      layout: {
        visibility: 'visible',
        'line-cap': 'round',
        'line-join': 'round',
        'line-miter-limit': 1,
        'line-round-limit': 1.05
      }
    };

    bands.forEach(band => {
      addLayerOnce(map, {
        ...shared,
        id: `ql-water-coast-${band.suffix}`,
        paint: {
          'line-color': band.color,
          'line-opacity': band.opacity,
          'line-width': band.lineWidth,
          'line-blur': band.blur
        }
      }, beforeId);
    });
  }

  root.mapStyle = Object.freeze({
    styleBaseMap,
    addBathymetry,
    addCoastlineGradient
  });
})();
