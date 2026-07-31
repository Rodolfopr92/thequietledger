(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  root.serviceTypes = root.serviceTypes || {};

  class NewsService {
    constructor(repository) { this.repository = repository; }
    async list() { return (await this.repository.list()).map(root.apiContracts.newsItem); }
    async get(newsId) {
      const value = await this.repository.get(newsId);
      return value == null ? null : root.apiContracts.newsItem(value);
    }
  }

  root.serviceTypes.NewsService = NewsService;
})();
