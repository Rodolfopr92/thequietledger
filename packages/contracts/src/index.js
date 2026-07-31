import {
  ValidationError,
  assertArray,
  assertObject,
  assertOptionalString,
  assertPositiveInteger,
  assertString
} from '../../validation/src/index.js';

export const ContractError = ValidationError;
export const unwrapEnvelope = value => value && typeof value === 'object' && !Array.isArray(value) && Object.hasOwn(value, 'data') ? value.data : value;

export function zone(value) {
  const candidate = assertObject(value, 'Zone');
  assertString(candidate.id, 'Zone', 'id');
  assertString(candidate.name, 'Zone', 'name');
  assertOptionalString(candidate.code, 'Zone', 'code');
  return candidate;
}

export const zones = value => assertArray(value, 'ZoneList').map(zone);

export function location(value) {
  const candidate = assertObject(value, 'AtlasLocation');
  assertString(candidate.id || candidate.key, 'AtlasLocation', 'id or key');
  if (candidate.coordinates != null) {
    const coordinates = assertArray(candidate.coordinates, 'AtlasLocation.coordinates');
    if (coordinates.length !== 2 || coordinates.some(item => !Number.isFinite(Number(item)))) {
      throw new ContractError('AtlasLocation', 'coordinates must be [longitude, latitude]', coordinates);
    }
  }
  return candidate;
}

export function character(value) {
  const candidate = assertObject(value, 'Character');
  assertString(candidate.id || candidate.name, 'Character', 'id or name');
  assertString(candidate.name, 'Character', 'name');
  if (candidate.fields != null) assertArray(candidate.fields, 'Character.fields');
  return candidate;
}

export function saveRecord(value) {
  const candidate = assertObject(value, 'SaveRecord');
  assertString(candidate.slotId, 'SaveRecord', 'slotId');
  assertPositiveInteger(candidate.revision, 'SaveRecord', 'revision');
  assertObject(candidate.state, 'SaveRecord.state');
  return candidate;
}

export function newsItem(value) {
  const candidate = assertObject(value, 'NewsItem');
  assertString(candidate.id, 'NewsItem', 'id');
  assertString(candidate.title, 'NewsItem', 'title');
  return candidate;
}

export const endpointContract = Object.freeze({
  health: '/v1/health',
  zones: '/v1/atlas/zones',
  characters: '/v1/characters',
  saves: '/v1/saves',
  news: '/v1/news'
});
