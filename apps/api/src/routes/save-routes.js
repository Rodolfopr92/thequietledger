import { endpointContract, saveRecord } from '../../../../packages/contracts/src/index.js';
import { assertObject, envelope } from '../../../../packages/validation/src/index.js';
import { HttpError } from '../http/errors.js';

export function registerSaveRoutes(router) {
  router.get(endpointContract.saves, ({ state, send }) => send(200, envelope(state.listSaves())));
  router.get('/v1/saves/:slotId', ({ params, state, send }) => {
    const record = state.getSave(params.slotId);
    if (!record) throw new HttpError(404, 'Save slot not found.', 'SAVE_NOT_FOUND');
    return send(200, envelope(record));
  });
  router.put('/v1/saves/:slotId', async ({ params, state, send, readBody }) => {
    const payload = assertObject(await readBody(), 'SaveWriteRequest');
    const statePayload = assertObject(payload.state, 'SaveWriteRequest.state');
    return send(200, envelope(saveRecord(state.writeSave(params.slotId, statePayload))));
  });
  router.delete('/v1/saves/:slotId', ({ params, state, noContent }) => {
    state.deleteSave(params.slotId);
    return noContent();
  });
}
