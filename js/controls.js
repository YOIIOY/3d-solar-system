/* ================================================================
   SOLAR SYSTEM - CONTROLS
   Enhanced OrbitControls + keyboard shortcuts + camera animation
   ================================================================ */

import * as THREE from 'three';

/* ================================================================
   STATE
   ================================================================ */
let focusAnimation = null;

const defaultTarget    = new THREE.Vector3(0, 0, 0);
const defaultCameraPos = new THREE.Vector3(0, 30, 60);

/* ================================================================
   CONFIG
   ================================================================ */
const controlsConfig = {
  autoRotate:       true,
  autoRotateSpeed:  0.3,
  minDistance:      5,
  maxDistance:      200,
  enableDamping:    true,
  dampingFactor:    0.08,
};

/* ================================================================
   HELPERS — focus a planet by data index (0-7)
   ================================================================ */
function focusPlanetByIndex(index) {
  focusAnimation = null;  // Clear old animation to prevent lockup

  const planetData = window.planetData;
  const planets    = window.planets;
  if (!planetData || !planets || index < 0 || index >= planetData.length) return;

  const name   = planetData[index].name;
  const planet = planets[name];
  if (!planet || !planet.mesh) return;

  // Mark as selected so info panel & F key know which planet is active
  window.selectedPlanet = name;
  window._focusedPlanetName = name;

  const worldPos = new THREE.Vector3();
  planet.mesh.getWorldPosition(worldPos);

  const size = planet.mesh.geometry.parameters.radius || 1;
  const dist = size * 8 + 4;
  const camPos = worldPos.clone().add(
    new THREE.Vector3(dist * 0.55, dist * 0.45, dist * 0.55)
  );

  focusAnimation = { target: worldPos.clone(), cameraPos: camPos };

  // Also update info panel (ui.js will handle this via selectedPlanet change)
  if (typeof window.showPlanetInfo === 'function') {
    window.showPlanetInfo(name);
  }
}

/* ================================================================
   KEYBOARD HANDLER
   ================================================================ */
function onKeyDown(event) {
  // Don't capture when user is typing in an input
  if (event.target.tagName === 'INPUT') return;

  const controls = window.controls;
  const camera   = window.camera;
  if (!controls || !camera) return;

  switch (event.key.toLowerCase()) {

    /* ---- R: reset view ---- */
    case 'r':
      window._focusedPlanetName = null;
      focusAnimation = {
        target:    defaultTarget.clone(),
        cameraPos: defaultCameraPos.clone(),
      };
      break;

    /* ---- F: focus selected planet ---- */
    case 'f':
      if (window.selectedPlanet) {
        const planet = window.planets && window.planets[window.selectedPlanet];
        if (planet && planet.mesh) {
          const worldPos = new THREE.Vector3();
          planet.mesh.getWorldPosition(worldPos);
          const size = planet.mesh.geometry.parameters.radius || 1;
          const dist = size * 8 + 4;
          const camPos = worldPos.clone().add(
            new THREE.Vector3(dist * 0.55, dist * 0.45, dist * 0.55)
          );
          focusAnimation = { target: worldPos.clone(), cameraPos: camPos };
        }
      }
      break;

    /* ---- Space: toggle pause ---- */
    case ' ':
      event.preventDefault();
      if (typeof window.togglePause === 'function') {
        window.togglePause();
      }
      break;

    /* ---- A: toggle auto-rotate ---- */
    case 'a':
      controls.autoRotate = !controls.autoRotate;
      controlsConfig.autoRotate = controls.autoRotate;
      break;

    /* ---- 1-8: fly to corresponding planet ---- */
    case '1': focusPlanetByIndex(0); break;
    case '2': focusPlanetByIndex(1); break;
    case '3': focusPlanetByIndex(2); break;
    case '4': focusPlanetByIndex(3); break;
    case '5': focusPlanetByIndex(4); break;
    case '6': focusPlanetByIndex(5); break;
    case '7': focusPlanetByIndex(6); break;
    case '8': focusPlanetByIndex(7); break;

    /* ---- +/-: adjust time scale ---- */
    case '=':
    case '+':
      adjustTimeScale(0.1);
      break;
    case '-':
      adjustTimeScale(-0.1);
      break;
  }
}

function adjustTimeScale(delta) {
  const slider = document.getElementById('speed-slider');
  if (!slider) return;

  let val = parseFloat(slider.value) + delta;
  val = Math.max(0, Math.min(100, val));
  val = Math.round(val * 10) / 10;
  slider.value = val;
  slider.dispatchEvent(new Event('input', { bubbles: true }));
}

