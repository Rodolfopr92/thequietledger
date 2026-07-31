const requiredMethods = Object.freeze([
  'listCharacters', 'getCharacter', 'putCharacter', 'deleteCharacter',
  'listSaves', 'getSave', 'writeSave', 'deleteSave',
  'listNews', 'getNews'
]);

export function assertStateStore(candidate) {
  if (!candidate || typeof candidate !== 'object') throw new TypeError('State store must be an object.');
  const missing = requiredMethods.filter(method => typeof candidate[method] !== 'function');
  if (missing.length) throw new TypeError(`State store is missing methods: ${missing.join(', ')}`);
  return candidate;
}

export const stateStoreMethods = requiredMethods;
