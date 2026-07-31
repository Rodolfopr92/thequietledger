(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};

  root.mapFoundationData = Object.freeze({
    permanentAnchors: {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { kind: 'bridge', name: 'Brooklyn Bridge', provenance: 'vault-zone', zoneId: 'Z18' },
          geometry: {
            type: 'LineString',
            coordinates: [
              [-74.00535, 40.71265],
              [-74.00260, 40.71060],
              [-73.99915, 40.70835],
              [-73.99625, 40.70615]
            ]
          }
        },
        {
          type: 'Feature',
          properties: { kind: 'corridor', name: 'Museum Mile', provenance: 'vault-zone', zoneId: 'Z17' },
          geometry: {
            type: 'LineString',
            coordinates: [
              [-73.96305, 40.77815],
              [-73.96065, 40.78205],
              [-73.95815, 40.78610],
              [-73.95555, 40.79025],
              [-73.95225, 40.79545],
              [-73.95020, 40.79875]
            ]
          }
        },
        {
          type: 'Feature',
          properties: { kind: 'square', name: 'Times Square', provenance: 'vault-zone', zoneId: 'Z04' },
          geometry: { type: 'Point', coordinates: [-73.98550, 40.75800] }
        },
        {
          type: 'Feature',
          properties: { kind: 'runway', name: 'JFK 04L/22R', provenance: 'vault-zone', zoneId: 'Z14' },
          geometry: { type: 'LineString', coordinates: [[-73.8102, 40.6240], [-73.7593, 40.6644]] }
        },
        {
          type: 'Feature',
          properties: { kind: 'runway', name: 'JFK 04R/22L', provenance: 'vault-zone', zoneId: 'Z14' },
          geometry: { type: 'LineString', coordinates: [[-73.7949, 40.6179], [-73.7488, 40.6539]] }
        },
        {
          type: 'Feature',
          properties: { kind: 'runway', name: 'JFK 13L/31R', provenance: 'vault-zone', zoneId: 'Z14' },
          geometry: { type: 'LineString', coordinates: [[-73.7970, 40.6692], [-73.7505, 40.6288]] }
        },
        {
          type: 'Feature',
          properties: { kind: 'runway', name: 'JFK 13R/31L', provenance: 'vault-zone', zoneId: 'Z14' },
          geometry: { type: 'LineString', coordinates: [[-73.8215, 40.6519], [-73.7702, 40.6078]] }
        }
      ]
    },

    labels: [
      { key: 'label.manhattan', kind: 'borough', provenance: 'real-geography-context', coordinates: [-73.9712, 40.7831] },
      { key: 'label.brooklyn', kind: 'borough', provenance: 'real-geography-context', coordinates: [-73.9442, 40.6501] },
      { key: 'label.queens', kind: 'borough', provenance: 'real-geography-context', coordinates: [-73.7949, 40.7282] },
      { key: 'label.bronx', kind: 'borough', provenance: 'real-geography-context', coordinates: [-73.8648, 40.8448] },
      { key: 'label.statenIsland', kind: 'borough', provenance: 'vault-zone', zoneId: 'Z01', coordinates: [-74.1532, 40.5795] },
      { key: 'label.harlem', kind: 'district', provenance: 'real-geography-context', coordinates: [-73.9442, 40.8116] },
      { key: 'label.midtown', kind: 'district', provenance: 'vault-zone', zoneId: 'Z13', coordinates: [-73.9855, 40.7549] },
      { key: 'label.financialDistrict', kind: 'district', provenance: 'real-geography-context', coordinates: [-74.0090, 40.7075] },
      { key: 'label.chinatown', kind: 'district', provenance: 'vault-zone', zoneId: 'Z05', coordinates: [-73.9970, 40.7158] },
      { key: 'label.downtownBrooklyn', kind: 'district', provenance: 'real-geography-context', coordinates: [-73.9856, 40.6930] },
      { key: 'label.longIslandCity', kind: 'district', provenance: 'real-geography-context', coordinates: [-73.9485, 40.7447] },
      { key: 'label.flushing', kind: 'district', provenance: 'real-geography-context', coordinates: [-73.8303, 40.7590] },
      { key: 'label.coneyIsland', kind: 'coastal-district', provenance: 'vault-zone', zoneId: 'Z12', coordinates: [-73.9846, 40.5803] },
      { key: 'label.timesSquare', kind: 'anchor', provenance: 'vault-zone', zoneId: 'Z04', coordinates: [-73.9855, 40.7580] },
      { key: 'label.museumMile', kind: 'anchor', provenance: 'vault-zone', zoneId: 'Z17', coordinates: [-73.9565, 40.7887] },
      { key: 'label.brooklynBridge', kind: 'anchor', provenance: 'vault-zone', zoneId: 'Z18', coordinates: [-74.0004, 40.7092] },
      { key: 'label.centralPark', kind: 'landmark-area', provenance: 'vault-zone', zoneId: 'Z06', coordinates: [-73.9654, 40.7829] },
      { key: 'label.prospectPark', kind: 'landmark-area', provenance: 'real-geography-context', coordinates: [-73.9680, 40.6602] },
      { key: 'label.flushingMeadows', kind: 'landmark-area', provenance: 'real-geography-context', coordinates: [-73.8408, 40.7397] },
      { key: 'label.vanCortlandtPark', kind: 'landmark-area', provenance: 'real-geography-context', coordinates: [-73.8862, 40.8972] },
      { key: 'label.jfkAirport', kind: 'landmark-area', provenance: 'vault-zone', zoneId: 'Z14', coordinates: [-73.7781, 40.6413] },
      { key: 'label.laguardiaAirport', kind: 'landmark-area', provenance: 'real-geography-context', coordinates: [-73.8740, 40.7769] },
      { key: 'label.rikersIsland', kind: 'landmark-area', provenance: 'vault-zone', zoneId: 'Z09', coordinates: [-73.8829, 40.7915] },
      { key: 'label.governorsIsland', kind: 'landmark-area', provenance: 'vault-zone', zoneId: 'Z20', coordinates: [-74.0168, 40.6895] },
      { key: 'label.rooseveltIsland', kind: 'landmark-area', provenance: 'real-geography-context', coordinates: [-73.9496, 40.7614] },
      { key: 'label.hudsonRiver', kind: 'water', provenance: 'real-geography-context', coordinates: [-74.0350, 40.7900] },
      { key: 'label.eastRiver', kind: 'water', provenance: 'real-geography-context', coordinates: [-73.9400, 40.7300] },
      { key: 'label.jamaicaBay', kind: 'water', provenance: 'real-geography-context', coordinates: [-73.8500, 40.6000] },
      { key: 'label.narrows', kind: 'water', provenance: 'real-geography-context', coordinates: [-74.0500, 40.6100] },
      { key: 'label.gwb', kind: 'crossing', provenance: 'real-geography-context', coordinates: [-73.9527, 40.8517] },
      { key: 'label.queensboroBridge', kind: 'crossing', provenance: 'real-geography-context', coordinates: [-73.9549, 40.7574] },
      { key: 'label.williamsburgBridge', kind: 'crossing', provenance: 'real-geography-context', coordinates: [-73.9724, 40.7135] },
      { key: 'label.manhattanBridge', kind: 'crossing', provenance: 'real-geography-context', coordinates: [-73.9918, 40.7075] },
      { key: 'label.verrazzanoBridge', kind: 'crossing', provenance: 'real-geography-context', coordinates: [-74.0460, 40.6067] },
      { key: 'label.rfkBridge', kind: 'crossing', provenance: 'real-geography-context', coordinates: [-73.9213, 40.7910] }
    ],


    regionalContext: [
      { key: 'label.newJersey', kind: 'outer-region', provenance: 'editorial-real-geography-context', coordinates: [-74.1750, 40.7920] },
      { key: 'label.jerseyCity', kind: 'outer-city', provenance: 'editorial-real-geography-context', coordinates: [-74.0776, 40.7282] },
      { key: 'label.newark', kind: 'outer-city', provenance: 'editorial-real-geography-context', coordinates: [-74.1724, 40.7357] },
      { key: 'label.hudsonPalisades', kind: 'outer-landform', provenance: 'editorial-real-geography-context', coordinates: [-73.9890, 40.8660] },
      { key: 'label.meadowlands', kind: 'outer-landform', provenance: 'editorial-real-geography-context', coordinates: [-74.0710, 40.7990] }
    ],

    canonReferences: [
      { key: 'reference.freshKills', zoneId: 'Z01', category: 'landscape', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-74.1840, 40.5800] },
      { key: 'reference.snugHarbor', zoneId: 'Z01', category: 'culture', importance: 2, provenance: 'vault-key-location', coordinates: [-74.1028, 40.6426] },

      { key: 'reference.columbiaUniversity', zoneId: 'Z02', category: 'academic', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9626, 40.8075] },
      { key: 'reference.nyuWashingtonSquare', zoneId: 'Z02', category: 'academic', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9965, 40.7295] },
      { key: 'reference.fordhamUniversity', zoneId: 'Z02', category: 'academic', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.8857, 40.8616] },
      { key: 'reference.newSchool', zoneId: 'Z02', category: 'academic', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.9942, 40.7355] },

      { key: 'reference.bellevueHospital', zoneId: 'Z03', category: 'medical', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9754, 40.7391] },
      { key: 'reference.nyPresbyterian', zoneId: 'Z03', category: 'medical', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9418, 40.8400] },
      { key: 'reference.kingsCountyHospital', zoneId: 'Z03', category: 'medical', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.9448, 40.6560] },
      { key: 'reference.mountSinai', zoneId: 'Z03', category: 'medical', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9525, 40.7899] },

      { key: 'reference.portAuthority', zoneId: 'Z04', category: 'transit', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9903, 40.7569] },
      { key: 'reference.confuciusPlaza', zoneId: 'Z05', category: 'culture', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.9959, 40.7154] },

      { key: 'reference.unionSquareStation', zoneId: 'Z07', category: 'transit', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9906, 40.7359] },
      { key: 'reference.atlanticTerminal', zoneId: 'Z07', category: 'transit', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9776, 40.6845] },
      { key: 'reference.station168', zoneId: 'Z07', category: 'transit', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.9397, 40.8406] },

      { key: 'reference.greenWoodCemetery', zoneId: 'Z08', category: 'cemetery', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9940, 40.6520] },
      { key: 'reference.woodlawnCemetery', zoneId: 'Z08', category: 'cemetery', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.8730, 40.8890] },
      { key: 'reference.calvaryCemetery', zoneId: 'Z08', category: 'cemetery', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.9250, 40.7380] },
      { key: 'reference.trinityCemetery', zoneId: 'Z08', category: 'cemetery', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.9460, 40.8330] },

      { key: 'reference.manhattanDetention', zoneId: 'Z09', category: 'carceral', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-74.0000, 40.7160] },
      { key: 'reference.vernonBainCenter', zoneId: 'Z09', category: 'carceral', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.8759, 40.8071] },

      { key: 'reference.gowanusCanal', zoneId: 'Z10', category: 'industrial', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9895, 40.6705] },
      { key: 'reference.redHookGrainTerminal', zoneId: 'Z10', category: 'industrial', importance: 1, provenance: 'vault-key-location', coordinates: [-74.0155, 40.6747] },
      { key: 'reference.sunsetParkPiers', zoneId: 'Z10', category: 'industrial', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-74.0247, 40.6454] },
      { key: 'reference.huntsPoint', zoneId: 'Z10', category: 'industrial', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.8840, 40.8090] },

      { key: 'reference.nyplSchwarzman', zoneId: 'Z11', category: 'archive', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9822, 40.7532] },
      { key: 'reference.nyHistoricalSociety', zoneId: 'Z11', category: 'archive', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.9741, 40.7794] },

      { key: 'reference.coneyCyclone', zoneId: 'Z12', category: 'culture', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9777, 40.5745] },
      { key: 'reference.nyAquarium', zoneId: 'Z12', category: 'culture', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.9741, 40.5743] },

      { key: 'reference.supremeCourt60Centre', zoneId: 'Z15', category: 'civic', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-74.0017, 40.7145] },
      { key: 'reference.criminalCourt100Centre', zoneId: 'Z15', category: 'civic', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-74.0006, 40.7164] },
      { key: 'reference.surrogatesCourt', zoneId: 'Z15', category: 'civic', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-74.0047, 40.7138] },

      { key: 'reference.stPatricksCathedral', zoneId: 'Z16', category: 'sacred', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9764, 40.7586] },
      { key: 'reference.trinityChurch', zoneId: 'Z16', category: 'sacred', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-74.0121, 40.7079] },
      { key: 'reference.stJohnDivine', zoneId: 'Z16', category: 'sacred', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9619, 40.8038] },
      { key: 'reference.riversideChurch', zoneId: 'Z16', category: 'sacred', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.9630, 40.8118] },
      { key: 'reference.islamicCulturalCenter', zoneId: 'Z16', category: 'sacred', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.9488, 40.7853] },

      { key: 'reference.metMuseum', zoneId: 'Z17', category: 'museum', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9632, 40.7794] },
      { key: 'reference.guggenheim', zoneId: 'Z17', category: 'museum', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9590, 40.7830] },
      { key: 'reference.jewishMuseum', zoneId: 'Z17', category: 'museum', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.9576, 40.7854] },
      { key: 'reference.elMuseo', zoneId: 'Z17', category: 'museum', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-73.9514, 40.7930] },

      { key: 'reference.newtownCreekPlant', zoneId: 'Z19', category: 'infrastructure', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-73.9476, 40.7365] },

      { key: 'reference.fortJay', zoneId: 'Z20', category: 'fortification', importance: 1, provenance: 'vault-physical-anchor', coordinates: [-74.0167, 40.6914] },
      { key: 'reference.castleWilliams', zoneId: 'Z20', category: 'fortification', importance: 2, provenance: 'vault-physical-anchor', coordinates: [-74.0193, 40.6929] }
    ],

    landmarks: [
      { key: 'landmark.statueOfLiberty', category: 'monument', importance: 1, provenance: 'user-approved-editorial-reference', coordinates: [-74.0445, 40.6892] },
      { key: 'landmark.oneWorldTrade', category: 'institution', importance: 1, provenance: 'user-approved-editorial-reference', coordinates: [-74.0134, 40.7127] },
      { key: 'landmark.empireState', category: 'monument', importance: 1, provenance: 'user-approved-editorial-reference', coordinates: [-73.9857, 40.7484] },
      { key: 'landmark.grandCentral', category: 'transport', importance: 1, provenance: 'vault-key-location', zoneId: 'Z13', coordinates: [-73.9772, 40.7527] },
      { key: 'landmark.unHeadquarters', category: 'institution', importance: 2, provenance: 'user-approved-editorial-reference', coordinates: [-73.9680, 40.7489] },
      { key: 'landmark.rockefellerCenter', category: 'culture', importance: 2, provenance: 'user-approved-editorial-reference', coordinates: [-73.9787, 40.7587] },
      { key: 'landmark.lincolnCenter', category: 'culture', importance: 2, provenance: 'user-approved-editorial-reference', coordinates: [-73.9835, 40.7725] },
      { key: 'landmark.apolloTheater', category: 'culture', importance: 2, provenance: 'user-approved-editorial-reference', coordinates: [-73.9500, 40.8100] },
      { key: 'landmark.yankeeStadium', category: 'culture', importance: 1, provenance: 'user-approved-editorial-reference', coordinates: [-73.9262, 40.8296] },
      { key: 'landmark.bronxZoo', category: 'institution', importance: 2, provenance: 'user-approved-editorial-reference', coordinates: [-73.8770, 40.8506] },
      { key: 'landmark.nyBotanicalGarden', category: 'institution', importance: 2, provenance: 'user-approved-editorial-reference', coordinates: [-73.8783, 40.8623] },
      { key: 'landmark.unisphere', category: 'monument', importance: 1, provenance: 'user-approved-editorial-reference', coordinates: [-73.8458, 40.7464] },
      { key: 'landmark.citiField', category: 'culture', importance: 2, provenance: 'user-approved-editorial-reference', coordinates: [-73.8458, 40.7571] },
      { key: 'landmark.brooklynNavyYard', category: 'institution', importance: 1, provenance: 'user-approved-editorial-reference', coordinates: [-73.9724, 40.7023] },
      { key: 'landmark.parachuteJump', category: 'monument', importance: 1, provenance: 'user-approved-editorial-reference', coordinates: [-73.9819, 40.5740] },
      { key: 'landmark.barclaysCenter', category: 'culture', importance: 2, provenance: 'user-approved-editorial-reference', coordinates: [-73.9754, 40.6826] },
      { key: 'landmark.stGeorgeFerry', category: 'transport', importance: 1, provenance: 'vault-anchor', zoneId: 'Z01', coordinates: [-74.0736, 40.6437] },
      { key: 'landmark.fortWadsworth', category: 'monument', importance: 2, provenance: 'user-approved-editorial-reference', coordinates: [-74.0537, 40.6037] }
    ]
  });
})();
