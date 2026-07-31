(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};

  class ContractError extends TypeError {
    constructor(contract, message, value) {
      super(`${contract}: ${message}`);
      this.name = 'ContractError';
      this.contract = contract;
      this.value = value;
    }
  }

  const object = (value, contract) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw new ContractError(contract, 'expected an object', value);
    }
    return value;
  };

  const array = (value, contract) => {
    if (!Array.isArray(value)) throw new ContractError(contract, 'expected an array', value);
    return value;
  };

  const string = (value, contract, field) => {
    if (typeof value !== 'string' || !value.trim()) {
      throw new ContractError(contract, `expected non-empty string field "${field}"`, value);
    }
    return value;
  };

  const optionalString = (value, contract, field) => {
    if (value == null || value === '') return '';
    if (typeof value !== 'string') {
      throw new ContractError(contract, `expected string field "${field}"`, value);
    }
    return value;
  };

  function unwrapEnvelope(value) {
    if (value && typeof value === 'object' && !Array.isArray(value)
      && Object.prototype.hasOwnProperty.call(value, 'data')) return value.data;
    return value;
  }

  function zone(value) {
    const candidate = object(value, 'Zone');
    string(candidate.id, 'Zone', 'id');
    string(candidate.name, 'Zone', 'name');
    optionalString(candidate.code, 'Zone', 'code');
    return candidate;
  }

  function zones(value) {
    return array(value, 'ZoneList').map(zone);
  }

  function location(value) {
    const candidate = object(value, 'AtlasLocation');
    string(candidate.id || candidate.key, 'AtlasLocation', 'id or key');
    if (candidate.coordinates != null) {
      const coordinates = array(candidate.coordinates, 'AtlasLocation.coordinates');
      if (coordinates.length !== 2 || coordinates.some(item => !Number.isFinite(Number(item)))) {
        throw new ContractError('AtlasLocation', 'coordinates must be [longitude, latitude]', coordinates);
      }
    }
    return candidate;
  }

  function character(value) {
    const candidate = object(value, 'Character');
    string(candidate.id || candidate.name, 'Character', 'id or name');
    string(candidate.name, 'Character', 'name');
    if (candidate.fields != null) array(candidate.fields, 'Character.fields');
    return candidate;
  }

  function saveRecord(value) {
    const candidate = object(value, 'SaveRecord');
    string(candidate.slotId, 'SaveRecord', 'slotId');
    if (!Number.isInteger(candidate.revision) || candidate.revision < 1) {
      throw new ContractError('SaveRecord', 'revision must be a positive integer', candidate.revision);
    }
    object(candidate.state, 'SaveRecord.state');
    return candidate;
  }

  function newsItem(value) {
    const candidate = object(value, 'NewsItem');
    string(candidate.id, 'NewsItem', 'id');
    string(candidate.title, 'NewsItem', 'title');
    return candidate;
  }

  root.apiContracts = Object.freeze({
    ContractError,
    unwrapEnvelope,
    zone,
    zones,
    location,
    character,
    saveRecord,
    newsItem
  });
})();
