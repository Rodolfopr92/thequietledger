(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  root.serviceTypes = root.serviceTypes || {};

  class CharacterService {
    constructor(repository) { this.repository = repository; }
    async list() { return (await this.repository.list()).map(root.apiContracts.character); }
    async get(characterId) {
      const value = await this.repository.get(characterId);
      return value == null ? null : root.apiContracts.character(value);
    }
    async save(character) { return root.apiContracts.character(await this.repository.save(root.apiContracts.character(character))); }
    async remove(characterId) { return this.repository.remove(characterId); }
  }

  root.serviceTypes.CharacterService = CharacterService;
})();
