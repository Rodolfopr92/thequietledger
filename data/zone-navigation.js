(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const data = root.mapFoundationData || {};

  const pointItems = [
    ...(Array.isArray(data.labels) ? data.labels : []),
    ...(Array.isArray(data.canonReferences) ? data.canonReferences : []),
    ...(Array.isArray(data.landmarks) ? data.landmarks : [])
  ];
  const pointByKey = new Map(pointItems.filter(item => item?.key && Array.isArray(item.coordinates)).map(item => [item.key, item]));

  const universityLocations = [
    {
      id: 'z02-columbia', zoneId: 'Z02', key: 'reference.columbiaUniversity',
      name: 'Columbia University', context: 'MORNINGSIDE HEIGHTS · MANHATTAN',
      zoom: 11.15, role: 'CANONICAL CAMPUS', indexMeta: 'Morningside Heights'
    },
    {
      id: 'z02-nyu', zoneId: 'Z02', key: 'reference.nyuWashingtonSquare',
      name: 'NYU · Washington Square', context: 'GREENWICH VILLAGE · MANHATTAN',
      zoom: 11.22, role: 'CANONICAL CAMPUS', indexMeta: 'Washington Square'
    },
    {
      id: 'z02-fordham', zoneId: 'Z02', key: 'reference.fordhamUniversity',
      name: 'Fordham University', context: 'FORDHAM · THE BRONX',
      zoom: 11.10, role: 'CANONICAL CAMPUS', indexMeta: 'The Bronx'
    },
    {
      id: 'z02-new-school', zoneId: 'Z02', key: 'reference.newSchool',
      name: 'The New School', context: 'UNION SQUARE · MANHATTAN',
      zoom: 11.28, role: 'CANONICAL CAMPUS', indexMeta: 'Union Square'
    }
  ];

  const locationSpecsByZone = Object.freeze({ Z02: universityLocations });
  const distributedByZone = Object.freeze({
    Z02: Object.freeze([
      Object.freeze({ name: 'CUNY system', context: 'DISTRIBUTED INSTITUTIONAL ANCHOR', spatial: false })
    ])
  });

  const focusSpecs = [
    { zoneId: 'Z01', key: 'landmark.stGeorgeFerry', zoom: 10.55, context: 'ST. GEORGE · STATEN ISLAND' },
    { zoneId: 'Z02', key: 'reference.nyuWashingtonSquare', zoom: 11.05, name: 'Washington Square Park', context: 'GREENWICH VILLAGE · NYU' },
    { zoneId: 'Z03', key: 'reference.bellevueHospital', zoom: 11.05, context: 'BELLEVUE HOSPITAL CENTER' },
    { zoneId: 'Z04', key: 'label.timesSquare', zoom: 11.15, context: 'TIMES SQUARE PLAZA' },
    { zoneId: 'Z05', key: 'reference.confuciusPlaza', zoom: 11.10, context: 'CHINATOWN · MANHATTAN' },
    { zoneId: 'Z06', key: 'label.centralPark', zoom: 10.25, context: 'CENTRAL PARK · MANHATTAN' },
    { zoneId: 'Z07', key: 'reference.unionSquareStation', zoom: 11.05, context: 'UNION SQUARE INTERCHANGE' },
    { zoneId: 'Z08', key: 'reference.greenWoodCemetery', zoom: 10.75, context: 'GREEN-WOOD CEMETERY · BROOKLYN' },
    { zoneId: 'Z09', key: 'label.rikersIsland', zoom: 10.35, context: 'RIKERS ISLAND' },
    { zoneId: 'Z10', key: 'reference.gowanusCanal', zoom: 10.80, context: 'GOWANUS CANAL · BROOKLYN' },
    { zoneId: 'Z11', key: 'reference.nyplSchwarzman', zoom: 11.10, context: '42ND STREET · MANHATTAN' },
    { zoneId: 'Z12', key: 'reference.coneyCyclone', zoom: 11.00, context: 'THE CYCLONE · CONEY ISLAND' },
    { zoneId: 'Z13', key: 'landmark.grandCentral', zoom: 11.00, context: 'GRAND CENTRAL TERMINAL · MIDTOWN' },
    { zoneId: 'Z14', key: 'label.jfkAirport', zoom: 9.85, context: 'JFK INTERNATIONAL AIRPORT' },
    { zoneId: 'Z15', key: 'reference.supremeCourt60Centre', zoom: 11.15, context: '60 CENTRE STREET · MANHATTAN' },
    { zoneId: 'Z16', key: 'reference.stPatricksCathedral', zoom: 11.15, context: 'ST. PATRICK\'S CATHEDRAL · MIDTOWN' },
    { zoneId: 'Z17', key: 'reference.metMuseum', zoom: 11.05, context: 'THE METROPOLITAN MUSEUM OF ART' },
    { zoneId: 'Z18', key: 'label.brooklynBridge', zoom: 10.80, context: 'BROOKLYN BRIDGE · EAST RIVER' },
    { zoneId: 'Z19', key: 'reference.newtownCreekPlant', zoom: 10.75, context: 'NEWTOWN CREEK WASTEWATER PLANT' },
    { zoneId: 'Z20', key: 'reference.fortJay', zoom: 11.00, context: 'FORT JAY · GOVERNORS ISLAND' }
  ];

  const translatedName = key => window.QL_I18N?.t?.(key) || key;
  const materialize = spec => {
    const item = pointByKey.get(spec.key);
    return Object.freeze({
      ...spec,
      name: spec.name || translatedName(spec.key),
      coordinates: item?.coordinates ? Object.freeze([...item.coordinates]) : null,
      role: spec.role || 'REPRESENTATIVE ANCHOR'
    });
  };

  const locationRecords = Object.freeze(Object.fromEntries(
    Object.entries(locationSpecsByZone).map(([zoneId, specs]) => [zoneId, Object.freeze(specs.map(materialize))])
  ));

  const records = Object.freeze(focusSpecs.map(spec => Object.freeze({
    ...materialize(spec),
    locations: locationRecords[spec.zoneId] || Object.freeze([]),
    distributedAnchors: distributedByZone[spec.zoneId] || Object.freeze([])
  })));

  const byZone = new Map(records.map(record => [record.zoneId, record]));
  const allLocations = Object.freeze(Object.values(locationRecords).flat());
  const byKey = new Map([
    ...records.map(record => [record.key, record]),
    ...allLocations.map(record => [record.key, record])
  ]);
  const byLocationId = new Map(allLocations.map(record => [record.id, record]));

  function resolveZone(zoneId) {
    return zoneId ? byZone.get(zoneId) || null : null;
  }

  function locationsForZone(zoneId) {
    return locationRecords[zoneId] || Object.freeze([]);
  }

  function distributedForZone(zoneId) {
    return distributedByZone[zoneId] || Object.freeze([]);
  }

  function resolveLocation(zoneId, locationIdOrKey) {
    const locations = locationsForZone(zoneId);
    return locations.find(location => location.id === locationIdOrKey || location.key === locationIdOrKey) || null;
  }

  function resolveFeature(featureKey, zoneId, featureName, coordinates) {
    const canonical = featureKey ? byKey.get(featureKey) : null;
    if (canonical) return canonical;
    const fallback = resolveZone(zoneId);
    return Object.freeze({
      id: '',
      zoneId,
      key: featureKey || fallback?.key || '',
      name: featureName || (featureKey ? translatedName(featureKey) : fallback?.name) || 'Selected Atlas anchor',
      context: fallback?.context || 'CANONICAL ATLAS ANCHOR',
      coordinates: Array.isArray(coordinates) ? Object.freeze([...coordinates]) : fallback?.coordinates || null,
      zoom: fallback?.zoom || 10.7,
      role: 'SELECTED LOCATION'
    });
  }

  root.zoneNavigation = Object.freeze({
    records,
    allLocations,
    resolveZone,
    resolveLocation,
    resolveFeature,
    locationsForZone,
    distributedForZone
  });
})();
