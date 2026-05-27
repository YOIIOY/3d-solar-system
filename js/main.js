/* ================================================================
   SOLAR SYSTEM - MAIN
   Three.js scene initialization with post-processing & labels
   ================================================================ */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { initStars }   from './stars.js';
import { initSun }     from './sun.js';
import { initPlanets, animatePlanets } from './planets.js';
import { initOrbits }  from './orbits.js';
import { initSaturnRings } from './rings.js';
import { initMoons, animateMoons } from './moons.js';
import { initControls, updateControls } from './controls.js';
import { initUI, updateUI } from './ui.js';
import { tuneBloom, initEarthAtmosphere, initEarthClouds, initAsteroidBelt, updateEffects } from './effects.js';
import { initDeepSpace } from './deep-space.js';

/* ========== DOM ELEMENTS ========== */
const loadingEl = document.getElementById('loading');
const infoPanel  = document.getElementById('info-panel');

/* ========== SCENE SETUP ========== */
const scene = new THREE.Scene();

/* ========== CAMERA ========== */
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 30, 60);

/* ========== WEBGL RENDERER ========== */
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.9;
document.body.appendChild(renderer.domElement);

/* ========== CSS2D RENDERER (for labels) ========== */
const css2DRenderer = new CSS2DRenderer();
css2DRenderer.setSize(window.innerWidth, window.innerHeight);
css2DRenderer.domElement.style.position = 'absolute';
css2DRenderer.domElement.style.top = '0px';
css2DRenderer.domElement.style.pointerEvents = 'none';
document.body.appendChild(css2DRenderer.domElement);

/* ========== POST-PROCESSING ========== */
const composer = new EffectComposer(renderer);

const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  1.2,   // strength
  0.5,   // radius
  0.3    // threshold (lower = more objects glow)
);
composer.addPass(bloomPass);

/* ========== CONTROLS ========== */
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 5;
controls.maxDistance = 200;
controls.target.set(0, 0, 0);
controls.update();

/* ========== LIGHTING ========== */
const hemiLight = new THREE.HemisphereLight(0x8899cc, 0x334466, 1.0);
scene.add(hemiLight);
const ambientLight = new THREE.AmbientLight(0x999999, 1.0);
scene.add(ambientLight);

/* ========== BACKGROUND ========== */
scene.background = new THREE.Color(0x000000);

/* ========== EXPOSE TO WINDOW (before init functions that need them) ========== */
window.scene         = scene;
window.camera        = camera;
window.renderer      = renderer;
window.controls      = controls;
window.composer      = composer;
window.css2DRenderer = css2DRenderer;
window.bloomPass     = bloomPass;
window.CSS2DObject   = CSS2DObject;

/* ========== STARS & SUN ========== */
initStars(scene);
const { group: sunGroup, light: sunLight } = initSun(scene);
initPlanets(scene);
initOrbits(scene, window.planetData);
initSaturnRings();
initMoons();

/* ---- Effects: atmosphere, clouds, asteroid belt ---- */
initEarthAtmosphere();
initEarthClouds();
initAsteroidBelt(scene);
tuneBloom();

/* ---- Init interaction & UI systems ---- */
initControls();
initUI();
initDeepSpace(scene);

/* ========== ANIMATION LOOP ========== */
const clock = new THREE.Clock();
window.startDate = new Date();
window.simulatedElapsedDays = 0;

function animate() {
  requestAnimationFrame(animate);

  const delta = clock.getDelta();
  const elapsed = clock.getElapsedTime();

  // Update star twinkle
  if (window.stars && window.stars.userData.material) {
    window.stars.userData.material.uniforms.uTime.value = elapsed * (window.timeScale ?? 1.0);
  }

  // Slow sun rotation (visual dynamism)
  if (window.sunGroup) {
    window.sunGroup.rotation.y += delta * 0.02 * (window.timeScale ?? 1.0);
  }

  // Planet orbits and rotations
  animatePlanets(delta, window.timeScale ?? 1.0);

  // Moon orbits
  animateMoons(delta, window.timeScale ?? 1.0);

  // Effects update (clouds, asteroid belt)
  updateEffects(delta, window.timeScale ?? 1.0);

  // Simulated date from Earth rotation count
  const ts = window.timeScale ?? 1.0;
  const earthData = window.planetData.find(d => d.name === 'earth');
  const dateMultiplier = earthData ? earthData.rotationSpeed / (2 * Math.PI) : 0.3183;
  window.simulatedElapsedDays += delta * ts * dateMultiplier;
  const date = new Date(window.startDate.getTime() + window.simulatedElapsedDays * 86400000);
  const simTimeEl = document.getElementById('sim-time');
  if (simTimeEl) simTimeEl.textContent = '\u{1F30D} ' + date.toISOString().slice(0,10);

  // Deep-space nebula follows camera
  if (window.deepSpaceGroup) window.deepSpaceGroup.position.copy(camera.position);

  // Camera animation & keyboard controls
  updateControls(delta);
  controls.update();

  // UI updates (labels, raycaster hover)
  updateUI();

  composer.render();
  css2DRenderer.render(scene, camera);
}

animate();

/* ========== WINDOW RESIZE HANDLER ========== */
window.addEventListener('resize', () => {
  const w = window.innerWidth;
  const h = window.innerHeight;

  camera.aspect = w / h;
  camera.updateProjectionMatrix();

  renderer.setSize(w, h);
  css2DRenderer.setSize(w, h);
  composer.setSize(w, h);
});

