export class ValidationError extends TypeError {
  constructor(contract, message, value) {
    super(`${contract}: ${message}`);
    this.name = 'ValidationError';
    this.contract = contract;
    this.value = value;
  }
}

export function assertObject(value, contract = 'Object') {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new ValidationError(contract, 'expected an object', value);
  }
  return value;
}

export function assertArray(value, contract = 'Array') {
  if (!Array.isArray(value)) throw new ValidationError(contract, 'expected an array', value);
  return value;
}

export function assertString(value, contract, field) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new ValidationError(contract, `expected non-empty string field "${field}"`, value);
  }
  return value;
}

export function assertOptionalString(value, contract, field) {
  if (value == null || value === '') return '';
  if (typeof value !== 'string') throw new ValidationError(contract, `expected string field "${field}"`, value);
  return value;
}

export function assertPositiveInteger(value, contract, field) {
  if (!Number.isInteger(value) || value < 1) {
    throw new ValidationError(contract, `expected positive integer field "${field}"`, value);
  }
  return value;
}

export const envelope = data => Object.freeze({ data });
export const problem = (message, code = 'BAD_REQUEST', details = null) => Object.freeze({ message, code, details });
