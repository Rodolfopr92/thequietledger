import { endpointContract } from '../../../../packages/contracts/src/index.js';
import { envelope } from '../../../../packages/validation/src/index.js';
import { HttpError } from '../http/errors.js';

export function registerNewsRoutes(router) {
  router.get(endpointContract.news, ({ state, send }) => send(200, envelope(state.listNews())));
  router.get('/v1/news/:id', ({ params, state, send }) => {
    const item = state.getNews(params.id);
    if (!item) throw new HttpError(404, 'News item not found.', 'NEWS_NOT_FOUND');
    return send(200, envelope(item));
  });
}
