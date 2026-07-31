(() => {
  'use strict';

  const sample = {
    name: 'ELIAS VEY',
    subtitle: 'Municipal Bond Analyst',
    status: 'SAMPLE // NON-CANON',
    portrait: 'assets/characters/03_street_magician.webp',
    chart: [78, 66, 72, 43, 54, 27, 18],
    fields: [
      { id: 'f1', label: 'Current role', value: 'Office liaison', type: 'text', region: 'header' },
      { id: 'f2', label: 'Affiliation', value: 'Unverified', type: 'badge', region: 'header' },
      { id: 'f3', label: 'Risk class', value: 'Contractual', type: 'text', region: 'side' },
      { id: 'f4', label: 'Known contacts', value: 'Multiple / unstable', type: 'text', region: 'side' },
      { id: 'f5', label: 'Influence', value: '64', type: 'meter', region: 'footer' },
      { id: 'f6', label: 'Notice', value: '38', type: 'meter', region: 'footer' },
      { id: 'f7', label: 'Field note', value: 'Keeps asking which records were destroyed rather than which survived.', type: 'text', region: 'footer' }
    ]
  };

  window.QuietLedgerCharacterCards = Object.freeze({
    schemaVersion: 1,
    regions: Object.freeze(['header', 'side', 'footer']),
    fieldTypes: Object.freeze(['text', 'meter', 'badge']),
    sample
  });
})();
