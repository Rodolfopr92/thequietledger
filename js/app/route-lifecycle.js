(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const hooks = new Map();
  let destroyed = false;

  const allowedHooks = new Set(['beforeEnter', 'enter', 'afterEnter', 'beforeLeave', 'leave', 'afterLeave', 'destroy']);

  function register(routeId, implementation = {}) {
    if (destroyed) throw new Error('Route lifecycle registry has been destroyed.');
    if (!root.routeRegistry?.has?.(routeId)) throw new Error(`Unknown route: ${routeId}`);
    const normalized = {};
    for (const [name, handler] of Object.entries(implementation)) {
      if (!allowedHooks.has(name)) throw new Error(`Unsupported route lifecycle hook: ${name}`);
      if (typeof handler !== 'function') throw new TypeError(`${routeId}.${name} must be a function.`);
      normalized[name] = handler;
    }
    hooks.set(routeId, Object.freeze(normalized));
    return () => hooks.delete(routeId);
  }

  async function invoke(routeId, hookName, context = {}) {
    if (destroyed) return;
    const handler = hooks.get(routeId)?.[hookName];
    if (!handler) return;
    await handler(Object.freeze({ ...context, routeId }));
  }

  async function transition(fromRoute, toRoute, context = {}) {
    if (fromRoute && fromRoute !== toRoute) {
      await invoke(fromRoute, 'beforeLeave', { ...context, fromRoute, toRoute });
      await invoke(fromRoute, 'leave', { ...context, fromRoute, toRoute });
      await invoke(fromRoute, 'afterLeave', { ...context, fromRoute, toRoute });
    }
    await invoke(toRoute, 'beforeEnter', { ...context, fromRoute, toRoute });
    await invoke(toRoute, 'enter', { ...context, fromRoute, toRoute });
    await invoke(toRoute, 'afterEnter', { ...context, fromRoute, toRoute });
    root.events?.emit?.('route-lifecycle', Object.freeze({ fromRoute, toRoute, serial: context.serial || 0 }));
  }

  async function destroy() {
    if (destroyed) return;
    destroyed = true;
    for (const [routeId, implementation] of hooks) {
      await implementation.destroy?.(Object.freeze({ routeId }));
    }
    hooks.clear();
  }

  root.routeLifecycle = Object.freeze({ register, invoke, transition, destroy, has: routeId => hooks.has(routeId) });
})();
