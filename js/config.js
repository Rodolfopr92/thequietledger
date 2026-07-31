(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const params = new URLSearchParams(window.location.search);

  const readFlag = (name, defaultValue = true) => {
    const raw = params.get(name);
    if (raw == null) return defaultValue;
    return !['0', 'false', 'off', 'no'].includes(raw.toLowerCase());
  };

  const diagnosticsEnabled = readFlag('debug', false);
  const warned = new Set();

  root.config = Object.freeze({
    version: root.buildInfo?.version || '0.91',
    baseStyleUrl: 'https://tiles.openfreemap.org/styles/liberty',
    playableBounds: [
      [-74.285, 40.465],
      [-73.690, 40.925]
    ],
    panBounds: [
      [-74.315, 40.440],
      [-73.660, 40.950]
    ],
    maxZoom: 11.4,
    featureFlags: Object.freeze({
      sharpen: readFlag('sharpen', true),
      bathymetry: readFlag('bathymetry', true),
      landmarks: readFlag('landmarks', true),
      canonReferences: readFlag('canonrefs', true),
      regionalContext: readFlag('context', true),
      crossings: readFlag('crossings', true)
    }),
    noaaBathymetry: Object.freeze({
      sourceId: 'ql-noaa-bathymetric-contours',
      layerId: 'ql-noaa-bathymetric-contours',
      tileUrl: 'https://coast.noaa.gov/arcgis/rest/services/OceanReports/BathymetricContours/MapServer/export?dpi=96&transparent=true&format=png32&layers=show%3A0&bbox={bbox-epsg-3857}&bboxSR=3857&imageSR=3857&size=256%2C256&f=image',
      attribution: 'Bathymetric contours: NOAA Office for Coastal Management',
      minZoom: 8,
      maxZoom: 12
    })
  });

  const low = value => String(value || '').toLowerCase();
  const has = (value, ...terms) => terms.some(term => value.includes(term));
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const lerp = (from, to, amount) => from + (to - from) * amount;
  const width = (...stops) => ['interpolate', ['linear'], ['zoom'], ...stops.flat()];
  const opacity = (...stops) => ['interpolate', ['linear'], ['zoom'], ...stops.flat()];

  const debounce = (fn, delay = 120) => {
    let timer = 0;
    return (...args) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => fn(...args), delay);
    };
  };

  const warnOnce = (key, message, error) => {
    if (warned.has(key)) return;
    warned.add(key);
    if (diagnosticsEnabled) console.warn(`[Quiet Ledger] ${message}`, error || '');
  };

  const safePaint = (map, layerId, property, value) => {
    if (!map.getLayer(layerId)) return false;
    try {
      map.setPaintProperty(layerId, property, value);
      return true;
    } catch (error) {
      warnOnce(`paint:${layerId}:${property}`, `Could not set ${property} on ${layerId}.`, error);
      return false;
    }
  };

  const safeLayout = (map, layerId, property, value) => {
    if (!map.getLayer(layerId)) return false;
    try {
      map.setLayoutProperty(layerId, property, value);
      return true;
    } catch (error) {
      warnOnce(`layout:${layerId}:${property}`, `Could not set ${property} on ${layerId}.`, error);
      return false;
    }
  };

  const addSourceOnce = (map, id, source) => {
    if (map.getSource(id)) return false;
    map.addSource(id, source);
    return true;
  };

  const addLayerOnce = (map, layer, beforeId) => {
    if (map.getLayer(layer.id)) return false;
    if (beforeId && map.getLayer(beforeId)) map.addLayer(layer, beforeId);
    else map.addLayer(layer);
    return true;
  };

  const addImageOnce = (map, id, image, options) => {
    if (map.hasImage(id)) return false;
    map.addImage(id, image, options);
    return true;
  };

  const getStyleFont = map => {
    const layers = map.getStyle()?.layers || [];
    for (const layer of layers) {
      const value = layer?.layout?.['text-font'];
      if (Array.isArray(value) && value.length) return value;
    }
    return ['Open Sans Regular', 'Arial Unicode MS Regular'];
  };

  const firstLayerId = (map, predicate) => {
    const layer = (map.getStyle()?.layers || []).find(predicate);
    return layer?.id;
  };

  root.utils = Object.freeze({
    low,
    has,
    clamp,
    lerp,
    width,
    opacity,
    debounce,
    warnOnce,
    safePaint,
    safeLayout,
    addSourceOnce,
    addLayerOnce,
    addImageOnce,
    getStyleFont,
    firstLayerId
  });
})();