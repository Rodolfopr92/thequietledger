(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const defaults = window.QuietLedgerAtlasControlConfig;
  if (!defaults) throw new Error('Atlas control configuration is missing.');

  const byId = id => document.getElementById(id);
  const clamp = (value, minimum, maximum) =>
    Math.min(maximum, Math.max(minimum, Number(value)));

  const defaultState = Object.freeze({
    surfaceOpacity: defaults.index.surfaceOpacity,
    rowHeightPx: defaults.index.rowHeightPx,
    compassOpacity: defaults.compass.opacity,
    markerScale: defaults.marker.scale,
    bodyDensityOpacity: defaults.marker.bodyDensityOpacity,
    cycleMs: defaults.marker.cycleMs,
    auraLightOpacity: defaults.marker.auraLightOpacity
  });

  let state = loadState();
  let mounted = false;

  function safeNumber(value, fallback) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function normalize(candidate = {}) {
    return {
      surfaceOpacity: clamp(
        safeNumber(candidate.surfaceOpacity, defaultState.surfaceOpacity),
        defaults.index.surfaceOpacityMin,
        defaults.index.surfaceOpacityMax
      ),
      rowHeightPx: clamp(
        safeNumber(candidate.rowHeightPx, defaultState.rowHeightPx),
        defaults.index.rowHeightMinPx,
        defaults.index.rowHeightMaxPx
      ),
      compassOpacity: clamp(
        safeNumber(candidate.compassOpacity, defaultState.compassOpacity),
        defaults.compass.opacityMin,
        defaults.compass.opacityMax
      ),
      markerScale: clamp(
        safeNumber(candidate.markerScale, defaultState.markerScale),
        defaults.marker.scaleMin,
        defaults.marker.scaleMax
      ),
      bodyDensityOpacity: clamp(
        safeNumber(candidate.bodyDensityOpacity, defaultState.bodyDensityOpacity),
        defaults.marker.bodyDensityMin,
        defaults.marker.bodyDensityMax
      ),
      cycleMs: clamp(
        safeNumber(candidate.cycleMs, defaultState.cycleMs),
        defaults.marker.cycleMinMs,
        defaults.marker.cycleMaxMs
      ),
      auraLightOpacity: clamp(
        safeNumber(candidate.auraLightOpacity, defaultState.auraLightOpacity),
        defaults.marker.auraLightMin,
        defaults.marker.auraLightMax
      )
    };
  }

  function loadState() {
    try {
      const primary = localStorage.getItem(defaults.storageKey);
      if (primary) return normalize(JSON.parse(primary));

      const legacy = defaults.legacyStorageKey
        ? JSON.parse(localStorage.getItem(defaults.legacyStorageKey) || '{}')
        : {};

      return normalize({
        ...legacy,
        surfaceOpacity: defaults.index.surfaceOpacity,
        rowHeightPx: Math.min(
          safeNumber(legacy.rowHeightPx, defaults.index.rowHeightPx),
          defaults.index.rowHeightPx
        )
      });
    } catch (error) {
      console.warn('[Quiet Ledger] Atlas settings could not be restored.', error);
      return { ...defaultState };
    }
  }

  function persist() {
    try {
      localStorage.setItem(defaults.storageKey, JSON.stringify(state));
    } catch (error) {
      console.warn('[Quiet Ledger] Atlas settings could not be saved.', error);
    }
  }

  function applySurface() {
    const shell = byId('atlasPageShell');
    if (!shell) return;
    const experienceDefaults = window.QuietLedgerAtlasExperienceConfig;
    const idleOpacity = clamp(
      state.surfaceOpacity - (experienceDefaults?.index?.idleOpacityDelta || 0.24),
      experienceDefaults?.index?.idleOpacityMin || 0.34,
      experienceDefaults?.index?.idleOpacityMax || 0.40
    );
    shell.style.setProperty('--atlas-index-surface-opacity', state.surfaceOpacity.toFixed(3));
    shell.style.setProperty(
      '--atlas-index-surface-soft-opacity',
      (state.surfaceOpacity * 0.56).toFixed(3)
    );
    shell.style.setProperty('--atlas-index-active-opacity', state.surfaceOpacity.toFixed(3));
    shell.style.setProperty('--atlas-index-idle-opacity', idleOpacity.toFixed(3));
    shell.style.setProperty(
      '--atlas-index-selected-opacity',
      String(experienceDefaults?.index?.selectedRowOpacity || 0.82)
    );
    shell.style.setProperty('--atlas-index-row-height', `${state.rowHeightPx}px`);
    shell.style.setProperty('--atlas-compass-opacity', state.compassOpacity.toFixed(3));
  }

  function applyMarker() {
    const pin = root.atlasSelectedPin;
    const pinDefaults = window.QuietLedgerAtlasSelectedPinConfig;
    if (!pin?.configure || !pinDefaults) return false;

    pin.configure({
      zoom: {
        minimumScale: pinDefaults.zoom.minimumScale * state.markerScale,
        maximumScale: pinDefaults.zoom.maximumScale * state.markerScale
      },
      visual: {
        bodyDensityOpacity: state.bodyDensityOpacity
      },
      animation: {
        cycleMs: state.cycleMs
      },
      lighting: {
        opacity: state.auraLightOpacity
      }
    });
    return true;
  }

  function setOutput(id, text) {
    const output = byId(id);
    if (output) output.textContent = text;
  }

  function syncControls() {
    const values = {
      atlasIndexOpacity: state.surfaceOpacity,
      atlasIndexRowHeight: state.rowHeightPx,
      atlasCompassOpacity: state.compassOpacity,
      atlasMarkerScale: state.markerScale,
      atlasMarkerDensity: state.bodyDensityOpacity,
      atlasMarkerCycle: state.cycleMs,
      atlasAuraLight: state.auraLightOpacity
    };

    for (const [id, value] of Object.entries(values)) {
      const input = byId(id);
      if (input) input.value = String(value);
    }

    setOutput('atlasIndexOpacityOut', state.surfaceOpacity.toFixed(2));
    setOutput('atlasIndexRowHeightOut', `${Math.round(state.rowHeightPx)} px`);
    setOutput('atlasCompassOpacityOut', `${Math.round(state.compassOpacity * 100)}%`);
    setOutput('atlasMarkerScaleOut', `${state.markerScale.toFixed(2)}×`);
    setOutput('atlasMarkerDensityOut', state.bodyDensityOpacity.toFixed(2));
    setOutput('atlasMarkerCycleOut', `${Math.round(state.cycleMs)} ms`);
    setOutput('atlasAuraLightOut', state.auraLightOpacity.toFixed(2));
  }

  function apply({ save = true } = {}) {
    state = normalize(state);
    applySurface();
    applyMarker();
    syncControls();
    if (save) persist();
    window.dispatchEvent(
      new CustomEvent('quietledger:atlas-controls-change', {
        detail: getConfig()
      })
    );
    return getConfig();
  }

  function configure(patch = {}) {
    state = normalize({ ...state, ...patch });
    return apply();
  }

  function setCompassOpacity(opacity) {
    return configure({ compassOpacity: opacity });
  }

  function reset() {
    state = { ...defaultState };
    try { localStorage.removeItem(defaults.storageKey); } catch (_) {}
    root.atlasSelectedPin?.reset?.();
    return apply({ save: false });
  }

  function getConfig() {
    return { ...state };
  }

  function open() {
    const panel = byId('atlasConfigPanel');
    const toggle = byId('atlasConfigToggle');
    if (!panel || !toggle) return false;
    panel.hidden = false;
    toggle.setAttribute('aria-expanded', 'true');
    panel.querySelector('input, button')?.focus({ preventScroll: true });
    return true;
  }

  function close({ restoreFocus = false } = {}) {
    const panel = byId('atlasConfigPanel');
    const toggle = byId('atlasConfigToggle');
    if (!panel || !toggle) return false;
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus({ preventScroll: true });
    return true;
  }

  function toggle() {
    const panel = byId('atlasConfigPanel');
    if (!panel) return false;
    return panel.hidden ? open() : close({ restoreFocus: true });
  }

  function readInputs() {
    configure({
      surfaceOpacity: byId('atlasIndexOpacity')?.value,
      rowHeightPx: byId('atlasIndexRowHeight')?.value,
      compassOpacity: byId('atlasCompassOpacity')?.value,
      markerScale: byId('atlasMarkerScale')?.value,
      bodyDensityOpacity: byId('atlasMarkerDensity')?.value,
      cycleMs: byId('atlasMarkerCycle')?.value,
      auraLightOpacity: byId('atlasAuraLight')?.value
    });
  }

  function bind() {
    if (mounted) return true;

    const toggleButton = byId('atlasConfigToggle');
    const panel = byId('atlasConfigPanel');
    if (!toggleButton || !panel) return false;
    mounted = true;

    toggleButton.addEventListener('click', event => {
      event.stopPropagation();
      toggle();
    });

    panel.addEventListener('input', event => {
      if (event.target.matches('input[type="range"]')) readInputs();
    });

    byId('atlasConfigReset')?.addEventListener('click', reset);
    byId('atlasConfigClose')?.addEventListener('click', () => close({ restoreFocus: true }));

    document.addEventListener('pointerdown', event => {
      if (panel.hidden) return;
      if (panel.contains(event.target) || toggleButton.contains(event.target)) return;
      close();
    }, { passive: true });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) {
        event.preventDefault();
        close({ restoreFocus: true });
      }
    });

    apply({ save: false });
    return true;
  }

  window.addEventListener('quietledger:atlas-selected-pin-mounted', () => {
    applyMarker();
  });
  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bind, { once: true });
  } else {
    queueMicrotask(bind);
  }

  root.atlasControls = Object.freeze({
    start: bind,
    configure,
    setCompassOpacity,
    reset,
    getConfig,
    open,
    close,
    toggle
  });
})();