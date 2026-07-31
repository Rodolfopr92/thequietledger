(() => {
  'use strict';

  const root = window.QuietLedger = window.QuietLedger || {};
  const { clamp, lerp } = root.utils;

  const normalizeAngle = angle => ((angle + 540) % 360) - 180;

  const shortestAngle = (from, to) => {
    const delta = normalizeAngle(to - from);
    return from + delta;
  };

  function setup(map, mapRoot) {
    const compass = document.querySelector('.compass-rose');
    if (!compass || !mapRoot) return () => {};

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const state = {
      pointerTracking: false,
      cursorAbsoluteAngle: 0,
      pointerRelativeAngle: 0,
      pointerX: 0,
      pointerY: 0,
      dragX: 0,
      dragY: 0,
      dragAngle: 0,
      zoomScale: 1,
      zoomAngle: 0,
      bearingAngle: -(map.getBearing?.() || 0),
      currentX: 0,
      currentY: 0,
      currentAngle: 0,
      currentBearing: -(map.getBearing?.() || 0),
      currentScale: 1,
      dragMotionActive: false,
      lastCenter: null,
      lastZoom: map.getZoom(),
      frame: 0,
      lastFrameTime: 0
    };

    const setVariables = () => {
      compass.style.setProperty('--compass-x', `${state.currentX.toFixed(3)}px`);
      compass.style.setProperty('--compass-y', `${state.currentY.toFixed(3)}px`);
      compass.style.setProperty('--compass-angle', `${state.currentAngle.toFixed(3)}deg`);
      compass.style.setProperty('--compass-bearing', `${state.currentBearing.toFixed(3)}deg`);
      compass.style.setProperty('--compass-scale', state.currentScale.toFixed(4));
      compass.classList.toggle('is-cursor-tracking', state.pointerTracking);
    };

    const reset = () => {
      const bearing = -(map.getBearing?.() || 0);
      Object.assign(state, {
        pointerTracking: false,
        cursorAbsoluteAngle: 0,
        pointerRelativeAngle: 0,
        pointerX: 0,
        pointerY: 0,
        dragX: 0,
        dragY: 0,
        dragAngle: 0,
        zoomScale: 1,
        zoomAngle: 0,
        bearingAngle: bearing,
        currentX: 0,
        currentY: 0,
        currentAngle: 0,
        currentBearing: bearing,
        currentScale: 1,
        dragMotionActive: false,
        lastCenter: null,
        lastZoom: map.getZoom(),
        lastFrameTime: 0
      });
      setVariables();
      compass.classList.remove('is-reacting');
    };

    const targetValues = () => {
      const pointerWeight = state.dragMotionActive ? .42 : 1;
      const cursorAngle = state.pointerTracking
        ? state.pointerRelativeAngle
        : state.dragAngle + state.zoomAngle;

      return {
        x: state.pointerX * pointerWeight + state.dragX,
        y: state.pointerY * pointerWeight + state.dragY,
        angle: cursorAngle,
        bearing: state.bearingAngle,
        scale: state.zoomScale
      };
    };

    const damping = (response, deltaSeconds) => 1 - Math.exp(-response * deltaSeconds);

    const draw = timestamp => {
      state.frame = 0;
      if (reduceMotion.matches) {
        reset();
        return;
      }

      const now = Number.isFinite(timestamp) ? timestamp : performance.now();
      const deltaSeconds = state.lastFrameTime
        ? Math.min(Math.max((now - state.lastFrameTime) / 1000, 1 / 240), .05)
        : 1 / 60;
      state.lastFrameTime = now;

      const target = targetValues();
      const positionEase = damping(state.pointerTracking ? 7.4 : 5.2, deltaSeconds);
      const angleEase = damping(state.pointerTracking ? 5.7 : 4.4, deltaSeconds);
      const bearingEase = damping(5.0, deltaSeconds);
      const scaleEase = damping(6.5, deltaSeconds);

      state.currentX = lerp(state.currentX, target.x, positionEase);
      state.currentY = lerp(state.currentY, target.y, positionEase);

      const angleTarget = shortestAngle(state.currentAngle, target.angle);
      state.currentAngle = lerp(state.currentAngle, angleTarget, angleEase);

      const bearingTarget = shortestAngle(state.currentBearing, target.bearing);
      state.currentBearing = lerp(state.currentBearing, bearingTarget, bearingEase);
      state.currentScale = lerp(state.currentScale, target.scale, scaleEase);
      setVariables();

      const reaction = Math.abs(state.currentX) + Math.abs(state.currentY)
        + Math.abs(normalizeAngle(state.currentAngle))
        + Math.abs((state.currentScale - 1) * 80);
      compass.classList.toggle('is-reacting', state.pointerTracking || reaction > .28);

      const unsettled = Math.abs(state.currentX - target.x) + Math.abs(state.currentY - target.y)
        + Math.abs(state.currentAngle - angleTarget)
        + Math.abs(state.currentBearing - bearingTarget)
        + Math.abs(state.currentScale - target.scale) * 100;

      if (unsettled > .018) state.frame = requestAnimationFrame(draw);
      else {
        state.lastFrameTime = 0;
        if (!state.pointerTracking) compass.classList.remove('is-reacting');
      }
    };

    const schedule = () => {
      if (!reduceMotion.matches && !state.frame) {
        state.lastFrameTime = 0;
        state.frame = requestAnimationFrame(draw);
      }
    };

    const onPointerMove = event => {
      if (event.pointerType === 'touch' || reduceMotion.matches) return;

      const compassRect = compass.getBoundingClientRect();
      const mapRect = mapRoot.getBoundingClientRect();
      if (!compassRect.width || !compassRect.height || !mapRect.width || !mapRect.height) return;

      const centerX = compassRect.left + compassRect.width / 2;
      const centerY = compassRect.top + compassRect.height / 2;
      const dx = event.clientX - centerX;
      const dy = event.clientY - centerY;
      const distance = Math.hypot(dx, dy);

      // The north needle points directly toward the cursor. At the tiny central
      // dead-zone, retain the previous heading to avoid jitter.
      if (distance > 9) {
        state.cursorAbsoluteAngle = normalizeAngle(Math.atan2(dy, dx) * 180 / Math.PI + 90);
        state.pointerRelativeAngle = normalizeAngle(state.cursorAbsoluteAngle - state.bearingAngle);
        state.pointerTracking = true;
      }

      // A sub-pixel instrument response keeps the compass alive without moving
      // its anchor or compromising the exact heading.
      state.pointerX = clamp(dx / Math.max(mapRect.width, 1) * 2.2, -1.1, 1.1);
      state.pointerY = clamp(dy / Math.max(mapRect.height, 1) * 1.8, -.9, .9);
      schedule();
    };

    const onPointerLeave = () => {
      state.pointerTracking = false;
      state.pointerRelativeAngle = 0;
      state.pointerX = 0;
      state.pointerY = 0;
      schedule();
    };

    const onDragStart = () => {
      state.dragMotionActive = true;
      state.lastCenter = map.getCenter();
      schedule();
    };

    const onMove = () => {
      if (!state.dragMotionActive || reduceMotion.matches) return;
      const center = map.getCenter();
      const previous = state.lastCenter;
      state.lastCenter = center;
      if (!previous) return;
      const deltaLng = center.lng - previous.lng;
      const deltaLat = center.lat - previous.lat;
      state.dragX = clamp(deltaLng * 820, -2.8, 2.8);
      state.dragY = clamp(deltaLat * 1020, -2.4, 2.4);
      state.dragAngle = clamp(deltaLng * 580, -1.7, 1.7);
      schedule();
    };

    const onMoveEnd = () => {
      state.dragMotionActive = false;
      state.lastCenter = null;
      state.dragX = 0;
      state.dragY = 0;
      state.dragAngle = 0;
      schedule();
    };

    const onZoomStart = () => {
      state.lastZoom = map.getZoom();
      compass.classList.add('is-reacting');
    };

    const onZoom = () => {
      if (reduceMotion.matches) return;
      const zoom = map.getZoom();
      const velocity = zoom - state.lastZoom;
      state.lastZoom = zoom;
      state.zoomScale = clamp(1 - velocity * .16, .975, 1.028);
      state.zoomAngle = clamp(-velocity * 10, -2.2, 2.2);
      schedule();
    };

    const onZoomEnd = () => {
      state.zoomScale = 1;
      state.zoomAngle = 0;
      schedule();
    };

    const onRotate = () => {
      state.bearingAngle = -(map.getBearing?.() || 0);
      if (state.pointerTracking) {
        state.pointerRelativeAngle = normalizeAngle(state.cursorAbsoluteAngle - state.bearingAngle);
      }
      compass.classList.add('is-reacting');
      schedule();
    };

    const onRotateEnd = () => {
      if (!state.pointerTracking) compass.classList.remove('is-reacting');
      schedule();
    };

    const onMotionPreferenceChange = () => {
      if (state.frame) cancelAnimationFrame(state.frame);
      state.frame = 0;
      reset();
      if (!reduceMotion.matches) schedule();
    };

    mapRoot.addEventListener('pointermove', onPointerMove, { passive: true });
    mapRoot.addEventListener('pointerleave', onPointerLeave);
    map.on('dragstart', onDragStart);
    map.on('move', onMove);
    map.on('moveend', onMoveEnd);
    map.on('zoomstart', onZoomStart);
    map.on('zoom', onZoom);
    map.on('zoomend', onZoomEnd);
    map.on('rotate', onRotate);
    map.on('rotateend', onRotateEnd);

    if (typeof reduceMotion.addEventListener === 'function') reduceMotion.addEventListener('change', onMotionPreferenceChange);
    else reduceMotion.addListener(onMotionPreferenceChange);

    reset();

    return () => {
      if (state.frame) cancelAnimationFrame(state.frame);
      mapRoot.removeEventListener('pointermove', onPointerMove);
      mapRoot.removeEventListener('pointerleave', onPointerLeave);
      map.off('dragstart', onDragStart);
      map.off('move', onMove);
      map.off('moveend', onMoveEnd);
      map.off('zoomstart', onZoomStart);
      map.off('zoom', onZoom);
      map.off('zoomend', onZoomEnd);
      map.off('rotate', onRotate);
      map.off('rotateend', onRotateEnd);
      if (typeof reduceMotion.removeEventListener === 'function') reduceMotion.removeEventListener('change', onMotionPreferenceChange);
      else reduceMotion.removeListener(onMotionPreferenceChange);
    };
  }

  root.compass = Object.freeze({ setup });
})();
