(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  root.repositories = root.repositories || {};

  class LocalCharacterRepository {
    constructor(store) {
      this.store = store;
      this.indexKey = 'characters:index';
    }

    sample() {
      const sample = window.QuietLedgerCharacterCards?.sample;
      return sample ? { id: 'sample-elias-vey', ...sample } : null;
    }

    async list() {
      const ids = this.store.getJson(this.indexKey, []);
      const drafts = ids.map(id => this.store.getJson(`characters:${id}`)).filter(Boolean);
      const sample = this.sample();
      return sample ? [sample, ...drafts] : drafts;
    }

    async get(characterId) {
      if (characterId === 'sample-elias-vey') return this.sample();
      return this.store.getJson(`characters:${characterId}`);
    }

    async save(character) {
      const id = String(character.id || '').trim();
      if (!id) throw new TypeError('Character drafts require an id.');
      const ids = new Set(this.store.getJson(this.indexKey, []));
      ids.add(id);
      this.store.setJson(this.indexKey, [...ids]);
      this.store.setJson(`characters:${id}`, character);
      return character;
    }

    async remove(characterId) {
      const ids = new Set(this.store.getJson(this.indexKey, []));
      ids.delete(characterId);
      this.store.setJson(this.indexKey, [...ids]);
      this.store.remove(`characters:${characterId}`);
    }
  }

  root.repositories.LocalCharacterRepository = LocalCharacterRepository;
})();
