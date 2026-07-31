(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  root.repositories = root.repositories || {};

  class LocalNewsRepository {
    async list() { return []; }
    async get() { return null; }
  }

  root.repositories.LocalNewsRepository = LocalNewsRepository;
})();
