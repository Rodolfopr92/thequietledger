import atlas from '../data/atlas-canon.snapshot.json' with { type: 'json' };
import sampleCharacter from '../data/sample-character.snapshot.json' with { type: 'json' };

const clone = value => structuredClone(value);
const zonesById = new Map(atlas.zones.map(zone => [zone.id, zone]));
const locationsByZone = new Map();
for (const location of atlas.locations) {
  const list = locationsByZone.get(location.zoneId) || [];
  list.push(location);
  locationsByZone.set(location.zoneId, list);
}

export const canonVersion = atlas.schemaVersion;
export const listZones = () => clone(atlas.zones);
export const getZone = zoneId => clone(zonesById.get(zoneId) || null);
export const listLocations = zoneId => clone(locationsByZone.get(zoneId) || []);
export const getLocation = (zoneId, locationId) => clone((locationsByZone.get(zoneId) || []).find(location => location.id === locationId || location.key === locationId) || null);
export const getSampleCharacter = () => clone(sampleCharacter);
export const snapshot = () => clone(atlas);
