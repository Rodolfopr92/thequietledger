(() => {
  'use strict';
  const root = window.QuietLedger = window.QuietLedger || {};
  const routes = Object.freeze([
  {
    "id": "home",
    "title": "HOME",
    "kind": "home"
  },
  {
    "id": "atlas",
    "title": "CALIBRATION ATLAS",
    "kind": "atlas"
  },
  {
    "id": "dossiers",
    "title": "DOSSIERS",
    "kind": "dossiers"
  },
  {
    "id": "sanctum",
    "title": "SANCTUM",
    "kind": "placeholder"
  },
  {
    "id": "grimoire",
    "title": "GRIMOIRE",
    "kind": "placeholder"
  },
  {
    "id": "operations",
    "title": "OPERATIONS",
    "kind": "placeholder"
  },
  {
    "id": "factions",
    "title": "FACTIONS",
    "kind": "placeholder"
  },
  {
    "id": "market",
    "title": "MARKET",
    "kind": "placeholder"
  },
  {
    "id": "messages",
    "title": "MESSAGES",
    "kind": "placeholder"
  },
  {
    "id": "rankings",
    "title": "RANKINGS",
    "kind": "placeholder"
  }
].map(route => Object.freeze(route)));
  const byId = new Map(routes.map(route => [route.id, route]));
  root.routeRegistry = Object.freeze({
    schemaVersion: 1,
    applicationVersion: '0.91',
    routes,
    ids: Object.freeze(routes.map(route => route.id)),
    has: routeId => byId.has(routeId),
    get: routeId => byId.get(routeId) || null,
    title: routeId => byId.get(routeId)?.title || String(routeId || '').toUpperCase()
  });
})();
