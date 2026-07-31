(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const defaults = window.QuietLedgerAtlasExperienceConfig;
  if (!defaults) throw new Error('Atlas experience configuration is missing.');

  const byId = id => document.getElementById(id);
  const clamp = (value, minimum, maximum) =>
    Math.min(maximum, Math.max(minimum, Number(value) || 0));

  let mounted = false;
  let indexIdleTimer = 0;
  let contextState = 'overview';
  let lastCollision = {
    applied: false,
    reason: 'none',
    offset: { x: 0, y: 0 },
    labelHits: 0
  };

  function shell() {
    return byId('atlasPageShell');
  }

  function indexPanel() {
    return byId('atlasZoneIndex');
  }

  function isAtlasActive() {
    return document.body.dataset.route === 'atlas'
      || document.querySelector('[data-page="atlas"]')?.classList.contains('is-active');
  }

  function configPanelOpen() {
    return byId('atlasConfigPanel')?.hidden === false;
  }

  function clearIndexTimer() {
    window.clearTimeout(indexIdleTimer);
    indexIdleTimer = 0;
  }

  function wakeIndex({ reschedule = true } = {}) {
    const panel = indexPanel();
    if (!panel) return;
    clearIndexTimer();
    panel.classList.remove('is-idle');
    panel.dataset.opacityState = 'active';
    if (reschedule) scheduleIndexIdle();
  }

  function scheduleIndexIdle() {
    const panel = indexPanel();
    if (!panel || !isAtlasActive()) return;
    clearIndexTimer();
    if (panel.matches(':hover, :focus-within') || configPanelOpen()) return;
    indexIdleTimer = window.setTimeout(() => {
      if (panel.matches(':hover, :focus-within') || configPanelOpen()) return;
      panel.classList.add('is-idle');
      panel.dataset.opacityState = 'idle';
    }, defaults.index.idleDelayMs);
  }

  function setCartouche(state = 'overview', context = {}) {
    const pageShell = shell();
    if (!pageShell) return;

    const validState = ['overview', 'zone', 'location'].includes(state)
      ? state
      : 'overview';
    contextState = validState;
    pageShell.dataset.atlasContext = validState;

    const kicker = pageShell.querySelector('.atlas-kicker');
    const tagline = pageShell.querySelector('.title-cartouche p[data-i18n="tagline"]');
    const compactCode = byId('atlasCartoucheCompactCode');
    const compactName = byId('atlasCartoucheCompactName');
    const zone = context.zone || null;
    const location = context.location || null;

    if (validState === 'overview') {
      if (kicker) kicker.textContent = defaults.cartouche.overviewLabel;
      if (tagline) tagline.textContent = defaults.cartouche.overviewTagline;
      if (compactCode) compactCode.textContent = '';
      if (compactName) compactName.textContent = '';
      return;
    }

    const zoneCode = zone?.id || (zone?.number ? `Z${String(zone.number).padStart(2, '0')}` : 'ZONE');
    const zoneName = zone?.name || 'SELECTED ZONE';
    const zoneSubtitle = zone?.subtitle || 'CALIBRATED PRESSURE PROFILE';

    if (validState === 'zone') {
      if (kicker) kicker.textContent = `${zoneCode} · ${zoneName.toUpperCase()}`;
      if (tagline) tagline.textContent = zoneSubtitle;
      if (compactCode) compactCode.textContent = '';
      if (compactName) compactName.textContent = '';
      return;
    }

    // Location focus uses the approved bilingual raster wordmark at the same
    // compact scale as the sidebar lockup. The selected Zone and location are
    // already explicit in the Atlas Index and dossier, so duplicating them here
    // wastes map area and weakens the brand hierarchy.
    if (compactCode) compactCode.textContent = '';
    if (compactName) compactName.textContent = '';
  }

  function setDrawerPhase(phase = 'hidden') {
    const drawer = byId('atlasDrawer');
    if (!drawer) return;
    const valid = ['hidden', 'pending', 'ready'].includes(phase) ? phase : 'hidden';
    drawer.dataset.reveal = valid;
    shell()?.setAttribute('data-drawer-reveal', valid);
  }

  function clearMarkerCollision() {
    root.atlasSelectedPin?.clearVisualOffset?.();
    lastCollision = {
      applied: false,
      reason: 'none',
      offset: { x: 0, y: 0 },
      labelHits: 0
    };
    return { ...lastCollision, offset: { ...lastCollision.offset } };
  }

  function availableLabelLayers(map) {
    return defaults.collision.labelLayerIds.filter(id => map?.getLayer?.(id));
  }

  function candidateBounds(point, offset) {
    const bounds = defaults.collision.bodyBoundsPx;
    const padding = defaults.collision.queryPaddingPx;
    return [
      [point.x + offset.x - bounds.left - padding, point.y + offset.y - bounds.top - padding],
      [point.x + offset.x + bounds.right + padding, point.y + offset.y + bounds.bottom + padding]
    ];
  }

  function viewportPenalty(map, bounds) {
    const canvas = map?.getCanvas?.();
    if (!canvas) return 0;
    const margin = defaults.collision.viewportMarginPx;
    const width = canvas.clientWidth || canvas.width || 0;
    const height = canvas.clientHeight || canvas.height || 0;
    const [[left, top], [right, bottom]] = bounds;
    return left < margin || top < margin || right > width - margin || bottom > height - margin
      ? 1000
      : 0;
  }

  function collisionCount(map, bounds, layers) {
    if (!layers.length) return 0;
    try {
      return map.queryRenderedFeatures(bounds, { layers }).length;
    } catch (_) {
      return 0;
    }
  }

  function resolveMarkerCollision(map, coordinates, location = null) {
    if (!defaults.collision.enabled || !map || !Array.isArray(coordinates)) {
      return clearMarkerCollision();
    }

    const projected = map.project?.(coordinates);
    if (!projected || !Number.isFinite(projected.x) || !Number.isFinite(projected.y)) {
      return clearMarkerCollision();
    }

    const layers = availableLabelLayers(map);
    const explicit = defaults.collision.locationOffsets[location?.id || location?.key || ''];
    const candidates = explicit
      ? [explicit, ...defaults.collision.candidates]
      : defaults.collision.candidates;

    const scored = candidates.map(([x, y], index) => {
      const offset = { x: Number(x) || 0, y: Number(y) || 0 };
      const bounds = candidateBounds(projected, offset);
      const hits = collisionCount(map, bounds, layers);
      const distance = Math.hypot(offset.x, offset.y);
      return {
        index,
        offset,
        hits,
        score: viewportPenalty(map, bounds) + hits * 100 + distance
      };
    }).sort((a, b) => a.score - b.score || a.index - b.index);

    const baseline = scored.find(candidate => candidate.offset.x === 0 && candidate.offset.y === 0)
      || scored[0];
    const best = baseline.hits === 0 ? baseline : scored[0];
    const zoomScale = root.atlasSelectedPin?.getZoomProfile?.().scale || 1;
    const normalized = {
      x: best.offset.x / Math.max(zoomScale, 0.01),
      y: best.offset.y / Math.max(zoomScale, 0.01)
    };

    root.atlasSelectedPin?.setVisualOffset?.({
      ...normalized,
      reason: best.hits < baseline.hits ? 'label-collision' : 'clear'
    });

    lastCollision = {
      applied: Math.hypot(best.offset.x, best.offset.y) >= defaults.collision.leaderThresholdPx,
      reason: best.hits < baseline.hits ? 'label-collision' : 'clear',
      offset: { ...best.offset },
      labelHits: best.hits,
      baselineHits: baseline.hits,
      layersQueried: layers.length
    };

    return { ...lastCollision, offset: { ...lastCollision.offset } };
  }

  function mount() {
    if (mounted) return;
    const panel = indexPanel();
    if (!panel) return;
    mounted = true;

    const wake = () => wakeIndex();
    const sustain = () => wakeIndex({ reschedule: false });
    const release = () => scheduleIndexIdle();

    panel.addEventListener('pointerenter', sustain, { passive: true });
    panel.addEventListener('pointermove', wake, { passive: true });
    panel.addEventListener('pointerleave', release, { passive: true });
    panel.addEventListener('focusin', sustain);
    panel.addEventListener('focusout', release);
    panel.addEventListener('wheel', wake, { passive: true });
    panel.addEventListener('touchstart', wake, { passive: true });

    window.addEventListener('quietledger:atlas-controls-change', wake, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearIndexTimer();
      else scheduleIndexIdle();
    }, { passive: true });

    setCartouche('overview');
    setDrawerPhase('hidden');
    wakeIndex();
  }

  function getStatus() {
    return {
      mounted,
      contextState,
      indexIdle: indexPanel()?.classList.contains('is-idle') || false,
      drawerPhase: byId('atlasDrawer')?.dataset.reveal || 'hidden',
      collision: { ...lastCollision, offset: { ...lastCollision.offset } }
    };
  }

  root.atlasExperience = Object.freeze({
    mount,
    wakeIndex,
    scheduleIndexIdle,
    setCartouche,
    setDrawerPhase,
    resolveMarkerCollision,
    clearMarkerCollision,
    getStatus
  });
})();