(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const config = root.runtimeServicesConfig;
  if (!config) throw new Error('Runtime service configuration is missing.');

  const R = root.repositories;
  const S = root.serviceTypes;
  let started = false;

  function createRepositories() {
    if (config.mode === 'http') {
      const client = new root.api.ApiClient({
        baseUrl: config.baseUrl,
        timeoutMs: config.requestTimeoutMs
      });
      return {
        client,
        atlas: new R.HttpAtlasRepository(client, config.endpoints),
        characters: new R.HttpCharacterRepository(client, config.endpoints),
        saves: new R.HttpSaveRepository(client, config.endpoints),
        news: new R.HttpNewsRepository(client, config.endpoints)
      };
    }

    const store = new R.SafeLocalStorageStore(config.storageNamespace);
    return {
      client: null,
      store,
      atlas: new R.LocalAtlasRepository(),
      characters: new R.LocalCharacterRepository(store),
      saves: new R.LocalSaveRepository(store),
      news: new R.LocalNewsRepository()
    };
  }

  const repositories = createRepositories();
  const health = async () => {
    if (config.mode === 'local') {
      return Object.freeze({ status: 'ready', transport: 'local', version: root.buildInfo?.version || root.config?.version });
    }
    return root.apiContracts.unwrapEnvelope(await repositories.client.get(config.endpoints.health));
  };
  const start = async () => {
    const status = await health();
    if (!started) {
      started = true;
      window.dispatchEvent(new CustomEvent('quietledger:servicesready', { detail: status }));
    }
    return status;
  };
  const services = Object.freeze({
    mode: config.mode,
    atlas: new S.AtlasService(repositories.atlas),
    characters: new S.CharacterService(repositories.characters),
    saves: new S.SaveService(repositories.saves),
    news: new S.NewsService(repositories.news),
    health,
    start
  });

  root.services = services;
  root.serviceContainer = Object.freeze({ config, repositories, services });
})();