/* ========== LOADING SCREEN ========== */
setTimeout(() => {
  loadingEl.classList.add('hidden');
  // Show info panel after loading fades out
  setTimeout(() => {
    infoPanel.style.display = 'block';
  }, 800);
}, 2000);

/* ========== SPEED CONTROL ========== */
const speedSlider = document.getElementById('speed-slider');
const speedValue  = document.getElementById('speed-value');
let isProgrammaticSliderChange = false;
let savedTimeScale = 0.1;
let isPaused = false;

// Non-linear mapping: slider [0,1] -> timeScale slider² (fine control)
//                    slider [1,100] -> timeScale slider (linear)
function sliderToTimeScale(s) {
  if (s <= 1.0) return s * s;
  return s;
}

function timeScaleToSlider(ts) {
  if (ts <= 1.0) return Math.sqrt(ts);
  return ts;
}

// Initialize timeScale from slider
window.timeScale = sliderToTimeScale(parseFloat(speedSlider.value) || 0.1);
speedValue.textContent = window.timeScale.toFixed(2) + 'x';

// ---- Pause toggle ----
const pauseBtn = document.getElementById('pause-btn');

window.togglePause = function() {
  const controls = window.controls;
  if (isPaused) {
    // Resume
    window.timeScale = savedTimeScale;
    isProgrammaticSliderChange = true;
    speedSlider.value = timeScaleToSlider(savedTimeScale);
    speedValue.textContent = savedTimeScale.toFixed(2) + 'x';
    pauseBtn.textContent = '⏯';
    if (controls && window._savedAutoRotate !== undefined) {
      controls.autoRotate = window._savedAutoRotate;
    }
    isPaused = false;
    setTimeout(function(){ isProgrammaticSliderChange = false; }, 50);
  } else {
    // Pause
    savedTimeScale = window.timeScale;
    if (controls) window._savedAutoRotate = controls.autoRotate;
    window.timeScale = 0;
    isProgrammaticSliderChange = true;
    speedSlider.value = 0;
    speedValue.textContent = '0.00x';
    pauseBtn.textContent = '▶';
    if (controls) controls.autoRotate = false;
    isPaused = true;
    setTimeout(function(){ isProgrammaticSliderChange = false; }, 50);
  }
};

pauseBtn.addEventListener('click', function() {
  window.togglePause();
});

// ---- Slider input ----
speedSlider.addEventListener('input', function() {
  if (isProgrammaticSliderChange) return;
  const val = parseFloat(speedSlider.value);
  window.timeScale = sliderToTimeScale(val);
  speedValue.textContent = window.timeScale.toFixed(2) + 'x';

  // Auto-pause at 0
  if (val === 0 && !isPaused) {
    window.togglePause();
  } else if (val > 0 && isPaused) {
    // Auto-resume
    savedTimeScale = window.timeScale;
    isPaused = false;
    pauseBtn.textContent = '⏯';
    if (window.controls && window._savedAutoRotate !== undefined) {
      window.controls.autoRotate = window._savedAutoRotate;
    }
  }
});

// ---- Step buttons ----
document.getElementById('speed-dec-fast').addEventListener('click', function() {
  window.adjustSpeed(-10);
});
document.getElementById('speed-dec').addEventListener('click', function() {
  window.adjustSpeed(-0.1);
});
document.getElementById('speed-inc').addEventListener('click', function() {
  window.adjustSpeed(0.1);
});
document.getElementById('speed-inc-fast').addEventListener('click', function() {
  window.adjustSpeed(10);
});

// ---- Preset buttons ----
document.getElementById('speed-preset-01').addEventListener('click', function() {
  setSpeedPreset(0.1);
});
document.getElementById('speed-preset-10').addEventListener('click', function() {
  setSpeedPreset(10);
});
document.getElementById('speed-preset-50').addEventListener('click', function() {
  setSpeedPreset(50);
});
document.getElementById('speed-preset-100').addEventListener('click', function() {
  setSpeedPreset(100);
});

function setSpeedPreset(ts) {
  if (isPaused) {
    savedTimeScale = ts;
    isPaused = false;
    pauseBtn.textContent = '⏯';
    if (window.controls && window._savedAutoRotate !== undefined) {
      window.controls.autoRotate = window._savedAutoRotate;
    }
  }
  window.timeScale = ts;
  isProgrammaticSliderChange = true;
  speedSlider.value = timeScaleToSlider(ts);
  speedValue.textContent = ts.toFixed(2) + 'x';
  setTimeout(function(){ isProgrammaticSliderChange = false; }, 50);
}

window.adjustSpeed = function(deltaSlider) {
  const currentSlider = parseFloat(speedSlider.value) || 0;
  let newSlider = currentSlider + deltaSlider;
  newSlider = Math.max(0, Math.min(100, newSlider));
  if (isPaused && newSlider > 0) {
    savedTimeScale = sliderToTimeScale(newSlider);
    isPaused = false;
    pauseBtn.textContent = '⏯';
    if (window.controls && window._savedAutoRotate !== undefined) {
      window.controls.autoRotate = window._savedAutoRotate;
    }
  }
  window.timeScale = sliderToTimeScale(newSlider);
  isProgrammaticSliderChange = true;
  speedSlider.value = newSlider;
  speedValue.textContent = window.timeScale.toFixed(2) + 'x';
  setTimeout(function(){ isProgrammaticSliderChange = false; }, 50);
};