/* ================================================================
   PUBLIC FOCUS (called by ui.js on double-click / click)
   ================================================================ */
export function focusOnObject(worldPos, size) {
  focusAnimation = null;
  const dist = size * 8 + 4;
  const camPos = worldPos.clone().add(
    new THREE.Vector3(dist * 0.55, dist * 0.45, dist * 0.55)
  );
  focusAnimation = { target: worldPos.clone(), cameraPos: camPos };
}

/* ================================================================
   PER-FRAME UPDATE (called by main.js)
   ================================================================ */
export function updateControls(delta) {
  const controls = window.controls;
  const camera   = window.camera;
  if (!controls || !camera) return;

  const ts = window.timeScale ?? 1.0;

  // ---- Layer 1: Static fly-to (R key reset, planet click) ----
  if (focusAnimation && focusAnimation.cameraPos) {
    // Check isDragging — abandon animation if user intervenes
    if (window._isDragging) {
      focusAnimation = null;
    } else {
      const t = Math.min(5.0 * delta, 0.25);
      controls.target.lerp(focusAnimation.target, t);
      camera.position.lerp(focusAnimation.cameraPos, t);

      if (controls.target.distanceTo(focusAnimation.target) < 0.5 &&
          camera.position.distanceTo(focusAnimation.cameraPos) < 0.5) {
        controls.target.copy(focusAnimation.target);
        camera.position.copy(focusAnimation.cameraPos);
        focusAnimation = null;
      }
    }
  }

  // ---- Layer 2: Continuous tracking (focused planet follows) ----
  if (!focusAnimation && window._focusedPlanetName) {
    const planet = window.planets && window.planets[window._focusedPlanetName];
    if (planet && planet.mesh) {
      const worldPos = new THREE.Vector3();
      planet.mesh.getWorldPosition(worldPos);
      const offset = camera.position.clone().sub(controls.target);
      const t = Math.min(5.0 * delta * ts, 1.0);
      controls.target.lerp(worldPos, t);
      camera.position.copy(controls.target).add(offset);
      // Overshoot protection: clamp camera position within far plane
      const far = camera.far || 1000;
      if (camera.position.length() > far * 0.9) {
        camera.position.normalize().multiplyScalar(far * 0.5);
      }
    }
  }
}

/* ================================================================
   INIT
   ================================================================ */
export function initControls() {
  const controls = window.controls;
  if (!controls) {
    console.warn('[controls] window.controls not found — abort');
    return;
  }

  /* ---- apply config ---- */
  controls.enableDamping    = controlsConfig.enableDamping;
  controls.dampingFactor    = controlsConfig.dampingFactor;
  controls.minDistance      = controlsConfig.minDistance;
  controls.maxDistance      = controlsConfig.maxDistance;
  controls.maxPolarAngle    = Math.PI;
  controls.minPolarAngle    = 0;
  controls.autoRotate       = controlsConfig.autoRotate;
  controls.autoRotateSpeed  = controlsConfig.autoRotateSpeed;
  controls.target.set(0, 0, 0);
  controls.update();

  /* ---- keyboard listener ---- */
  window.addEventListener('keydown', onKeyDown);

  /* ---- focused planet tracking ---- */
  window._focusedPlanetName = null;

  /* ---- drag tracking ---- */
  var renderer = window.renderer;
  if (renderer && renderer.domElement) {
    renderer.domElement.addEventListener('mousedown', function() { window._isDragging = true; });
    window.addEventListener('mouseup', function() { setTimeout(function(){ window._isDragging = false; }, 200); });
  }

  /* ---- expose ---- */
  window.controlsConfig = controlsConfig;
  window.focusOnObject  = focusOnObject;
  window.focusPlanetByIndex = focusPlanetByIndex;
  window.focusSun = function() {
    focusAnimation = null;
    window.selectedPlanet = 'sun';
    window._focusedPlanetName = 'sun';

    const dist = 25;
    const camPos = new THREE.Vector3(dist * 0.55, dist * 0.45, dist * 0.55);

    focusAnimation = { target: new THREE.Vector3(0, 0, 0), cameraPos: camPos };

    if (typeof window.showPlanetInfo === 'function') {
      window.showPlanetInfo('sun');
    }
  };

  console.log('[controls] Enhanced controls initialized');
}
