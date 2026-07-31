(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const CACHE_KEY = 'quiet-ledger-atlas-cache-v59';
  let initPromise = null;

  class AtlasInitializationError extends Error {
    constructor(message, code = 'ATLAS_INIT_FAILED') {
      super(message);
      this.name = 'AtlasInitializationError';
      this.code = code;
    }
  }

  function cacheWasWarm() {
    try { return sessionStorage.getItem(CACHE_KEY) === 'ready'; }
    catch { return false; }
  }

  function markCacheWarm() {
    try { sessionStorage.setItem(CACHE_KEY, 'ready'); }
    catch { /* storage may be unavailable in private/local-file contexts */ }
  }

  function loaderNodes() {
    return {
      root: document.getElementById('loading'),
      status: document.getElementById('atlasLoadingStatus'),
      bar: document.getElementById('atlasLoadingBar'),
      percent: document.getElementById('atlasLoadingPercent'),
      cache: document.getElementById('atlasCacheState')
    };
  }

  function setLoaderStage(percent, status, cacheLabel) {
    const nodes = loaderNodes();
    const safePercent = Math.max(0, Math.min(100, Math.round(percent)));
    nodes.root?.style.setProperty('--atlas-load-progress', `${safePercent}%`);
    if (nodes.status) nodes.status.textContent = status;
    if (nodes.percent) nodes.percent.textContent = `${String(safePercent).padStart(2, '0')}%`;
    if (nodes.cache && cacheLabel) nodes.cache.textContent = cacheLabel;
  }

  function showLoader() {
    const nodes = loaderNodes();
    if (nodes.root) {
      nodes.root.hidden = false;
      nodes.root.classList.remove('is-complete');
    }
    setLoaderStage(8, cacheWasWarm() ? 'VALIDATING CACHED MUNICIPAL INDEX' : 'INDEXING MUNICIPAL MAP CACHE', cacheWasWarm() ? 'CACHE WARM' : 'CACHE COLD');
    document.body.classList.add('atlas-is-loading');
  }

  function completeLoader(mapRoot) {
    const nodes = loaderNodes();
    setLoaderStage(100, 'ATLAS READY', 'CACHE WARM');
    markCacheWarm();
    window.setTimeout(() => {
      mapRoot.classList.add('is-ready');
      nodes.root?.classList.add('is-complete');
      document.body.classList.remove('atlas-is-loading');
      window.setTimeout(() => { if (nodes.root) nodes.root.hidden = true; }, 520);
    }, 180);
  }

  function createMap() {
    if (initPromise) return initPromise;

    initPromise = new Promise((resolve, reject) => {
      const i18n = window.QL_I18N || { t: key => key };
      if (!window.maplibregl || !root.config || !root.mapStyle || !root.mapLayers || !root.compass) {
        reject(new Error('Quiet Ledger map dependencies are missing.'));
        return;
      }

      const mapRoot = document.getElementById('map');
      const errorNode = document.getElementById('error');
      const loadingStartedAt = performance.now();
      if (!mapRoot) {
        reject(new Error('Atlas map container is missing.'));
        return;
      }

      mapRoot.classList.remove('is-ready');
      if (errorNode) errorNode.hidden = true;
      showLoader();

      const rect = mapRoot.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) {
        reject(new Error(`Atlas map viewport is not measurable (${Math.round(rect.width)}×${Math.round(rect.height)}).`));
        return;
      }

      const { config, utils, mapStyle, mapLayers, compass } = root;
      document.documentElement.classList.toggle('map-sharpen-off', !config.featureFlags.sharpen);
      mapRoot.setAttribute('aria-label', i18n.t('mapAria'));
      setLoaderStage(16, 'OPENING VECTOR STYLE INDEX');

      const map = new maplibregl.Map({
        container: 'map',
        style: config.baseStyleUrl,
        bounds: config.playableBounds,
        fitBoundsOptions: { padding: 10, duration: 0 },
        minZoom: 0,
        maxZoom: config.maxZoom,
        maxBounds: config.panBounds,
        renderWorldCopies: false,
        bearing: 0,
        pitch: 0,
        attributionControl: false,
        hash: false,
        antialias: true,
        cooperativeGestures: false,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false
      });

      map.addControl(new maplibregl.ScaleControl({ maxWidth: 110, unit: 'metric' }), 'bottom-left');
      map.touchZoomRotate.disableRotation();
      map.keyboard.disableRotation();
      const destroyCompass = compass.setup(map, mapRoot);

      const clearPointerState = () => document.body.classList.remove('map-pointer-down', 'map-is-dragging');
      mapRoot.addEventListener('pointerdown', event => {
        if (event.pointerType !== 'touch') document.body.classList.add('map-pointer-down');
      });
      window.addEventListener('pointerup', clearPointerState);
      window.addEventListener('pointercancel', clearPointerState);
      window.addEventListener('blur', clearPointerState);
      map.on('dragstart', () => {
        document.body.classList.remove('map-pointer-down');
        document.body.classList.add('map-is-dragging');
      });
      map.on('dragend', () => document.body.classList.remove('map-is-dragging'));

      function setWholeCityMinimumZoom() {
        map.setMinZoom(0);
        const camera = map.cameraForBounds(config.playableBounds, {
          padding: { top: 8, right: 8, bottom: 8, left: 8 },
          bearing: 0,
          pitch: 0
        });
        if (!camera || !Number.isFinite(camera.zoom)) return;
        map.setMinZoom(camera.zoom);
        if (map.getZoom() < camera.zoom) map.jumpTo({ zoom: camera.zoom });
      }

      const handleResize = utils.debounce(() => {
        map.resize();
        setWholeCityMinimumZoom();
      }, 120);
      window.addEventListener('resize', handleResize, { passive: true });

      const feature = (name, fn) => {
        try { fn(); }
        catch (error) { utils.warnOnce(`feature:${name}`, `${name} could not be initialized.`, error); }
      };

      let customized = false;
      let renderedAfterCustomization = false;
      let revealed = false;
      let initializationSettled = false;
      let watchdog = 0;
      let styleLoadWatchdog = 0;

      let cleanedUp = false;
      const cleanupMap = () => {
        if (cleanedUp) return;
        cleanedUp = true;
        window.clearTimeout(styleLoadWatchdog);
        window.clearTimeout(watchdog);
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('pointerup', clearPointerState);
        window.removeEventListener('pointercancel', clearPointerState);
        window.removeEventListener('blur', clearPointerState);
        try { destroyCompass?.(); } catch { /* cleanup is best-effort */ }
        try { map.remove?.(); } catch { /* cleanup is best-effort */ }
        if (root.runtime?.map === map) root.runtime = null;
      };

      const failInitialization = error => {
        if (initializationSettled) return;
        initializationSettled = true;
        const nodes = loaderNodes();
        if (nodes.root) nodes.root.hidden = true;
        if (errorNode) errorNode.hidden = false;
        document.body.classList.remove('atlas-is-loading');
        cleanupMap();
        reject(error);
      };

      styleLoadWatchdog = window.setTimeout(() => {
        if (customized || initializationSettled) return;
        const error = new AtlasInitializationError(
          'Atlas base style did not finish loading before the cache timeout.',
          'STYLE_LOAD_TIMEOUT'
        );
        console.error('[Quiet Ledger]', error.message);
        failInitialization(error);
      }, 15000);

      const revealStyledAtlas = reason => {
        if (revealed || !customized || !renderedAfterCustomization) return false;
        revealed = true;
        window.clearTimeout(watchdog);
        const minimumRitualTime = cacheWasWarm() ? 620 : 980;
        const delay = Math.max(0, minimumRitualTime - (performance.now() - loadingStartedAt));
        setLoaderStage(96, reason === 'idle' ? 'COMMITTING STABLE RENDER' : 'OPENING VERIFIED STYLE CACHE');
        window.setTimeout(() => completeLoader(mapRoot), delay);
        return true;
      };

      map.on('styledata', () => {
        if (!customized) setLoaderStage(30, 'VERIFYING BASE STYLE CACHE');
      });

      map.on('load', () => {
        if (initializationSettled) return;
        window.clearTimeout(styleLoadWatchdog);
        setLoaderStage(46, 'APPLYING QUIET LEDGER CARTOGRAPHY');
        feature('base map styling', () => mapStyle.styleBaseMap(map));
        feature('bathymetry', () => mapStyle.addBathymetry(map));
        feature('coastal bloom', () => mapStyle.addCoastlineGradient(map));
        feature('permanent anchors', () => mapLayers.addPermanentAnchors(map));
        feature('vault physical references', () => mapLayers.addCanonReferences(map, i18n));
        feature('regional context', () => mapLayers.addRegionalContext(map, i18n));
        feature('landmarks', () => mapLayers.addLandmarks(map, i18n));
        feature('curated labels', () => mapLayers.addCuratedLabels(map, i18n));
        customized = true;
        setLoaderStage(68, 'INDEXING PRESSURE LINES AND TWENTY ZONES');

        map.fitBounds(config.playableBounds, {
          padding: { top: 8, right: 8, bottom: 8, left: 8 },
          duration: 0,
          linear: true
        });
        setWholeCityMinimumZoom();
        map.setMaxBounds(config.panBounds);
        map.getCanvas().setAttribute('aria-label', i18n.t('mapAria'));
        map.getCanvas().setAttribute('role', 'region');
        if (errorNode) errorNode.hidden = true;
        root.runtime = Object.freeze({ map, destroyCompass, destroy: cleanupMap });
        window.dispatchEvent(new CustomEvent('quietledger:mapready', { detail: { map } }));

        map.once('render', () => {
          renderedAfterCustomization = true;
          setLoaderStage(84, 'COMPOSITING CUSTOM MAP LAYERS');
        });
        map.triggerRepaint();
        map.once('idle', () => revealStyledAtlas('idle'));

        // A styled-render fallback is allowed only after our custom treatment has
        // actually rendered. It can never expose the untouched MapLibre style.
        watchdog = window.setTimeout(() => {
          if (renderedAfterCustomization) revealStyledAtlas('styled-cache');
          else {
            setLoaderStage(84, 'WAITING FOR FIRST VERIFIED MAP FRAME');
            watchdog = window.setTimeout(() => {
              if (!renderedAfterCustomization && !revealed) {
                const nodes = loaderNodes();
                if (nodes.root) nodes.root.hidden = true;
                if (errorNode) errorNode.hidden = false;
                document.body.classList.remove('atlas-is-loading');
                resetMap();
                window.dispatchEvent(new CustomEvent('quietledger:maprenderfailure', {
                  detail: { code: 'VERIFIED_RENDER_TIMEOUT' }
                }));
              }
            }, 7000);
          }
        }, 5600);
        initializationSettled = true;
        resolve(map);
      });

      map.on('error', event => {
        const error = event?.error || event;
        // Tile/source errors can occur transiently while the style is still
        // assembling. The explicit 15-second style watchdog decides whether
        // initialization is fatal, preventing a harmless cache miss from
        // collapsing the loading ritual.
        utils.warnOnce(`runtime:${error?.message || 'map-error'}`, 'A map resource reported an error while the Atlas was loading.', error);
      });
    });

    initPromise.catch(() => { initPromise = null; });
    return initPromise;
  }

  function resetMap() {
    const runtime = root.runtime;
    try {
      if (runtime?.destroy) runtime.destroy();
      else {
        runtime?.destroyCompass?.();
        runtime?.map?.remove?.();
      }
    } catch { /* cleanup is best-effort */ }
    root.runtime = null;
    initPromise = null;
    document.getElementById('map')?.classList.remove('is-ready');
    document.body.classList.remove('atlas-is-loading');
  }

  root.mapRuntime = Object.freeze({
    init: createMap,
    retry: () => { resetMap(); return createMap(); },
    reset: resetMap,
    get: () => root.runtime?.map || null,
    setLoaderStage,
    AtlasInitializationError
  });
})();