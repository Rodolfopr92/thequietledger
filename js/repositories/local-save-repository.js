(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  root.repositories = root.repositories || {};

  class LocalSaveRepository {
    constructor(store) {
      this.store = store;
      this.indexKey = 'saves:index';
    }

    async list() {
      const ids = this.store.getJson(this.indexKey, []);
      return ids.map(id => this.store.getJson(`saves:${id}`)).filter(Boolean);
    }

    async load(slotId) { return this.store.getJson(`saves:${slotId}`); }

    async write(slotId, state) {
      const previous = await this.load(slotId);
      const record = {
        slotId,
        revision: (previous?.revision || 0) + 1,
        updatedAt: new Date().toISOString(),
        state
      };
      const ids = new Set(this.store.getJson(this.indexKey, []));
      ids.add(slotId);
      this.store.setJson(this.indexKey, [...ids]);
      this.store.setJson(`saves:${slotId}`, record);
      return record;
    }

    async remove(slotId) {
      const ids = new Set(this.store.getJson(this.indexKey, []));
      ids.delete(slotId);
      this.store.setJson(this.indexKey, [...ids]);
      this.store.remove(`saves:${slotId}`);
    }
  }

  root.repositories.LocalSaveRepository = LocalSaveRepository;
})();
