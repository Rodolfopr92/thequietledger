(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  root.repositories = root.repositories || {};

  const encoded = value => encodeURIComponent(String(value));

  class HttpAtlasRepository {
    constructor(client, endpoints) { this.client = client; this.endpoints = endpoints; }
    async listZones() { return root.apiContracts.unwrapEnvelope(await this.client.get(this.endpoints.zones)); }
    async getZone(zoneId) { return root.apiContracts.unwrapEnvelope(await this.client.get(`${this.endpoints.zones}/${encoded(zoneId)}`)); }
    async listLocations(zoneId) { return root.apiContracts.unwrapEnvelope(await this.client.get(`${this.endpoints.zones}/${encoded(zoneId)}/locations`)); }
    async getLocation(zoneId, locationId) { return root.apiContracts.unwrapEnvelope(await this.client.get(`${this.endpoints.zones}/${encoded(zoneId)}/locations/${encoded(locationId)}`)); }
  }

  class HttpCharacterRepository {
    constructor(client, endpoints) { this.client = client; this.endpoints = endpoints; }
    async list() { return root.apiContracts.unwrapEnvelope(await this.client.get(this.endpoints.characters)); }
    async get(id) { return root.apiContracts.unwrapEnvelope(await this.client.get(`${this.endpoints.characters}/${encoded(id)}`)); }
    async save(character) { return root.apiContracts.unwrapEnvelope(await this.client.put(`${this.endpoints.characters}/${encoded(character.id)}`, character)); }
    async remove(id) { await this.client.delete(`${this.endpoints.characters}/${encoded(id)}`); }
  }

  class HttpSaveRepository {
    constructor(client, endpoints) { this.client = client; this.endpoints = endpoints; }
    async list() { return root.apiContracts.unwrapEnvelope(await this.client.get(this.endpoints.saves)); }
    async load(slotId) { return root.apiContracts.unwrapEnvelope(await this.client.get(`${this.endpoints.saves}/${encoded(slotId)}`)); }
    async write(slotId, state) { return root.apiContracts.unwrapEnvelope(await this.client.put(`${this.endpoints.saves}/${encoded(slotId)}`, { state })); }
    async remove(slotId) { await this.client.delete(`${this.endpoints.saves}/${encoded(slotId)}`); }
  }

  class HttpNewsRepository {
    constructor(client, endpoints) { this.client = client; this.endpoints = endpoints; }
    async list() { return root.apiContracts.unwrapEnvelope(await this.client.get(this.endpoints.news)); }
    async get(id) { return root.apiContracts.unwrapEnvelope(await this.client.get(`${this.endpoints.news}/${encoded(id)}`)); }
  }

  Object.assign(root.repositories, {
    HttpAtlasRepository,
    HttpCharacterRepository,
    HttpSaveRepository,
    HttpNewsRepository
  });
})();
