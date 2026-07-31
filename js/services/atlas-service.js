(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  root.serviceTypes = root.serviceTypes || {};

  class AtlasService {
    constructor(repository) { this.repository = repository; }
    async listZones() { return root.apiContracts.zones(await this.repository.listZones()); }
    async getZone(zoneId) {
      const value = await this.repository.getZone(zoneId);
      return value == null ? null : root.apiContracts.zone(value);
    }
    async listLocations(zoneId) {
      const values = await this.repository.listLocations(zoneId);
      return values.map(root.apiContracts.location);
    }
    async getLocation(zoneId, locationId) {
      const value = await this.repository.getLocation(zoneId, locationId);
      return value == null ? null : root.apiContracts.location(value);
    }
    snapshot() { return this.repository.snapshot?.() || null; }
  }

  root.serviceTypes.AtlasService = AtlasService;
})();
