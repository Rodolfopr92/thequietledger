(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  root.repositories = root.repositories || {};

  class LocalAtlasRepository {
    async listZones() { return root.canon?.zones || []; }
    async getZone(zoneId) { return (root.canon?.zones || []).find(zone => zone.id === zoneId) || null; }
    async listLocations(zoneId) { return root.zoneNavigation?.locationsForZone?.(zoneId) || []; }
    async getLocation(zoneId, locationId) {
      return root.zoneNavigation?.resolveLocation?.(zoneId, locationId) || null;
    }
    snapshot() {
      return Object.freeze({
        zones: root.canon?.zones || [],
        locations: root.zoneNavigation?.allLocations || []
      });
    }
  }

  root.repositories.LocalAtlasRepository = LocalAtlasRepository;
})();
