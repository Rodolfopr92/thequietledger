(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  root.serviceTypes = root.serviceTypes || {};

  class SaveService {
    constructor(repository) { this.repository = repository; }
    async list() { return (await this.repository.list()).map(root.apiContracts.saveRecord); }
    async load(slotId) {
      const value = await this.repository.load(slotId);
      return value == null ? null : root.apiContracts.saveRecord(value);
    }
    async write(slotId, state) {
      if (!state || typeof state !== 'object' || Array.isArray(state)) throw new TypeError('Save state must be an object.');
      return root.apiContracts.saveRecord(await this.repository.write(slotId, state));
    }
    async remove(slotId) { return this.repository.remove(slotId); }
  }

  root.serviceTypes.SaveService = SaveService;
})();
