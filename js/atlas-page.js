(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  let mounted = false;
  let selectedCoordinates = null;
  let selectedLocation = null;
  let expandedZoneId = '';
  let choreographySerial = 0;
  let pendingMoveEnd = null;
  let choreographyTimer = 0;
  let pendingReaffirmMoveEnd = null;
  let pendingReaffirmTimer = 0;

  const interactiveLayerIds = [
    'ql-zone-art-reference-ring',
    'ql-university-campus-rings',
    'ql-university-campus-centers',
    'ql-university-campus-names',
    'ql-canon-reference-dots-primary',
    'ql-canon-reference-dots-secondary',
    'ql-canon-reference-names-primary',
    'ql-canon-reference-names-secondary',
    'ql-landmark-symbols-primary',
    'ql-landmark-symbols-secondary',
    'ql-landmark-names-primary',
    'ql-landmark-names-secondary',
    'ql-times-square-ring',
    'ql-brooklyn-bridge',
    'ql-museum-mile',
    'ql-anchor-labels',
    'ql-landmark-area-labels',
    'ql-coastal-district-labels',
    'ql-district-labels',
    'ql-borough-labels',
    'ql-crossing-labels'
  ];

  const $ = id => document.getElementById(id);
  const t = key => window.QL_I18N?.t?.(key) || key;
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[character]);
  }

  function openDrawer(open = true) {
    const shell = $('atlasPageShell');
    const drawer = $('atlasDrawer');
    if (!shell || !drawer) return;
    shell.classList.toggle('drawer-open', open);
    drawer.inert = !open;
    if (!open) root.atlasExperience?.setDrawerPhase?.('hidden');
    window.setTimeout(() => root.runtime?.map?.resize(), 60);
    window.setTimeout(() => root.runtime?.map?.resize(), 260);
  }

  function clearPendingReaffirm(map) {
    window.clearTimeout(pendingReaffirmTimer);
    pendingReaffirmTimer = 0;
    if (pendingReaffirmMoveEnd && map?.off) map.off('moveend', pendingReaffirmMoveEnd);
    pendingReaffirmMoveEnd = null;
  }

  function cancelChoreography(map) {
    choreographySerial += 1;
    window.clearTimeout(choreographyTimer);
    choreographyTimer = 0;
    if (pendingMoveEnd && map?.off) map.off('moveend', pendingMoveEnd);
    pendingMoveEnd = null;
    clearPendingReaffirm(map);
  }

  function settleSelection(serial, map) {
    if (serial !== choreographySerial) return;
    root.atlasExperience?.resolveMarkerCollision?.(
      map,
      selectedCoordinates,
      selectedLocation
    );
    root.atlasExperience?.setDrawerPhase?.('ready');
  }

  function runSelectionChoreography(map, cameraAction, { focus = true } = {}) {
    cancelChoreography(map);
    const serial = choreographySerial;
    openDrawer(true);
    // The selected record is rendered synchronously before choreography begins.
    // Keep it visible while the map moves so rapid location changes never produce
    // an empty right-hand dossier.
    root.atlasExperience?.setDrawerPhase?.('ready');

    if (!focus || typeof cameraAction !== 'function') {
      requestAnimationFrame(() => settleSelection(serial, map));
      return;
    }

    const config = window.QuietLedgerAtlasExperienceConfig?.choreography || {};
    choreographyTimer = window.setTimeout(() => {
      if (serial !== choreographySerial) return;
      let settled = false;
      const settle = () => {
        if (settled || serial !== choreographySerial) return;
        settled = true;
        if (pendingMoveEnd && map?.off) map.off('moveend', pendingMoveEnd);
        pendingMoveEnd = null;
        settleSelection(serial, map);
      };
      pendingMoveEnd = settle;
      map.once?.('moveend', settle);
      const duration = Number(cameraAction()) || 0;
      window.setTimeout(settle, Math.max(duration + 220, config.fallbackSettleMs || 1550));
      if (duration === 0) requestAnimationFrame(settle);
    }, config.drawerReserveDelayMs || 230);
  }

  function openZoneIndex(open = true) {
    const shell = $('atlasPageShell');
    const panel = $('atlasZoneIndex');
    const toggle = $('atlasZoneIndexToggle');
    if (!shell || !panel || !toggle) return;
    shell.classList.toggle('zone-index-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (matchMedia('(max-width: 1500px)').matches) panel.inert = !open;
    else panel.inert = false;
  }

  function zoneById(zoneId) {
    return root.canon?.zones?.find(zone => zone.id === zoneId) || null;
  }

  function selectionData(coordinates) {
    return coordinates ? {
      type: 'FeatureCollection',
      features: [{ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates } }]
    } : { type: 'FeatureCollection', features: [] };
  }

  function ensureFallbackSelectionLayer(map) {
    root.utils.addSourceOnce(map, 'ql-ui-selection', {
      type: 'geojson',
      data: { type: 'FeatureCollection', features: [] }
    });
    root.utils.addLayerOnce(map, {
      id: 'ql-ui-selection-ring',
      type: 'circle',
      source: 'ql-ui-selection',
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 8, 8, 12, 14],
        'circle-color': 'rgba(0,0,0,0)',
        'circle-stroke-color': '#d05c5f',
        'circle-stroke-width': 1.5,
        'circle-stroke-opacity': .92,
        'circle-blur': .03
      }
    });
  }

  function updateSelectionBridge(mode, placed = false) {
    document.documentElement.dataset.atlasSelectedPinBridge = mode;
    document.documentElement.dataset.atlasSelectedPinPlaced = String(Boolean(placed));
  }

  function installSelectionLayer(map) {
    ensureFallbackSelectionLayer(map);
    const mountedPin = root.atlasSelectedPin?.mount?.(map) === true;
    updateSelectionBridge(mountedPin ? 'modular' : 'fallback-circle', false);
    return mountedPin;
  }

  function setSelectionPoint(map, coordinates) {
    ensureFallbackSelectionLayer(map);

    const mountedPin = root.atlasSelectedPin?.mount?.(map) === true;
    const placed = mountedPin
      && root.atlasSelectedPin?.setCoordinates?.(map, coordinates) === true;

    const source = map.getSource('ql-ui-selection');
    if (source) source.setData(placed ? selectionData(null) : selectionData(coordinates));

    updateSelectionBridge(
      placed ? 'modular' : mountedPin ? 'modular-empty' : 'fallback-circle',
      placed
    );
    return placed;
  }

  function repairSelectedPin(map = root.runtime?.map) {
    if (!map) return {
      repaired: false,
      reason: 'map-unavailable',
      status: root.atlasSelectedPin?.getStatus?.() || null
    };

    const mountedPin = installSelectionLayer(map);
    const placed = selectedCoordinates
      ? setSelectionPoint(map, selectedCoordinates)
      : mountedPin;

    return {
      repaired: Boolean(placed),
      selectedCoordinates: selectedCoordinates ? [...selectedCoordinates] : null,
      bridge: document.documentElement.dataset.atlasSelectedPinBridge || null,
      status: root.atlasSelectedPin?.getStatus?.() || null
    };
  }

  function setExpandedZone(zoneId = '') {
    expandedZoneId = zoneId;
    document.querySelectorAll('#atlasZoneList [data-zone-group]').forEach(group => {
      const open = group.dataset.zoneGroup === zoneId;
      group.classList.toggle('is-expanded', open);
      const button = group.querySelector(':scope > .zone-index-zone');
      const locations = group.querySelector(':scope > .zone-index-locations');
      if (button?.hasAttribute('aria-expanded')) button.setAttribute('aria-expanded', String(open));
      if (locations) locations.hidden = !open;
    });
  }

  function setActiveZone(zoneId, locationId = '') {
    document.querySelectorAll('#atlasZoneList .zone-index-zone[data-zone-id]').forEach(button => {
      const active = button.dataset.zoneId === zoneId;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-current', active ? (locationId ? 'false' : 'page') : 'false');
    });
    document.querySelectorAll('#atlasZoneList .zone-index-location[data-zone-location-id]').forEach(button => {
      const active = Boolean(locationId) && button.dataset.zoneLocationId === locationId;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-current', active ? 'location' : 'false');
    });
  }

  function buildZoneIndex() {
    const list = $('atlasZoneList');
    const records = root.zoneNavigation?.records;
    if (!list || !records) return;
    const available = records.filter(record => !record.locked).length;
    const availability = $('atlasZoneAvailability');
    if (availability) availability.textContent = `${available} / ${records.length} ${t('zoneIndex.available')}`;
    list.innerHTML = records.map(record => {
      const zone = zoneById(record.zoneId);
      if (!zone) return '';
      const locked = Boolean(record.locked);
      const locations = Array.isArray(record.locations) ? record.locations : [];
      const hasLocations = locations.length > 0;
      const distributed = Array.isArray(record.distributedAnchors) ? record.distributedAnchors : [];
      const locationMarkup = hasLocations ? `<div class="zone-index-locations" data-zone-locations-for="${escapeHtml(zone.id)}" hidden>
        <span class="zone-index-branch-label">MAPPED LOCATIONS · ${locations.length}</span>
        ${locations.map((location, index) => `<button class="zone-index-location" type="button" data-zone-id="${escapeHtml(zone.id)}" data-zone-location-id="${escapeHtml(location.id)}">
          <span class="zone-index-location-marker" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
          <span><b>${escapeHtml(location.name)}</b><small>${escapeHtml(location.indexMeta || location.context)}</small></span>
        </button>`).join('')}
        ${distributed.map(item => `<div class="zone-index-distributed"><span aria-hidden="true">◇</span><p><b>${escapeHtml(item.name)}</b><small>${escapeHtml(item.context)}</small></p></div>`).join('')}
      </div>` : '';
      return `<section class="zone-index-group${hasLocations ? ' has-locations' : ''}" data-zone-group="${escapeHtml(zone.id)}">
        <button class="zone-index-zone" type="button" data-zone-id="${escapeHtml(zone.id)}"${hasLocations ? ' aria-expanded="false"' : ''}${locked ? ' disabled aria-disabled="true" data-zone-locked="true"' : ''}>
          <span class="zone-index-number">${escapeHtml(zone.id)}</span>
          <span class="zone-index-copy"><b>${escapeHtml(zone.name)}</b><small>${escapeHtml(zone.subtitle)}</small></span>
          <i aria-hidden="true"></i>
        </button>
        ${locationMarkup}
      </section>`;
    }).join('');
  }

  function hideArtwork() {
    const figure = $('drawerArtwork');
    if (!figure) return;
    figure.hidden = true;
    $('atlasPageShell')?.classList.remove('has-zone-art');
    figure.style.removeProperty('--zone-art-focus');
    const avif = $('drawerArtAvif');
    const webp = $('drawerArtWebp');
    const image = $('drawerArtImage');
    if (avif) avif.removeAttribute('srcset');
    if (webp) webp.removeAttribute('srcset');
    if (image) { image.removeAttribute('src'); image.alt = ''; }
  }

  function renderArtwork(record) {
    if (!record || !root.zoneArt) { hideArtwork(); return; }
    const figure = $('drawerArtwork');
    const avif = $('drawerArtAvif');
    const webp = $('drawerArtWebp');
    const image = $('drawerArtImage');
    if (!figure || !avif || !webp || !image) return;
    avif.srcset = root.zoneArt.toSrcset(record.sources.avif);
    webp.srcset = root.zoneArt.toSrcset(record.sources.webp);
    avif.sizes = webp.sizes = '(max-width: 820px) 100vw, 520px';
    image.src = record.sources.fallback;
    image.alt = record.alt;
    figure.style.setProperty('--zone-art-focus', record.focalPoint || '50% 50%');
    figure.hidden = false;
    $('atlasPageShell')?.classList.add('has-zone-art');
  }

  function renderLocation(location, artwork) {
    const section = $('drawerLocation');
    if (!section || !location) return;
    $('drawerLocationName').textContent = artwork?.landmark || location.name;
    $('drawerLocationContext').textContent = artwork?.locationContext || location.context || 'CANONICAL ATLAS ANCHOR';
    $('drawerLocationRole').textContent = location.role || 'SELECTED LOCATION';
    section.hidden = false;
  }

  function zoneRelation(zone, location, artwork) {
    if (artwork?.relation) return artwork.relation;
    const anchors = Array.isArray(zone.anchors) ? zone.anchors : [];
    const count = anchors.length;
    if (!count) return `${location.name} is the representative Atlas focus for ${zone.name}.`;
    return `${location.name} is the representative Atlas focus for ${zone.name}. The Zone is recorded across ${count} canonical anchor${count === 1 ? '' : 's'}: ${anchors.join('; ')}. This selected location does not stand for the Zone in its entirety.`;
  }

  function renderZoneRecord(zone) {
    const anchors = Array.isArray(zone.anchors) ? zone.anchors : [];
    const keyLocations = Array.isArray(zone.keyLocations) ? zone.keyLocations : [];
    const records = [
      ['DESIGNATION', zone.designation],
      ['CLASSIFICATION', zone.classification],
      ['ACCESS', zone.access],
      ['PRIMARY PRESSURE', zone.primaryPressure],
      [t('drawer.zoneScope'), `${anchors.length} canonical anchors · ${keyLocations.length} key locations`],
      [t('drawer.canonicalAnchors'), anchors.join(' · ')]
    ];
    $('drawerRecord').innerHTML = records.map(([label, value]) => `<div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('');
    $('drawerTags').innerHTML = (zone.tags || []).map(tag => `<article><b>${escapeHtml(tag.name)}</b><small>${escapeHtml(tag.type.toUpperCase())} // ${escapeHtml(tag.effect)}</small></article>`).join('');
    $('drawerVibe').textContent = zone.vibe;
  }

  function renderZoneOverview(zone) {
    const locations = root.zoneNavigation?.locationsForZone(zone.id) || [];
    const distributed = root.zoneNavigation?.distributedForZone(zone.id) || [];
    const artwork = root.zoneArt?.resolveZone(zone.id) || null;
    renderArtwork(artwork);
    $('drawerLocation').hidden = true;
    setActiveZone(zone.id, '');
    $('drawerKicker').textContent = `ZONE ${String(zone.number).padStart(2, '0')} · DISTRIBUTED PRESSURE PROFILE`;
    $('drawerTitle').textContent = zone.name;
    $('drawerCode').textContent = `${zone.code} · ${zone.subtitle.toUpperCase()}`;
    const distributedText = distributed.length
      ? ` A further ${distributed.length} institutional anchor remains distributed and is not represented by a single map point.`
      : '';
    $('drawerIntro').textContent = `${zone.name} is distributed across ${locations.length} mapped campus locations. Select one beneath the Zone in the Atlas Index to inspect its physical anchor.${distributedText}`;
    $('drawerNarrative').textContent = zone.narrativeFunction;
    $('drawerNarrativeSection').hidden = false;
    $('drawerAtmosphereSection').hidden = false;
    renderZoneRecord(zone);
  }

  function renderZone(zone, location) {
    const artwork = root.zoneArt?.resolve(location?.key) || null;
    renderArtwork(artwork);
    renderLocation(location, artwork);
    setActiveZone(zone.id, location?.id || '');

    $('drawerKicker').textContent = `ZONE ${String(zone.number).padStart(2, '0')} · PRESSURE PROFILE`;
    $('drawerTitle').textContent = zone.name;
    $('drawerCode').textContent = `${zone.code} · ${zone.subtitle.toUpperCase()}`;
    $('drawerIntro').textContent = zoneRelation(zone, location, artwork);
    $('drawerNarrative').textContent = zone.narrativeFunction;
    $('drawerNarrativeSection').hidden = false;
    $('drawerAtmosphereSection').hidden = false;

    renderZoneRecord(zone);
  }

  function renderOrientation(feature) {
    hideArtwork();
    $('drawerLocation').hidden = true;
    $('drawerNarrativeSection').hidden = true;
    $('drawerAtmosphereSection').hidden = true;
    setActiveZone('');
    const name = feature?.properties?.name || 'Cartographic reference';
    $('drawerKicker').textContent = t('drawer.orientation');
    $('drawerTitle').textContent = name;
    $('drawerCode').textContent = feature?.properties?.provenance || 'REAL GEOGRAPHY';
    $('drawerIntro').textContent = t('drawer.referenceNote');
    $('drawerRecord').innerHTML = `<div><dt>CATEGORY</dt><dd>${escapeHtml(feature?.properties?.category || feature?.properties?.kind || 'MAP REFERENCE')}</dd></div><div><dt>PROVENANCE</dt><dd>${escapeHtml(feature?.properties?.provenance || 'CURATED GEOGRAPHIC CONTEXT')}</dd></div>`;
    $('drawerTags').innerHTML = '';
    $('drawerVibe').textContent = '';
  }

  function focusLocation(map, location, animated = true) {
    if (!location?.coordinates) return;

    const focusCoordinates = [...location.coordinates];
    const duration = animated && !reduceMotion() ? 920 : 0;
    const selectionSerial = choreographySerial;
    clearPendingReaffirm(map);

    if (window.QuietLedgerAtlasSelectedPinConfig?.focus?.reaffirmBeforeFlight !== false) {
      setSelectionPoint(map, focusCoordinates);
    }

    map.stop();
    map.flyTo({
      center: focusCoordinates,
      zoom: Math.min(root.config?.maxZoom || 11.4, location.zoom || 10.7),
      bearing: 0,
      pitch: 0,
      duration,
      curve: 1.25,
      speed: .9,
      essential: true
    });

    if (window.QuietLedgerAtlasSelectedPinConfig?.focus?.reaffirmAfterFlight !== false) {
      const reaffirm = () => {
        if (selectionSerial !== choreographySerial) return;
        clearPendingReaffirm(map);
        setSelectionPoint(map, focusCoordinates);
      };
      pendingReaffirmMoveEnd = reaffirm;
      map.once?.('moveend', reaffirm);
      pendingReaffirmTimer = window.setTimeout(
        reaffirm,
        Math.max(
          duration + 90,
          window.QuietLedgerAtlasSelectedPinConfig?.focus?.reaffirmDelayMs || 1080
        )
      );
    }
    return duration;
  }

  function focusZoneLocations(map, locations, animated = true) {
    const usable = locations.filter(location => Array.isArray(location.coordinates));
    if (!usable.length) return 0;
    if (usable.length === 1) {
      return focusLocation(map, usable[0], animated);
    }
    const lngs = usable.map(location => location.coordinates[0]);
    const lats = usable.map(location => location.coordinates[1]);
    const compact = matchMedia('(max-width: 1500px)').matches;
    const mobile = matchMedia('(max-width: 820px)').matches;
    map.stop();
    const duration = animated && !reduceMotion() ? 1080 : 0;
    map.fitBounds(
      [[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]],
      {
        padding: mobile
          ? { top: 72, right: 34, bottom: 112, left: 34 }
          : compact
            ? { top: 72, right: 70, bottom: 72, left: 70 }
            : { top: 86, right: 86, bottom: 74, left: 316 },
        maxZoom: 10.18,
        duration,
        bearing: 0,
        pitch: 0,
        essential: true
      }
    );
    return duration;
  }

  function selectZoneOverview(map, zoneId, focus = true) {
    const zone = zoneById(zoneId);
    const locations = root.zoneNavigation?.locationsForZone(zoneId) || [];
    if (!zone || !locations.length) return;
    selectedLocation = null;
    selectedCoordinates = null;
    setSelectionPoint(map, null);
    root.atlasExperience?.clearMarkerCollision?.();
    root.atlasExperience?.setCartouche?.('zone', { zone });
    setExpandedZone(zoneId);
    renderZoneOverview(zone);
    runSelectionChoreography(
      map,
      () => focusZoneLocations(map, locations, true),
      { focus }
    );
  }

  function selectZoneLocation(map, zoneId, locationId, focus = true) {
    const zone = zoneById(zoneId);
    const location = root.zoneNavigation?.resolveLocation(zoneId, locationId);
    if (!zone || !location?.coordinates) return;
    selectedLocation = location;
    selectedCoordinates = [...location.coordinates];
    setSelectionPoint(map, selectedCoordinates);
    root.atlasExperience?.setCartouche?.('location', { zone, location });
    setExpandedZone(zoneId);
    renderZone(zone, location);
    runSelectionChoreography(
      map,
      () => focusLocation(map, location, true),
      { focus }
    );
    if (matchMedia('(max-width: 1500px)').matches) openZoneIndex(false);
  }

  function selectZone(map, zoneId, focus = true) {
    const childLocations = root.zoneNavigation?.locationsForZone(zoneId) || [];
    if (childLocations.length) {
      selectZoneOverview(map, zoneId, focus);
      return;
    }
    setExpandedZone('');
    const zone = zoneById(zoneId);
    const location = root.zoneNavigation?.resolveZone(zoneId);
    if (!zone || !location?.coordinates) return;
    selectedLocation = location;
    selectedCoordinates = [...location.coordinates];
    setSelectionPoint(map, selectedCoordinates);
    root.atlasExperience?.setCartouche?.('location', { zone, location });
    renderZone(zone, location);
    runSelectionChoreography(
      map,
      () => focusLocation(map, location, true),
      { focus }
    );
    if (matchMedia('(max-width: 1500px)').matches) openZoneIndex(false);
  }

  function chooseFeature(map, event) {
    const layers = interactiveLayerIds.filter(id => map.getLayer(id));
    if (!layers.length) return;
    const features = map.queryRenderedFeatures(event.point, { layers });
    const feature = features[0];
    if (!feature) return;

    selectedCoordinates = [event.lngLat.lng, event.lngLat.lat];
    setSelectionPoint(map, selectedCoordinates);
    const zone = zoneById(feature.properties?.zoneId);
    if (zone) {
      selectedLocation = root.zoneNavigation?.resolveFeature(
        feature.properties?.key,
        zone.id,
        feature.properties?.name,
        selectedCoordinates
      );
      if (Array.isArray(selectedLocation?.coordinates)) {
        selectedCoordinates = [...selectedLocation.coordinates];
        setSelectionPoint(map, selectedCoordinates);
      }
      if ((root.zoneNavigation?.locationsForZone(zone.id) || []).length) setExpandedZone(zone.id);
      renderZone(zone, selectedLocation);
      root.atlasExperience?.setCartouche?.('location', { zone, location: selectedLocation });
    } else {
      selectedLocation = null;
      renderOrientation(feature);
      root.atlasExperience?.setCartouche?.('location', {
        zone: { id: 'REF', name: feature.properties?.name || 'MAP REFERENCE' },
        location: { name: feature.properties?.name || 'CARTOGRAPHIC REFERENCE' }
      });
    }
    runSelectionChoreography(map, null, { focus: false });
  }

  function setup(map) {
    installSelectionLayer(map);
    root.atlasExperience?.mount?.();

    if (mounted) {
      if (selectedCoordinates) setSelectionPoint(map, selectedCoordinates);
      return;
    }

    mounted = true;
    buildZoneIndex();
    const compactZoneIndex = matchMedia('(max-width: 1500px)');
    openZoneIndex(!compactZoneIndex.matches);
    compactZoneIndex.addEventListener?.('change', event => openZoneIndex(!event.matches));

    map.on('click', event => chooseFeature(map, event));
    map.on('mousemove', event => {
      const layers = interactiveLayerIds.filter(id => map.getLayer(id));
      if (!layers.length) return;
      const hit = map.queryRenderedFeatures(event.point, { layers }).length > 0;
      document.body.classList.toggle('map-has-target', hit);
    });
    map.on('mouseleave', () => document.body.classList.remove('map-has-target'));
    map.on('moveend', () => {
      if (!selectedCoordinates) return;
      root.atlasExperience?.resolveMarkerCollision?.(
        map,
        selectedCoordinates,
        selectedLocation
      );
    });

    $('atlasZoneList')?.addEventListener('click', event => {
      const locationButton = event.target.closest('[data-zone-location-id]');
      if (locationButton && !locationButton.disabled) {
        selectZoneLocation(map, locationButton.dataset.zoneId, locationButton.dataset.zoneLocationId, true);
        return;
      }
      const zoneButton = event.target.closest('.zone-index-zone[data-zone-id]');
      if (!zoneButton || zoneButton.disabled) return;
      const zoneId = zoneButton.dataset.zoneId;
      const locations = root.zoneNavigation?.locationsForZone(zoneId) || [];
      if (locations.length && expandedZoneId === zoneId) {
        setExpandedZone('');
        return;
      }
      if (locations.length) selectZoneOverview(map, zoneId, true);
      else selectZone(map, zoneId, true);
    });
    $('atlasZoneIndexToggle')?.addEventListener('click', () => {
      const open = $('atlasPageShell')?.classList.contains('zone-index-open');
      openZoneIndex(!open);
    });
    $('atlasZoneIndexClose')?.addEventListener('click', () => openZoneIndex(false));
    $('drawerClose')?.addEventListener('click', () => {
      cancelChoreography(map);
      openDrawer(false);
    });
    $('drawerClear')?.addEventListener('click', () => {
      cancelChoreography(map);
      selectedCoordinates = null;
      selectedLocation = null;
      setSelectionPoint(map, null);
      root.atlasExperience?.clearMarkerCollision?.();
      root.atlasExperience?.setCartouche?.('overview');
      setActiveZone('', '');
      setExpandedZone('');
      openDrawer(false);
    });
    $('drawerFocus')?.addEventListener('click', () => {
      if (!selectedCoordinates) {
        const locations = root.zoneNavigation?.locationsForZone(expandedZoneId) || [];
        if (locations.length) focusZoneLocations(map, locations, true);
        return;
      }
      focusLocation(map, selectedLocation || {
        coordinates: selectedCoordinates,
        zoom: Math.max(map.getZoom(), 10.3)
      }, true);
    });
  }

  window.addEventListener('quietledger:atlas-selected-pin-mounted', () => {
    const map = root.runtime?.map;
    if (!map || !selectedCoordinates) return;
    setSelectionPoint(map, selectedCoordinates);
  });

  root.atlasPage = Object.freeze({
    setup,
    openDrawer,
    openZoneIndex,
    selectZone,
    selectZoneOverview,
    selectZoneLocation,
    repairSelectedPin
  });
})();