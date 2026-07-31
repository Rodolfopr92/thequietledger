(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const validRoutes = new Set(root.routeRegistry?.ids || ['home', 'atlas', 'sanctum', 'grimoire', 'operations', 'dossiers', 'factions', 'market', 'messages', 'rankings']);
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  let currentRoute = 'home';
  let wordmarkAwakeningTimer = 0;
  let routeTransitionSerial = 0;
  let countdownInterval = 0;
  let responsiveObserver = null;
  let responsiveResizeTimer = 0;
  let setupPromise = null;

  function awakenAtlasWordmark() {
    const cartouche = document.querySelector('.title-cartouche');
    if (!cartouche) return;
    window.clearTimeout(wordmarkAwakeningTimer);
    cartouche.classList.remove('is-wordmark-awakening');
    void cartouche.offsetWidth;
    cartouche.classList.add('is-wordmark-awakening');
    wordmarkAwakeningTimer = window.setTimeout(() => {
      cartouche.classList.remove('is-wordmark-awakening');
    }, 1900);
  }

  function routeName(route) {
    return root.routeRegistry?.title?.(route) || String(route || '').toUpperCase();
  }

  const wait = milliseconds => new Promise(resolve => window.setTimeout(resolve, milliseconds));

  function syncHomeLedgerTop() {
    const frame = document.querySelector('.home-release-frame');
    const anchor = document.querySelector('[data-home-ledger-anchor]');
    if (!frame || !anchor || window.matchMedia('(max-width: 1024px)').matches) {
      document.documentElement.style.removeProperty('--home-ledger-top');
      return;
    }
    const anchorTop = Math.round(anchor.getBoundingClientRect().top);
    document.documentElement.style.setProperty('--home-ledger-top', `${Math.max(112, anchorTop)}px`);
  }

  function resetHomeLedgerPosition() {
    const frame = document.querySelector('.home-release-frame');
    if (frame) frame.scrollTop = 0;
    syncHomeLedgerTop();
  }

  function setRouteState(route, updateHash) {
    $$('[data-page]').forEach(page => page.classList.toggle('is-active', page.dataset.page === route));
    $$('[data-route]').forEach(button => button.classList.toggle('is-active', button.dataset.route === route));
    const workspaceName = $('#workspaceName');
    if (workspaceName) workspaceName.textContent = routeName(route);
    document.body.dataset.route = route;
    document.body.classList.remove('mobile-sidebar-open');
    closeUtilityPopovers();
    if (updateHash) history.replaceState(null, '', `#${route}`);
  }

  function prepareAtlasLoading() {
    if (root.mapRuntime?.get?.()) return;
    const loading = document.getElementById('loading');
    const mapRoot = document.getElementById('map');
    if (loading) {
      loading.hidden = false;
      loading.classList.remove('is-complete');
    }
    mapRoot?.classList.remove('is-ready');
    document.body.classList.add('atlas-is-loading');
  }

  async function activateRoute(route, updateHash = true) {
    if (!validRoutes.has(route)) route = 'home';
    const serial = ++routeTransitionSerial;
    const previousRoute = currentRoute;
    const changingRoute = route !== currentRoute || !document.querySelector(`[data-page="${route}"].is-active`);
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const lifecycleContext = Object.freeze({ serial, changingRoute, reducedMotion, updateHash });

    if (route === 'atlas') prepareAtlasLoading();

    if (changingRoute && !reducedMotion) {
      document.body.classList.remove('route-transition-reveal');
      document.body.classList.add('route-transition-cover');
      await wait(180);
      if (serial !== routeTransitionSerial) return;
    }

    currentRoute = route;
    setRouteState(route, updateHash);
    try {
      await root.routeLifecycle?.transition?.(previousRoute, route, lifecycleContext);
    } catch (error) {
      console.error(`[Quiet Ledger] Route lifecycle failed for ${previousRoute} -> ${route}.`, error);
    }
    if (route === 'home' && changingRoute) resetHomeLedgerPosition();
    const activePage = document.querySelector(`[data-page="${route}"]`);

    if (changingRoute && !reducedMotion) {
      activePage?.classList.add('page-entering');
      document.body.classList.remove('route-transition-cover');
      document.body.classList.add('route-transition-reveal');
      window.setTimeout(() => activePage?.classList.remove('page-entering'), 430);
      window.setTimeout(() => document.body.classList.remove('route-transition-reveal'), 390);
    } else {
      document.body.classList.remove('route-transition-cover', 'route-transition-reveal');
    }

    if (route === 'atlas') {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      if (serial !== routeTransitionSerial && currentRoute !== 'atlas') return;
      awakenAtlasWordmark();
      try {
        const map = await root.mapRuntime.init();
        root.atlasPage.setup(map);
        map.resize();
      } catch (error) {
        console.error('[Quiet Ledger] Atlas route failed:', error);
        const loading = document.getElementById('loading');
        const fatal = document.getElementById('error');
        if (loading) loading.hidden = true;
        if (fatal) fatal.hidden = false;
        document.body.classList.remove('atlas-is-loading');
      }
    }
  }

  function setupNavigation() {
    document.addEventListener('click', event => {
      const target = event.target.closest('[data-route]');
      if (!target) return;
      event.preventDefault();
      activateRoute(target.dataset.route);
    });

    $('#mobileMenu')?.addEventListener('click', () => document.body.classList.toggle('mobile-sidebar-open'));
    $('#mobileMore')?.addEventListener('click', () => document.body.classList.toggle('mobile-sidebar-open'));

    window.addEventListener('hashchange', () => activateRoute(location.hash.slice(1), false));
  }

  function closeUtilityPopovers(except = null) {
    [
      ['#notificationsToggle', '#notificationsPopover'],
      ['#settingsToggle', '#settingsPopover']
    ].forEach(([toggleSelector, popoverSelector]) => {
      const toggle = $(toggleSelector);
      const popover = $(popoverSelector);
      if (!toggle || !popover || popover === except) return;
      popover.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  function setupUtilityPopover(toggleSelector, popoverSelector) {
    const toggle = $(toggleSelector);
    const popover = $(popoverSelector);
    if (!toggle || !popover) return;
    toggle.addEventListener('click', event => {
      event.stopPropagation();
      const opening = popover.hidden;
      closeUtilityPopovers(opening ? popover : null);
      popover.hidden = !opening;
      toggle.setAttribute('aria-expanded', String(opening));
    });
  }

  function setupControls() {
    setupUtilityPopover('#notificationsToggle', '#notificationsPopover');
    setupUtilityPopover('#settingsToggle', '#settingsPopover');
    document.addEventListener('click', event => {
      if (!event.target.closest('.top-utility-bar')) closeUtilityPopovers();
    });

    const language = $('#languageSelect');
    if (language) {
      language.value = window.QL_I18N?.locale || 'en';
      language.addEventListener('change', () => window.QL_I18N?.setLocale(language.value));
    }

    const sharpen = $('#sharpenToggle');
    const label = $('#sharpenLabel');
    if (sharpen) {
      const sync = () => {
        const active = !document.documentElement.classList.contains('map-sharpen-off');
        sharpen.setAttribute('aria-pressed', String(active));
        if (label) label.textContent = active ? 'ETCHED' : 'RAW';
      };
      sharpen.addEventListener('click', () => {
        document.documentElement.classList.toggle('map-sharpen-off');
        sync();
      });
      sync();
    }
  }

  function setupTimers() {
    const timers = $$('[data-countdown]');
    if (!timers.length) return;
    const tick = () => {
      let active = 0;
      timers.forEach(timer => {
        let seconds = Math.max(0, Number(timer.dataset.countdown) || 0);
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainder = seconds % 60;
        timer.textContent = [hours, minutes, remainder].map(value => String(value).padStart(2, '0')).join(':');
        if (seconds > 0) {
          active += 1;
          timer.dataset.countdown = String(seconds - 1);
        }
      });
      if (!active && countdownInterval) {
        window.clearInterval(countdownInterval);
        countdownInterval = 0;
      }
    };
    tick();
    if ($$('[data-countdown]').some(timer => Number(timer.dataset.countdown) > 0)) {
      countdownInterval = window.setInterval(tick, 1000);
    }
  }

  function setupEscape() {
    window.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      document.body.classList.remove('mobile-sidebar-open');
      closeUtilityPopovers();
      if (currentRoute === 'atlas') root.atlasPage.openDrawer(false);
    });
  }

  function setupResponsiveAlignment() {
    const schedule = () => {
      window.clearTimeout(responsiveResizeTimer);
      responsiveResizeTimer = window.setTimeout(syncHomeLedgerTop, 60);
    };
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('orientationchange', schedule, { passive: true });
    document.fonts?.ready?.then(syncHomeLedgerTop).catch?.(() => {});
    const resourceHud = document.querySelector('.sidebar-resource-hud');
    if (resourceHud && 'ResizeObserver' in window) {
      responsiveObserver = new ResizeObserver(schedule);
      responsiveObserver.observe(resourceHud);
    }
    requestAnimationFrame(() => requestAnimationFrame(syncHomeLedgerTop));
  }

  function teardown() {
    window.clearInterval(countdownInterval);
    window.clearTimeout(responsiveResizeTimer);
    window.clearTimeout(wordmarkAwakeningTimer);
    countdownInterval = 0;
    responsiveResizeTimer = 0;
    responsiveObserver?.disconnect();
    responsiveObserver = null;
    root.routeLifecycle?.destroy?.().catch?.(error => {
      console.warn('[Quiet Ledger] Route lifecycle teardown failed.', error);
    });
    root.events?.clear?.();
  }

  function start() {
    if (setupPromise) return setupPromise;
    setupPromise = (async () => {
      root.services?.start?.().catch(error => {
        console.warn('[Quiet Ledger] Runtime services could not start.', error);
      });
      setupNavigation();
      setupControls();
      setupResponsiveAlignment();
      setupTimers();
      setupEscape();
      await activateRoute(location.hash.slice(1) || 'home', false);
      document.documentElement.dataset.shellReady = 'true';
    })().catch(error => {
      setupPromise = null;
      document.documentElement.dataset.shellReady = 'failed';
      throw error;
    });
    return setupPromise;
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', () => { void start(); }, { once: true });
  } else {
    queueMicrotask(() => { void start(); });
  }
  window.addEventListener('pagehide', teardown, { once: true });
  root.shell = Object.freeze({
    activateRoute,
    start,
    routes: root.routeRegistry?.routes || [],
    get currentRoute() { return currentRoute; },
    get ready() { return document.documentElement.dataset.shellReady === 'true'; }
  });
})();