import { endpointContract } from '../../../../packages/contracts/src/index.js';
import { envelope } from '../../../../packages/validation/src/index.js';

export function registerHealthRoutes(router) {
  router.get(endpointContract.health, ({ send }) => send(200, envelope({
    status: 'ready',
    transport: 'http',
    version: '0.91',
    persistence: 'memory'
  })));
}
