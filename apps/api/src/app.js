import { Router } from './http/router.js';
import { registerAtlasRoutes } from './routes/atlas-routes.js';
import { registerCharacterRoutes } from './routes/character-routes.js';
import { registerHealthRoutes } from './routes/health-routes.js';
import { registerNewsRoutes } from './routes/news-routes.js';
import { registerSaveRoutes } from './routes/save-routes.js';

export function createApplicationRouter() {
  const router = new Router({ prefix: '/api' });
  registerHealthRoutes(router);
  registerAtlasRoutes(router);
  registerCharacterRoutes(router);
  registerSaveRoutes(router);
  registerNewsRoutes(router);
  return router;
}
