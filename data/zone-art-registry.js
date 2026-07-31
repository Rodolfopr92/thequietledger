(() => {
  'use strict';
  const root = window.QuietLedger = window.QuietLedger || {};
  const records = Object.freeze([
    Object.freeze({ id:'university-campuses-zone-hero', scope:'zone', zoneId:'Z02', district:'Distributed Academic Network', landmark:'The Ideological Crucible', alt:'A contemporary university precinct at night in 2018, dense with students, modern transit, rain-dark stone, institutional light and the Manhattan skyline.', focalPoint:'50% 54%', locationContext:'DISTRIBUTED UNIVERSITY NETWORK', relation:'University Campuses is a distributed pressure Zone. Its hero artwork represents the Zone’s shared academic pressure, not any single campus or physical address.', sources:Object.freeze({
      avif:Object.freeze([
        Object.freeze({src:'assets/zones/university-campuses/zone/university-campuses/runtime/windows-desktop-16x9/university-campuses-zone-windows-desktop-16x9-640x360.avif',width:640}),
        Object.freeze({src:'assets/zones/university-campuses/zone/university-campuses/runtime/windows-desktop-16x9/university-campuses-zone-windows-desktop-16x9-960x540.avif',width:960}),
        Object.freeze({src:'assets/zones/university-campuses/zone/university-campuses/runtime/windows-desktop-16x9/university-campuses-zone-windows-desktop-16x9-1440x810.avif',width:1440})
      ]),
      webp:Object.freeze([
        Object.freeze({src:'assets/zones/university-campuses/zone/university-campuses/runtime/windows-desktop-16x9/university-campuses-zone-windows-desktop-16x9-640x360.webp',width:640}),
        Object.freeze({src:'assets/zones/university-campuses/zone/university-campuses/runtime/windows-desktop-16x9/university-campuses-zone-windows-desktop-16x9-960x540.webp',width:960}),
        Object.freeze({src:'assets/zones/university-campuses/zone/university-campuses/runtime/windows-desktop-16x9/university-campuses-zone-windows-desktop-16x9-1440x810.webp',width:1440})
      ]),
      fallback:'assets/zones/university-campuses/zone/university-campuses/runtime/windows-desktop-16x9/university-campuses-zone-windows-desktop-16x9-1440x810.jpg'
    })}),
    Object.freeze({ id:'columbia-butler-library', scope:'location', zoneId:'Z02', anchorKey:'reference.columbiaUniversity', district:'Morningside Heights', landmark:'Butler Library', alt:'Butler Library at Columbia University above a rain-darkened campus in Morningside Heights, New York, at night in 2018.', focalPoint:'50% 53%', locationContext:'MORNINGSIDE HEIGHTS · COLUMBIA UNIVERSITY', relation:'Butler Library is the illustrated Columbia anchor of University Campuses. The artwork represents this campus location only; the Zone remains distributed across NYU, Fordham, The New School and the CUNY system.', sources:Object.freeze({
      avif:Object.freeze([
        Object.freeze({src:'assets/zones/university-campuses/locations/columbia-university/windows-desktop-16x9/columbia-university-windows-desktop-16x9-640x360.avif',width:640}),
        Object.freeze({src:'assets/zones/university-campuses/locations/columbia-university/windows-desktop-16x9/columbia-university-windows-desktop-16x9-960x540.avif',width:960}),
        Object.freeze({src:'assets/zones/university-campuses/locations/columbia-university/windows-desktop-16x9/columbia-university-windows-desktop-16x9-1440x810.avif',width:1440})
      ]),
      webp:Object.freeze([
        Object.freeze({src:'assets/zones/university-campuses/locations/columbia-university/windows-desktop-16x9/columbia-university-windows-desktop-16x9-640x360.webp',width:640}),
        Object.freeze({src:'assets/zones/university-campuses/locations/columbia-university/windows-desktop-16x9/columbia-university-windows-desktop-16x9-960x540.webp',width:960}),
        Object.freeze({src:'assets/zones/university-campuses/locations/columbia-university/windows-desktop-16x9/columbia-university-windows-desktop-16x9-1440x810.webp',width:1440})
      ]),
      fallback:'assets/zones/university-campuses/locations/columbia-university/windows-desktop-16x9/columbia-university-windows-desktop-16x9-960x540.jpg'
    })}),
    Object.freeze({ id:'greenwich-village-washington-square', scope:'location', zoneId:'Z02', anchorKey:'reference.nyuWashingtonSquare', district:'Greenwich Village', landmark:'Washington Square Park', alt:'Washington Square Arch glowing through rain and bare trees at night in Greenwich Village.', focalPoint:'50% 50%', locationContext:'GREENWICH VILLAGE · NYU', relation:'Washington Square Park is the NYU anchor of University Campuses. The Zone also operates through Columbia, Fordham, The New School and the CUNY system; this artwork represents this location only.', sources:Object.freeze({ avif:Object.freeze([Object.freeze({src:'assets/zones/greenwich-village/avif/washington-square-drawer-640x360.avif',width:640}),Object.freeze({src:'assets/zones/greenwich-village/avif/washington-square-drawer-960x540.avif',width:960}),Object.freeze({src:'assets/zones/greenwich-village/avif/washington-square-drawer-1440x810.avif',width:1440})]), webp:Object.freeze([Object.freeze({src:'assets/zones/greenwich-village/webp/washington-square-drawer-640x360.webp',width:640}),Object.freeze({src:'assets/zones/greenwich-village/webp/washington-square-drawer-960x540.webp',width:960}),Object.freeze({src:'assets/zones/greenwich-village/webp/washington-square-drawer-1440x810.webp',width:1440})]), fallback:'assets/zones/greenwich-village/jpg/washington-square-drawer-1440x810.jpg' }) }),
    Object.freeze({ id:'fordham-keating-hall', scope:'location', zoneId:'Z02', anchorKey:'reference.fordhamUniversity', district:'Rose Hill', landmark:'Keating Hall', alt:'Keating Hall at Fordham University framed by rain, students and modern New York light at night in 2018.', focalPoint:'52% 50%', locationContext:'ROSE HILL · FORDHAM UNIVERSITY', relation:'Keating Hall is the illustrated Rose Hill anchor of University Campuses. It records Fordham as one institutional node inside a wider distributed Zone.', sources:Object.freeze({
      avif:Object.freeze([
        Object.freeze({src:'assets/zones/university-campuses/locations/fordham-university/windows-desktop-16x9/fordham-university-windows-desktop-16x9-480x270.avif',width:480}),
        Object.freeze({src:'assets/zones/university-campuses/locations/fordham-university/windows-desktop-16x9/fordham-university-windows-desktop-16x9-640x360.avif',width:640}),
        Object.freeze({src:'assets/zones/university-campuses/locations/fordham-university/windows-desktop-16x9/fordham-university-windows-desktop-16x9-800x450.avif',width:800})
      ]),
      webp:Object.freeze([
        Object.freeze({src:'assets/zones/university-campuses/locations/fordham-university/windows-desktop-16x9/fordham-university-windows-desktop-16x9-480x270.webp',width:480}),
        Object.freeze({src:'assets/zones/university-campuses/locations/fordham-university/windows-desktop-16x9/fordham-university-windows-desktop-16x9-640x360.webp',width:640}),
        Object.freeze({src:'assets/zones/university-campuses/locations/fordham-university/windows-desktop-16x9/fordham-university-windows-desktop-16x9-800x450.webp',width:800})
      ]),
      fallback:'assets/zones/university-campuses/locations/fordham-university/windows-desktop-16x9/fordham-university-windows-desktop-16x9-800x450.jpg'
    })}),
    Object.freeze({ id:'new-school-university-center', scope:'location', zoneId:'Z02', anchorKey:'reference.newSchool', district:'Union Square', landmark:'University Center', alt:'The New School University Center glowing above a rain-darkened Manhattan intersection with contemporary 2018 traffic and pedestrians.', focalPoint:'42% 51%', locationContext:'UNION SQUARE · THE NEW SCHOOL', relation:'The University Center is the illustrated New School anchor of University Campuses. Its laboratories, classrooms and research facilities form one location inside the Zone’s larger academic network.', sources:Object.freeze({
      avif:Object.freeze([
        Object.freeze({src:'assets/zones/university-campuses/locations/the-new-school/windows-desktop-16x9/the-new-school-windows-desktop-16x9-320x180.avif',width:320}),
        Object.freeze({src:'assets/zones/university-campuses/locations/the-new-school/windows-desktop-16x9/the-new-school-windows-desktop-16x9-480x270.avif',width:480}),
        Object.freeze({src:'assets/zones/university-campuses/locations/the-new-school/windows-desktop-16x9/the-new-school-windows-desktop-16x9-640x360.avif',width:640})
      ]),
      webp:Object.freeze([
        Object.freeze({src:'assets/zones/university-campuses/locations/the-new-school/windows-desktop-16x9/the-new-school-windows-desktop-16x9-320x180.webp',width:320}),
        Object.freeze({src:'assets/zones/university-campuses/locations/the-new-school/windows-desktop-16x9/the-new-school-windows-desktop-16x9-480x270.webp',width:480}),
        Object.freeze({src:'assets/zones/university-campuses/locations/the-new-school/windows-desktop-16x9/the-new-school-windows-desktop-16x9-640x360.webp',width:640})
      ]),
      fallback:'assets/zones/university-campuses/locations/the-new-school/windows-desktop-16x9/the-new-school-windows-desktop-16x9-640x360.jpg'
    })})
  ]);
  const byAnchor = new Map(records.filter(record => record.anchorKey).map(record => [record.anchorKey, record]));
  const byZone = new Map(records.filter(record => record.scope === 'zone').map(record => [record.zoneId, record]));
  const toSrcset = candidates => candidates.map(candidate => `${candidate.src} ${candidate.width}w`).join(', ');
  function resolve(featureKey) { return featureKey ? byAnchor.get(featureKey) || null : null; }
  function resolveZone(zoneId) { return zoneId ? byZone.get(zoneId) || null : null; }
  root.zoneArt = Object.freeze({ records, resolve, resolveZone, toSrcset });
})();
