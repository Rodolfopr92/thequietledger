(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const DEFAULT_STATE = Object.freeze({
    health: Object.freeze({ current: 1286, maximum: 1286 }),
    mana: Object.freeze({ current: 832, maximum: 1040 }),
    stamina: Object.freeze({ current: 65, maximum: 110 }),
    soul: Object.freeze({ current: 3, maximum: 5 }),
    insight: 1340,
    ciphers: 2,
    ledgerCoins: 14872,
    reputation: Object.freeze({ state: 'QUIET', value: 12 })
  });

  const ASSET_REGISTRY = Object.freeze({
    health: Object.freeze({
      accent: '233,68,80',
      loop: 'assets/ui/resource-hud/modern-vitals/liquids/health-cellular-loop-286x32.webp',
      static: 'assets/ui/resource-hud/modern-vitals/liquids/health-cellular-static-286x32.png',
      ring: 'assets/ui/resource-hud/modern-vitals/raster/webp/vital-health-ring-62x62-1x.webp',
      icon: 'assets/ui/resource-hud/modern-vitals/raster/webp/vital-health-icon-36x36-1x.webp'
    }),
    mana: Object.freeze({
      accent: '117,201,239',
      loop: 'assets/ui/resource-hud/modern-vitals/liquids/mana-cellular-loop-286x32.webp',
      static: 'assets/ui/resource-hud/modern-vitals/liquids/mana-cellular-static-286x32.png',
      ring: 'assets/ui/resource-hud/modern-vitals/raster/webp/vital-mana-ring-62x62-1x.webp',
      icon: 'assets/ui/resource-hud/modern-vitals/raster/webp/vital-mana-icon-36x36-1x.webp'
    }),
    stamina: Object.freeze({
      accent: '217,163,60',
      loop: 'assets/ui/resource-hud/modern-vitals/liquids/stamina-cellular-loop-286x32.webp',
      static: 'assets/ui/resource-hud/modern-vitals/liquids/stamina-cellular-static-286x32.png',
      ring: 'assets/ui/resource-hud/modern-vitals/raster/webp/vital-stamina-ring-62x62-1x.webp',
      icon: 'assets/ui/resource-hud/modern-vitals/raster/webp/vital-stamina-icon-36x36-1x.webp'
    })
  });
  const RESOURCE_STATE_THRESHOLDS = Object.freeze({ low: 0.35, critical: 0.15 });


  let state = cloneState(DEFAULT_STATE);
  let pulseTimer = 0;

  function cloneState(source) {
    return {
      health: { ...source.health }, mana: { ...source.mana }, stamina: { ...source.stamina },
      soul: { ...source.soul }, insight: source.insight, ciphers: source.ciphers,
      ledgerCoins: source.ledgerCoins, reputation: { ...source.reputation }
    };
  }

  function resolveAssetUrl(path) {
    return new URL(path, document.baseURI).href;
  }

  const clamp = (value, minimum, maximum) => Math.min(maximum, Math.max(minimum, Number(value) || 0));
  const format = value => Math.round(Number(value) || 0).toLocaleString('en-US');

  function normalizeMeter(next, previous, ceiling = Number.POSITIVE_INFINITY) {
    const requestedMaximum = Math.max(1, Math.round(Number(next?.maximum ?? previous.maximum) || previous.maximum));
    const maximum = Math.min(ceiling, requestedMaximum);
    return { current: Math.round(clamp(next?.current ?? previous.current, 0, maximum)), maximum };
  }

  function normalized(next = {}) {
    const output = cloneState(state);
    for (const name of ['health', 'mana', 'stamina', 'soul']) {
      if (next[name]) output[name] = normalizeMeter(next[name], output[name], name === 'soul' ? 5 : Number.POSITIVE_INFINITY);
    }
    if ('insight' in next) output.insight = Math.max(0, Math.round(Number(next.insight) || 0));
    if ('ciphers' in next) output.ciphers = Math.max(0, Math.round(Number(next.ciphers) || 0));
    if ('ledgerCoins' in next) output.ledgerCoins = Math.max(0, Math.round(Number(next.ledgerCoins) || 0));
    if (next.reputation) {
      output.reputation = {
        state: String(next.reputation.state ?? output.reputation.state).trim().toUpperCase() || 'QUIET',
        value: Math.round(Number(next.reputation.value ?? output.reputation.value) || 0)
      };
    }
    return output;
  }

  function pulse(element, direction) {
    if (!element) return;
    element.classList.remove('is-spending', 'is-gaining');
    void element.offsetWidth;
    element.classList.add(direction > 0 ? 'is-gaining' : 'is-spending');
    window.clearTimeout(pulseTimer);
    pulseTimer = window.setTimeout(() => element.classList.remove('is-spending', 'is-gaining'), 520);
  }

  function applyAssetBinding(name, meter) {
    const asset = ASSET_REGISTRY[name];
    if (!asset || !meter) return;
    meter.style.setProperty('--accent-rgb', asset.accent);
    meter.style.setProperty('--cellular-loop', `url("${resolveAssetUrl(asset.loop)}")`);
    meter.style.setProperty('--cellular-static', `url("${resolveAssetUrl(asset.static)}")`);
    meter.style.setProperty('--resource-ring', `url("${resolveAssetUrl(asset.ring)}")`);
    meter.style.setProperty('--resource-icon', `url("${resolveAssetUrl(asset.icon)}")`);
  }

  function resourceVisualState(fraction) {
    if (fraction <= RESOURCE_STATE_THRESHOLDS.critical) return 'critical';
    if (fraction <= RESOURCE_STATE_THRESHOLDS.low) return 'low';
    return 'normal';
  }

  function renderMeter(name, previous) {
    const value = state[name];
    const meter = document.querySelector(`[data-resource-meter="${name}"]`);
    const label = document.querySelector(`[data-resource-value="${name}"]`);
    if (!meter || !label) return;
    const fraction = value.maximum ? value.current / value.maximum : 0;
    const percentage = Math.max(0, Math.min(100, fraction * 100));
    applyAssetBinding(name, meter);
    meter.style.setProperty('--resource-fill', String(fraction));
    meter.style.setProperty('--resource-fill-percent', `${percentage}%`);
    meter.style.setProperty('--resource-empty-percent', `${100 - percentage}%`);
    meter.dataset.resourceState = resourceVisualState(fraction);
    meter.dataset.assetBinding = 'absolute-url-ready';
    meter.setAttribute('aria-valuemin', '0');
    meter.setAttribute('aria-valuemax', String(value.maximum));
    meter.setAttribute('aria-valuenow', String(value.current));
    meter.setAttribute('aria-label', `${name[0].toUpperCase()}${name.slice(1)}, ${value.current} of ${value.maximum}`);
    label.textContent = `${format(value.current)} / ${format(value.maximum)}`;
    if (previous && previous.current !== value.current) pulse(meter, value.current - previous.current);
  }

  function renderSoul() {
    const meter = document.querySelector('.resource-hud-soul-meter');
    const label = document.querySelector('[data-resource-value="soul"]');
    const slots = [...document.querySelectorAll('[data-soul-slot]')];
    if (!meter || !label) return;
    slots.forEach((slot, index) => slot.classList.toggle('is-active', index < state.soul.current));
    meter.setAttribute('aria-valuemax', String(state.soul.maximum));
    meter.setAttribute('aria-valuenow', String(state.soul.current));
    meter.setAttribute('aria-label', `Soul Points, ${state.soul.current} of ${state.soul.maximum}`);
    label.textContent = `${state.soul.current} / ${state.soul.maximum}`;
  }

  function renderScalar(name, value) {
    const target = document.querySelector(`[data-resource-value="${name}"]`);
    if (target) target.textContent = format(value);
  }

  function render(previous = null) {
    renderMeter('health', previous?.health);
    renderMeter('mana', previous?.mana);
    renderMeter('stamina', previous?.stamina);
    renderSoul();
    renderScalar('insight', state.insight);
    renderScalar('ciphers', state.ciphers);
    renderScalar('ledgerCoins', state.ledgerCoins);
    const reputation = document.querySelector('[data-resource-value="reputation"]');
    if (reputation) reputation.textContent = `${state.reputation.state} ${state.reputation.value >= 0 ? '+' : ''}${state.reputation.value}`;
  }

  function set(next) {
    const previous = cloneState(state);
    state = normalized(next);
    render(previous);
    document.dispatchEvent(new CustomEvent('quietledger:resourceschange', { detail: get() }));
    return get();
  }

  function update(name, current, maximum) {
    if (!['health', 'mana', 'stamina', 'soul'].includes(name)) throw new Error(`Unknown metered resource: ${name}`);
    return set({ [name]: { current, maximum: maximum ?? state[name].maximum } });
  }

  function get() { return cloneState(state); }
  function reset() { state = cloneState(DEFAULT_STATE); render(); return get(); }
  function setup() {
    if (!document.getElementById('resourceHud')) return;
    render();
    document.documentElement.classList.add('resource-hud-assets-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup, { once: true });
  else setup();

  root.resourceHud = Object.freeze({ get, set, update, reset, defaults: () => cloneState(DEFAULT_STATE), assets: () => ASSET_REGISTRY, thresholds: () => ({ ...RESOURCE_STATE_THRESHOLDS }) });
})();
