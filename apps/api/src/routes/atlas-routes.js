import { getLocation, getZone, listLocations, listZones } from '../../../../packages/canon/src/index.js';
import { endpointContract } from '../../../../packages/contracts/src/index.js';
import { envelope } from '../../../../packages/validation/src/index.js';
import { HttpError } from '../http/errors.js';

export function registerAtlasRoutes(router) {
  router.get(endpointContract.zones, ({ send }) => send(200, envelope(listZones())));
  router.get('/v1/atlas/zones/:zoneId', ({ params, send }) => {
    const zone = getZone(params.zoneId);
    if (!zone) throw new HttpError(404, 'Zone not found.', 'ZONE_NOT_FOUND');
    return send(200, envelope(zone));
  });
  router.get('/v1/atlas/zones/:zoneId/locations', ({ params, send }) => {
    if (!getZone(params.zoneId)) throw new HttpError(404, 'Zone not found.', 'ZONE_NOT_FOUND');
    return send(200, envelope(listLocations(params.zoneId)));
  });
  router.get('/v1/atlas/zones/:zoneId/locations/:locationId', ({ params, send }) => {
    const location = getLocation(params.zoneId, params.locationId);
    if (!location) throw new HttpError(404, 'Location not found.', 'LOCATION_NOT_FOUND');
    return send(200, envelope(location));
  });
}
