(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const defaults = window.QuietLedgerAtlasSelectedPinConfig;
  if (!defaults) throw new Error('Atlas selected-pin configuration is missing.');

  let mapRef = null;
  let marker = null;
  let element = null;
  let selectedCoordinates = null;
  let renderMode = 'unmounted';
  let listenersBound = false;
  let visibilityBound = false;
  let settings = clone(defaults);
  let lastZoomScale = null;
  let zoomFrame = 0;
  let visualOffset = { x: 0, y: 0, reason: 'none' };
  const assetHealth = new Map();

  const clamp = (value, minimum, maximum) =>
    Math.min(maximum, Math.max(minimum, Number(value) || 0));

  function clone(value) {
    if (Array.isArray(value)) return value.map(clone);
    if (value && typeof value === 'object') {
      return Object.fromEntries(
        Object.entries(value).map(([key, nested]) => [key, clone(nested)])
      );
    }
    return value;
  }

  function mergeSettings(base, patch) {
    const next = clone(base);
    for (const [key, value] of Object.entries(patch || {})) {
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        next[key] = mergeSettings(next[key] || {}, value);
      } else {
        next[key] = value;
      }
    }
    return next;
  }

  function activeTheme() {
    const theme = settings.themes?.[settings.theme];
    if (!theme?.assets) {
      throw new Error(`Atlas selected-pin theme is unavailable: ${settings.theme}`);
    }
    return theme;
  }

  function activeAssets() {
    return activeTheme().assets;
  }

  function resolveAsset(path) {
    return new URL(path, document.baseURI).href;
  }

  function syncAssetHealth() {
    if (!element) return;
    const values = [...assetHealth.values()];
    const failures = values.filter(value => value === 'error').length;
    const loaded = values.filter(value => value === 'loaded').length;
    element.dataset.assetHealth =
      failures ? 'error' : loaded === 6 ? 'ready' : 'loading';

    if (failures) {
      window.dispatchEvent(
        new CustomEvent('quietledger:atlas-selected-pin-error', {
          detail: { failures, status: getStatus() }
        })
      );
    }
  }

  function picture(layer, className, options = {}) {
    const { mirror = false } = options;
    const assets = activeAssets()[layer];
    const pictureElement = document.createElement('picture');
    pictureElement.className = className;
    if (mirror) pictureElement.dataset.pinLayerMirror = layer;
    else pictureElement.dataset.pinLayer = layer;
    pictureElement.setAttribute('aria-hidden', 'true');

    const source = document.createElement('source');
    source.type = 'image/webp';
    source.srcset =
      `${resolveAsset(assets.webp1x)} 1x, ${resolveAsset(assets.webp2x)} 2x`;

    const image = document.createElement('img');
    image.alt = '';
    image.decoding = 'async';
    image.draggable = false;
    image.src = resolveAsset(assets.png1x);
    image.srcset =
      `${resolveAsset(assets.png1x)} 1x, ${resolveAsset(assets.png2x)} 2x`;

    if (!mirror) {
      assetHealth.set(layer, 'loading');
      image.addEventListener(
        'load',
        () => {
          assetHealth.set(layer, 'loaded');
          syncAssetHealth();
        },
        { passive: true }
      );
      image.addEventListener(
        'error',
        () => {
          assetHealth.set(layer, 'error');
          syncAssetHealth();
        },
        { passive: true }
      );
    }

    pictureElement.append(source, image);
    return pictureElement;
  }

  function applyAssets() {
    if (!element) return;
    const assetsByLayer = activeAssets();

    element.querySelectorAll('[data-pin-layer], [data-pin-layer-mirror]').forEach(pictureElement => {
      const layer = pictureElement.dataset.pinLayer || pictureElement.dataset.pinLayerMirror;
      const assets = assetsByLayer[layer];
      const source = pictureElement.querySelector('source');
      const image = pictureElement.querySelector('img');
      if (!assets || !source || !image) return;

      if (pictureElement.dataset.pinLayer) assetHealth.set(layer, 'loading');
      source.srcset =
        `${resolveAsset(assets.webp1x)} 1x, ${resolveAsset(assets.webp2x)} 2x`;
      image.src = resolveAsset(assets.png1x);
      image.srcset =
        `${resolveAsset(assets.png1x)} 1x, ${resolveAsset(assets.png2x)} 2x`;
    });

    syncAssetHealth();
  }

  function computeZoomScale(rawZoom) {
    const { minimum, maximum, minimumScale, maximumScale, easingPower } =
      settings.zoom;

    const zoom = clamp(rawZoom, minimum, maximum);
    const progress =
      (zoom - minimum) / Math.max(maximum - minimum, 0.001);
    const eased = Math.pow(clamp(progress, 0, 1), easingPower || 1);
    const scale =
      minimumScale + (maximumScale - minimumScale) * eased;

    return { zoom, progress, eased, scale };
  }

  function applyZoomScale(force = false) {
    zoomFrame = 0;
    if (!element || !mapRef) return;

    const result = computeZoomScale(
      mapRef.getZoom?.() ?? settings.zoom.minimum
    );
    const threshold = settings.zoom.updateThreshold || 0.0025;

    if (
      !force &&
      lastZoomScale !== null &&
      Math.abs(result.scale - lastZoomScale) < threshold
    ) {
      return;
    }

    lastZoomScale = result.scale;
    element.style.setProperty(
      '--atlas-pin-scale',
      result.scale.toFixed(4)
    );
    element.dataset.zoom = result.zoom.toFixed(3);
    element.dataset.zoomScale = result.scale.toFixed(4);
  }

  function scheduleZoomScale(force = false) {
    if (zoomFrame) cancelAnimationFrame(zoomFrame);
    zoomFrame = requestAnimationFrame(() => applyZoomScale(force));
  }

  function syncManualPosition() {
    if (
      renderMode !== 'manual-overlay' ||
      !element ||
      !mapRef ||
      !selectedCoordinates
    ) {
      return;
    }

    const point = mapRef.project?.(selectedCoordinates);
    if (
      !point ||
      !Number.isFinite(point.x) ||
      !Number.isFinite(point.y)
    ) {
      return;
    }

    element.style.left = `${point.x}px`;
    element.style.top = `${point.y}px`;
  }

  function syncResize() {
    scheduleZoomScale(true);
    syncManualPosition();
  }

  function syncAnimationState() {
    if (!element) return;
    const paused =
      document.hidden ||
      element.hidden ||
      !element.classList.contains('is-visible');
    element.classList.toggle('is-paused', paused);
  }

  function sync() {
    scheduleZoomScale(true);
    syncManualPosition();
    syncAnimationState();
  }

  function bindMapListeners() {
    if (!mapRef || listenersBound) return;

    mapRef.on?.('zoom', scheduleZoomScale);
    mapRef.on?.('resize', syncResize);

    if (renderMode === 'manual-overlay') {
      mapRef.on?.('move', syncManualPosition);
    }

    listenersBound = true;
  }

  function unbindMapListeners() {
    if (!mapRef || !listenersBound) return;

    mapRef.off?.('zoom', scheduleZoomScale);
    mapRef.off?.('resize', syncResize);
    mapRef.off?.('move', syncManualPosition);

    listenersBound = false;

    if (zoomFrame) {
      cancelAnimationFrame(zoomFrame);
      zoomFrame = 0;
    }
  }

  function bindVisibility() {
    if (visibilityBound) return;
    document.addEventListener(
      'visibilitychange',
      syncAnimationState,
      { passive: true }
    );
    visibilityBound = true;
  }

  function applySettings() {
    if (!element) return;
    const stage = element.querySelector('.atlas-selected-pin__stage');
    if (!stage) return;

    const { geometry, animation, effects } = settings;
    const theme = activeTheme();
    const visual = mergeSettings(settings.visual || {}, theme.visual || {});
    const lighting = mergeSettings(settings.lighting || {}, theme.lighting || {});

    element.style.setProperty(
      '--atlas-pin-stage-size',
      `${geometry.stageSize}px`
    );
    stage.style.setProperty(
      '--atlas-pin-stage-size',
      `${geometry.stageSize}px`
    );
    stage.style.setProperty(
      '--atlas-pin-body-width',
      `${geometry.bodyWidth}px`
    );
    stage.style.setProperty(
      '--atlas-pin-body-height',
      `${geometry.bodyHeight}px`
    );
    stage.style.setProperty(
      '--atlas-pin-body-tip-offset',
      `${geometry.bodyTipOffset}px`
    );
    stage.style.setProperty(
      '--atlas-pin-aura-size',
      `${geometry.auraSize}px`
    );
    stage.style.setProperty(
      '--atlas-pin-rings-size',
      `${geometry.ringsSize}px`
    );
    stage.style.setProperty(
      '--atlas-pin-calibration-size',
      `${geometry.calibrationSize}px`
    );
    stage.style.setProperty(
      '--atlas-pin-particles-size',
      `${geometry.particlesSize}px`
    );
    stage.style.setProperty(
      '--atlas-pin-contact-size',
      `${geometry.contactSize}px`
    );
    stage.style.setProperty(
      '--atlas-pin-offset-y',
      `${geometry.verticalOffset}px`
    );

    stage.style.setProperty(
      '--atlas-pin-cycle',
      `${animation.cycleMs}ms`
    );
    stage.style.setProperty(
      '--atlas-pin-hover-distance',
      `${animation.hoverDistancePx}px`
    );
    stage.style.setProperty(
      '--atlas-pin-easing',
      animation.easing
    );

    stage.style.setProperty(
      '--atlas-pin-body-opacity',
      String(visual.bodyOpacity)
    );
    stage.style.setProperty(
      '--atlas-pin-body-density-opacity',
      String(visual.bodyDensityOpacity)
    );
    stage.style.setProperty(
      '--atlas-pin-field-rest',
      String(visual.fieldRestOpacity)
    );
    stage.style.setProperty(
      '--atlas-pin-field-peak',
      String(visual.fieldPeakOpacity)
    );
    stage.style.setProperty(
      '--atlas-pin-aura-opacity',
      String(visual.auraOpacity)
    );
    stage.style.setProperty(
      '--atlas-pin-rings-opacity',
      String(visual.ringsOpacity)
    );
    stage.style.setProperty(
      '--atlas-pin-calibration-opacity',
      String(visual.calibrationOpacity)
    );
    stage.style.setProperty(
      '--atlas-pin-particles-opacity',
      String(visual.particlesOpacity)
    );
    stage.style.setProperty(
      '--atlas-pin-contact-rest',
      String(visual.contactRestOpacity)
    );
    stage.style.setProperty(
      '--atlas-pin-contact-peak',
      String(visual.contactPeakOpacity)
    );
    stage.style.setProperty(
      '--atlas-pin-body-glow-opacity',
      String(visual.bodyGlowOpacity)
    );
    stage.style.setProperty(
      '--atlas-pin-oxblood-rgb',
      visual.oxbloodRgb
    );
    stage.style.setProperty(
      '--atlas-pin-leader-rgb',
      visual.leaderRgb
    );
    stage.style.setProperty(
      '--atlas-pin-leader-core-rgb',
      visual.leaderCoreRgb
    );
    stage.style.setProperty(
      '--atlas-pin-map-light-size',
      `${lighting.size}px`
    );
    stage.style.setProperty(
      '--atlas-pin-map-light-opacity',
      String(lighting.opacity)
    );
    stage.style.setProperty(
      '--atlas-pin-map-light-blur',
      `${lighting.blurPx}px`
    );
    stage.style.setProperty(
      '--atlas-pin-map-light-rgb',
      lighting.colorRgb
    );
    stage.style.setProperty(
      '--atlas-pin-map-light-core-alpha',
      String(lighting.coreAlpha)
    );
    stage.style.setProperty(
      '--atlas-pin-map-light-mid-alpha',
      String(lighting.midAlpha)
    );
    stage.style.setProperty(
      '--atlas-pin-map-light-core-stop',
      `${lighting.coreStopPercent}%`
    );
    stage.style.setProperty(
      '--atlas-pin-map-light-mid-stop',
      `${lighting.midStopPercent}%`
    );
    stage.style.setProperty(
      '--atlas-pin-map-light-outer-stop',
      `${lighting.outerStopPercent}%`
    );

    element.dataset.light = lighting.enabled ? 'on' : 'off';

    for (const effect of [
      'aura',
      'rings',
      'calibration',
      'particles',
      'contact'
    ]) {
      element.dataset[effect] = effects[effect] ? 'on' : 'off';
    }

    applyAssets();
    sync();
  }

  function buildElement() {
    const outer = document.createElement('div');
    outer.className = 'atlas-selected-pin';
    outer.hidden = true;
    outer.setAttribute('aria-hidden', 'true');
    outer.setAttribute('data-atlas-selected-pin', '');
    outer.dataset.assetHealth = 'loading';

    const stage = document.createElement('div');
    stage.className = 'atlas-selected-pin__stage';

    const field = document.createElement('div');
    field.className = 'atlas-selected-pin__field';

    const mapLight = document.createElement('div');
    mapLight.className = 'atlas-selected-pin__map-light';
    mapLight.setAttribute('aria-hidden', 'true');

    field.append(
      mapLight,
      picture(
        'aura',
        'atlas-selected-pin__layer atlas-selected-pin__aura'
      ),
      picture(
        'rings',
        'atlas-selected-pin__layer atlas-selected-pin__rings'
      ),
      picture(
        'calibration',
        'atlas-selected-pin__layer atlas-selected-pin__calibration'
      ),
      picture(
        'particles',
        'atlas-selected-pin__layer atlas-selected-pin__particles'
      )
    );

    const bodyStack = document.createElement('div');
    bodyStack.className = 'atlas-selected-pin__body-stack';
    bodyStack.append(
      picture(
        'body',
        'atlas-selected-pin__layer atlas-selected-pin__body atlas-selected-pin__body--density',
        { mirror: true }
      ),
      picture(
        'body',
        'atlas-selected-pin__layer atlas-selected-pin__body atlas-selected-pin__body--base'
      )
    );

    const leader = document.createElement('span');
    leader.className = 'atlas-selected-pin__leader';
    leader.setAttribute('aria-hidden', 'true');

    const offsetStack = document.createElement('div');
    offsetStack.className = 'atlas-selected-pin__offset-stack';
    offsetStack.append(
      field,
      picture(
        'contact',
        'atlas-selected-pin__layer atlas-selected-pin__contact'
      ),
      bodyStack
    );

    stage.append(leader, offsetStack);

    outer.append(stage);
    element = outer;
    applySettings();
    bindVisibility();

    return outer;
  }

  function mapContainer(map) {
    return (
      map?.getCanvasContainer?.() ||
      map?.getContainer?.() ||
      document.getElementById('map')
    );
  }

  function mountManualOverlay(map, markerElement) {
    const container = mapContainer(map);
    if (!container) return false;

    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }

    markerElement.classList.add('is-manual-overlay');
    container.append(markerElement);
    renderMode = 'manual-overlay';
    bindMapListeners();

    return true;
  }

  function mountMapLibreMarker(map, markerElement) {
    const Marker = window.maplibregl?.Marker;
    if (typeof Marker !== 'function') return false;

    try {
      marker = new Marker({
        element: markerElement,
        anchor: 'center'
      })
        .setLngLat([0, 0])
        .addTo(map);

      renderMode = 'maplibre-marker';
      bindMapListeners();
      return true;
    } catch (error) {
      console.warn(
        '[Quiet Ledger] MapLibre selected-arrow marker failed; using manual overlay.',
        error
      );
      marker = null;
      return false;
    }
  }

  function cleanupMount() {
    unbindMapListeners();
    marker?.remove?.();
    marker = null;

    if (element?.parentNode) element.remove();

    renderMode = 'unmounted';
    lastZoomScale = null;
  }

  function mount(map) {
    if (!map) return false;

    if (
      mapRef === map &&
      element?.isConnected &&
      renderMode !== 'unmounted'
    ) {
      return true;
    }

    cleanupMount();
    mapRef = map;

    const markerElement = element || buildElement();
    markerElement.classList.remove('is-manual-overlay');

    const mounted =
      mountMapLibreMarker(map, markerElement) ||
      mountManualOverlay(map, markerElement);

    document.documentElement.dataset.atlasSelectedPinMode =
      renderMode;

    if (mounted) {
      window.dispatchEvent(
        new CustomEvent('quietledger:atlas-selected-pin-mounted', {
          detail: { mode: renderMode }
        })
      );
    }

    return mounted;
  }

  function setCoordinates(map, coordinates) {
    if (!mount(map) || !element) return false;

    if (!Array.isArray(coordinates) || coordinates.length < 2) {
      selectedCoordinates = null;
      clearVisualOffset();
      element.hidden = true;
      element.classList.remove('is-visible');
      syncAnimationState();
      return true;
    }

    const nextCoordinates = [
      Number(coordinates[0]),
      Number(coordinates[1])
    ];

    if (!nextCoordinates.every(Number.isFinite)) return false;
    const coordinateChanged = !selectedCoordinates
      || Math.abs(selectedCoordinates[0] - nextCoordinates[0]) > 1e-9
      || Math.abs(selectedCoordinates[1] - nextCoordinates[1]) > 1e-9;
    selectedCoordinates = nextCoordinates;
    if (coordinateChanged) clearVisualOffset();

    if (renderMode === 'maplibre-marker') {
      marker?.setLngLat?.(selectedCoordinates);
    } else {
      syncManualPosition();
    }

    element.hidden = false;
    requestAnimationFrame(() => {
      element.classList.add('is-visible');
      syncAnimationState();
    });

    sync();
    return true;
  }

  function setVisualOffset(offset = {}) {
    visualOffset = {
      x: clamp(offset.x, -36, 36),
      y: clamp(offset.y, -36, 36),
      reason: String(offset.reason || 'manual')
    };

    const stage = element?.querySelector('.atlas-selected-pin__stage');
    if (!stage) return { ...visualOffset };

    const distance = Math.hypot(visualOffset.x, visualOffset.y);
    const angle = Math.atan2(visualOffset.y, visualOffset.x) * 180 / Math.PI;
    stage.style.setProperty('--atlas-pin-visual-offset-x', `${visualOffset.x}px`);
    stage.style.setProperty('--atlas-pin-visual-offset-y', `${visualOffset.y}px`);
    stage.style.setProperty('--atlas-pin-leader-length', `${distance}px`);
    stage.style.setProperty('--atlas-pin-leader-angle', `${angle}deg`);
    element.classList.toggle('has-leader', distance >= 7);
    element.dataset.offsetReason = visualOffset.reason;
    return { ...visualOffset };
  }

  function clearVisualOffset() {
    return setVisualOffset({ x: 0, y: 0, reason: 'none' });
  }

  function clear() {
    return setCoordinates(mapRef, null);
  }

  function configure(patch = {}) {
    settings = mergeSettings(settings, patch);
    applySettings();
    return getConfig();
  }

  function setMotion(patch = {}) {
    return configure({ animation: patch });
  }

  function setMaterial(patch = {}) {
    const theme = settings.themes?.[settings.theme];
    if (!theme) return configure({ visual: patch });
    theme.visual = mergeSettings(theme.visual || {}, patch);
    applySettings();
    return getConfig();
  }

  function setAuraLight(patch = {}) {
    const theme = settings.themes?.[settings.theme];
    if (!theme) return configure({ lighting: patch });
    theme.lighting = mergeSettings(theme.lighting || {}, patch);
    applySettings();
    return getConfig();
  }

  function setTheme(theme) {
    if (!settings.themes?.[theme]) {
      throw new Error(`Unknown Atlas selected-pin theme: ${theme}`);
    }
    settings.theme = theme;
    applySettings();
    return theme;
  }

  function reset() {
    settings = clone(defaults);
    clearVisualOffset();
    applySettings();
    return getConfig();
  }

  function getConfig() {
    return clone(settings);
  }

  function getElement() {
    return element;
  }

  function getPerformanceProfile() {
    const layers = [
      ...(element?.querySelectorAll('[data-pin-layer] img') || [])
    ].map(image => ({
      layer:
        image.closest('[data-pin-layer]')?.dataset.pinLayer || '',
      naturalWidth: image.naturalWidth || 0,
      naturalHeight: image.naturalHeight || 0,
      decodedBytes:
        (image.naturalWidth || 0) *
        (image.naturalHeight || 0) *
        4
    }));

    const decodedBytes = layers.reduce(
      (sum, layer) => sum + layer.decodedBytes,
      0
    );

    return {
      realtimeGlb: false,
      layerCount: layers.length,
      loadedLayers: layers.filter(
        layer => layer.decodedBytes > 0
      ).length,
      estimatedDecodedMiB: Number(
        (decodedBytes / 1048576).toFixed(3)
      ),
      animatedElements: 3,
      animatedProperties: ['transform', 'opacity'],
      mapRenderListener: false,
      blendGroups: 2,
      bodyVisualCopies: 2,
      cssGeneratedMapLight: true,
      zoom: getZoomProfile(),
      layers
    };
  }

  function getZoomProfile() {
    const currentZoom =
      mapRef?.getZoom?.() ?? settings.zoom.minimum;
    const result = computeZoomScale(currentZoom);

    return {
      zoom: Number(result.zoom.toFixed(3)),
      scale: Number(result.scale.toFixed(4)),
      minimumZoom: settings.zoom.minimum,
      maximumZoom: settings.zoom.maximum,
      minimumScale: settings.zoom.minimumScale,
      maximumScale: settings.zoom.maximumScale,
      easingPower: settings.zoom.easingPower
    };
  }

  function measureMotionFps(durationMs = 1800) {
    const duration = clamp(durationMs, 600, 5000);

    return new Promise(resolve => {
      const start = performance.now();
      let previous = start;
      let frames = 0;
      let longFrames = 0;
      let maximumFrameMs = 0;
      let totalFrameMs = 0;

      function sample(now) {
        const delta = now - previous;
        previous = now;

        if (frames > 0) {
          totalFrameMs += delta;
          maximumFrameMs = Math.max(maximumFrameMs, delta);
          if (delta > 25) longFrames += 1;
        }

        frames += 1;

        if (now - start < duration) {
          requestAnimationFrame(sample);
          return;
        }

        const elapsed = now - start;
        const intervals = Math.max(1, frames - 1);
        const averageFrameMs = totalFrameMs / intervals;

        resolve({
          durationMs: Number(elapsed.toFixed(1)),
          frames,
          estimatedFps: Number(
            ((intervals * 1000) / elapsed).toFixed(1)
          ),
          averageFrameMs: Number(averageFrameMs.toFixed(2)),
          maximumFrameMs: Number(maximumFrameMs.toFixed(2)),
          longFrames,
          documentHidden: document.hidden,
          markerPaused:
            Boolean(element?.classList.contains('is-paused'))
        });
      }

      requestAnimationFrame(sample);
    });
  }

  function getStatus() {
    return {
      mounted:
        renderMode !== 'unmounted' &&
        Boolean(element?.isConnected),
      mode: renderMode,
      visible: Boolean(
        element &&
        !element.hidden &&
        element.classList.contains('is-visible')
      ),
      coordinates:
        selectedCoordinates ? [...selectedCoordinates] : null,
      theme: settings.theme,
      assets:
        element
          ? element.querySelectorAll('[data-pin-layer]').length
          : 0,
      assetHealth:
        element?.dataset.assetHealth || 'unmounted',
      paused:
        Boolean(element?.classList.contains('is-paused')),
      lighting: clone(settings.lighting),
      visualOffset: { ...visualOffset },
      zoom: getZoomProfile()
    };
  }

  root.atlasSelectedPin = Object.freeze({
    mount,
    setCoordinates,
    clear,
    configure,
    setMotion,
    setMaterial,
    setAuraLight,
    setVisualOffset,
    clearVisualOffset,
    setTheme,
    reset,
    getConfig,
    getElement,
    getStatus,
    getZoomProfile,
    getPerformanceProfile,
    measureMotionFps
  });
})();