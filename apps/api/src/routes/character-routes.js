import { character, endpointContract } from '../../../../packages/contracts/src/index.js';
import { assertObject, envelope } from '../../../../packages/validation/src/index.js';
import { HttpError } from '../http/errors.js';

export function registerCharacterRoutes(router) {
  router.get(endpointContract.characters, ({ state, send }) => send(200, envelope(state.listCharacters())));
  router.get('/v1/characters/:id', ({ params, state, send }) => {
    const record = state.getCharacter(params.id);
    if (!record) throw new HttpError(404, 'Character not found.', 'CHARACTER_NOT_FOUND');
    return send(200, envelope(record));
  });
  router.put('/v1/characters/:id', async ({ params, state, send, readBody }) => {
    const payload = assertObject(await readBody(), 'CharacterRequest');
    const record = character({ ...payload, id: params.id });
    return send(200, envelope(state.putCharacter(params.id, record)));
  });
  router.delete('/v1/characters/:id', ({ params, state, noContent }) => {
    state.deleteCharacter(params.id);
    return noContent();
  });
}
