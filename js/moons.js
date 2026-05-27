/* ================================================================
   SOLAR SYSTEM — MOONS
   Earth moon + Jupiter Galilean moons + Saturn's Titan
   Pivot-based orbital system attached to planet pivots
   ================================================================ */

import * as THREE from 'three';

/* ================================================================
   MOON DATA
   ================================================================ */
const moonData = [
  // Earth's Moon
  { name: 'luna', planetKey: 'earth', distance: 2.5, size: 0.27, color: '#c0c0c0', speed: 3.0, rotationSpeed: 1.0 },
  // Jupiter Galilean moons (innermost fastest)
  { name: 'io', planetKey: 'jupiter', distance: 5.5, size: 0.22, color: '#e8c830', speed: 4.5, rotationSpeed: 1.5 },
  { name: 'europa', planetKey: 'jupiter', distance: 6.5, size: 0.20, color: '#e8e8f0', speed: 3.5, rotationSpeed: 1.2 },
  { name: 'ganymede', planetKey: 'jupiter', distance: 7.8, size: 0.28, color: '#a0a0a8', speed: 2.8, rotationSpeed: 0.8 },
  { name: 'callisto', planetKey: 'jupiter', distance: 9.0, size: 0.26, color: '#606068', speed: 2.2, rotationSpeed: 0.6 },
  // Saturn's Titan
  { name: 'titan', planetKey: 'saturn', distance: 5.0, size: 0.25, color: '#d4a050', speed: 2.0, rotationSpeed: 0.9 },
];

/* ================================================================
   HELPER: Add noise to Canvas texture
   ================================================================ */
function addNoise(ctx, w, h, amount = 8) {
  const imageData = ctx.getImageData(0, 0, w, h);
  const pixels = imageData.data;
  for (let i = 0; i < pixels.length; i += 4) {
    const n = (Math.random() - 0.5) * amount;
    pixels[i]     = Math.min(255, Math.max(0, pixels[i] + n));
    pixels[i + 1] = Math.min(255, Math.max(0, pixels[i + 1] + n));
    pixels[i + 2] = Math.min(255, Math.max(0, pixels[i + 2] + n));
  }
  ctx.putImageData(imageData, 0, 0);
}

/* ================================================================
   TEXTURE: Luna — gray with craters, brighter than Mercury
   ================================================================ */
function createLunaTexture(w = 256, h = 128) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Light gray base
  ctx.fillStyle = '#c8c4bc';
  ctx.fillRect(0, 0, w, h);

  // Surface variation patches
  for (let i = 0; i < 40; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 10 + Math.random() * 25;
    const shade = 160 + Math.random() * 50;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(${shade},${shade * 0.97},${shade * 0.93},0.3)`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Craters
  for (let i = 0; i < 60; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 2 + Math.random() * 8;
    const rim = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, r * 1.2);
    rim.addColorStop(0, 'rgba(90,85,80,0.5)');
    rim.addColorStop(0.5, 'rgba(210,205,195,0.4)');
    rim.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rim;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  addNoise(ctx, w, h, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ================================================================
   TEXTURE: Io — bright yellow with dark volcanic spots
   ================================================================ */
function createIoTexture(w = 256, h = 128) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Bright yellow base
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0.0, '#e8c830');
  base.addColorStop(0.3, '#f0d840');
  base.addColorStop(0.5, '#f5dc48');
  base.addColorStop(0.7, '#f0d840');
  base.addColorStop(1.0, '#e8c830');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Dark volcanic spots
  for (let i = 0; i < 35; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 3 + Math.random() * 15;
    const spot = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    spot.addColorStop(0, 'rgba(80,40,10,0.7)');
    spot.addColorStop(0.4, 'rgba(100,50,15,0.4)');
    spot.addColorStop(0.7, 'rgba(180,120,30,0.2)');
    spot.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = spot;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.8, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bright sulfur patches
  for (let i = 0; i < 20; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 5 + Math.random() * 12;
    ctx.fillStyle = `rgba(255,240,100,0.2)`;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  addNoise(ctx, w, h, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ================================================================
   TEXTURE: Europa — white ice with dark crack lines
   ================================================================ */
function createEuropaTexture(w = 256, h = 128) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // White ice base
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0.0, '#e0e0e8');
  base.addColorStop(0.3, '#e8e8f0');
  base.addColorStop(0.5, '#f0f0f5');
  base.addColorStop(0.7, '#e8e8f0');
  base.addColorStop(1.0, '#e0e0e8');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Subtle surface variation
  for (let i = 0; i < 30; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 15 + Math.random() * 40;
    ctx.fillStyle = `rgba(210,210,225,0.15)`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.6, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ice crack lines (dark linear features)
  for (let i = 0; i < 25; i++) {
    ctx.beginPath();
    const startX = Math.random() * w;
    const startY = Math.random() * h;
    ctx.moveTo(startX, startY);
    let cx = startX;
    let cy = startY;
    const segments = 5 + Math.floor(Math.random() * 12);
    for (let j = 0; j < segments; j++) {
      cx += (Math.random() - 0.5) * 60;
      cy += (Math.random() - 0.5) * 40;
      ctx.lineTo(
        Math.max(0, Math.min(w, cx)),
        Math.max(0, Math.min(h, cy))
      );
    }
    ctx.strokeStyle = `rgba(60,50,40,${0.15 + Math.random() * 0.3})`;
    ctx.lineWidth = 0.5 + Math.random() * 2;
    ctx.stroke();
  }

  addNoise(ctx, w, h, 3);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ================================================================
   TEXTURE: Ganymede — gray with bright patches and light craters
   ================================================================ */
function createGanymedeTexture(w = 256, h = 128) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Medium gray base
  ctx.fillStyle = '#a0a0a8';
  ctx.fillRect(0, 0, w, h);

  // Bright patches (grooved terrain)
  for (let i = 0; i < 25; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const rx = 15 + Math.random() * 45;
    const ry = 10 + Math.random() * 25;
    ctx.fillStyle = `rgba(190,190,198,0.25)`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, Math.random() * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Darker patches (older terrain)
  for (let i = 0; i < 20; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 10 + Math.random() * 30;
    ctx.fillStyle = `rgba(80,80,88,0.2)`;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Craters
  for (let i = 0; i < 40; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 2 + Math.random() * 6;
    const crater = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 1.2);
    crater.addColorStop(0, 'rgba(50,50,55,0.5)');
    crater.addColorStop(0.6, 'rgba(170,170,178,0.3)');
    crater.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = crater;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  addNoise(ctx, w, h, 5);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ================================================================
   TEXTURE: Callisto — dark gray with heavy cratering
   ================================================================ */
function createCallistoTexture(w = 256, h = 128) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Dark gray base
  ctx.fillStyle = '#606068';
  ctx.fillRect(0, 0, w, h);

  // Surface variation
  for (let i = 0; i < 30; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 10 + Math.random() * 30;
    const shade = 70 + Math.random() * 40;
    ctx.fillStyle = `rgba(${shade},${shade},${shade + 5},0.2)`;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Heavy cratering
  for (let i = 0; i < 90; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 1.5 + Math.random() * 7;
    const crater = ctx.createRadialGradient(cx, cy, r * 0.4, cx, cy, r * 1.2);
    crater.addColorStop(0, 'rgba(30,30,35,0.6)');
    crater.addColorStop(0.5, 'rgba(120,120,128,0.3)');
    crater.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = crater;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Brighter ray craters
  for (let i = 0; i < 10; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 3 + Math.random() * 5;
    const ray = ctx.createRadialGradient(cx, cy, r * 0.3, cx, cy, r * 2);
    ray.addColorStop(0, 'rgba(160,160,170,0.7)');
    ray.addColorStop(0.4, 'rgba(140,140,150,0.3)');
    ray.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = ray;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  addNoise(ctx, w, h, 8);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ================================================================
   TEXTURE: Titan — orange hazy, uniform like a darker Venus
   ================================================================ */
function createTitanTexture(w = 256, h = 128) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Orange haze base
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0.0, '#c89040');
  base.addColorStop(0.3, '#d4a050');
  base.addColorStop(0.5, '#d8a858');
  base.addColorStop(0.7, '#d4a050');
  base.addColorStop(1.0, '#c89040');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Hazy bands
  for (let y = 0; y < h; y += 8 + Math.random() * 10) {
    ctx.fillStyle = `rgba(220,180,100,${0.03 + Math.random() * 0.07})`;
    ctx.fillRect(0, y, w, 3 + Math.random() * 6);
  }

  // Darker haze patches
  for (let i = 0; i < 20; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const rx = 20 + Math.random() * 50;
    const ry = 6 + Math.random() * 15;
    ctx.fillStyle = `rgba(160,110,40,0.12)`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, Math.random() * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  addNoise(ctx, w, h, 5);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ================================================================
   TEXTURE GENERATOR MAP
   ================================================================ */
const textureBuilders = {
  luna:     createLunaTexture,
  io:       createIoTexture,
  europa:   createEuropaTexture,
  ganymede: createGanymedeTexture,
  callisto: createCallistoTexture,
  titan:    createTitanTexture,
};

/* ================================================================
   MOON TEXTURE PATHS
   ================================================================ */
const moonTexturePaths = { luna: 'textures/2k_moon.jpg' };

/* ================================================================
   INIT MOONS
   ================================================================ */
export function initMoons() {
  const moons = [];

  for (const data of moonData) {
    const planet = window.planets && window.planets[data.planetKey];
    if (!planet) {
      console.warn('[moons] Planet %s not found — skipping moon %s', data.planetKey, data.name);
      continue;
    }

    // Look up the planet's orbitRadius from window.planetData
    const planetCfg = (window.planetData || []).find(p => p.name === data.planetKey);
    if (!planetCfg) {
      console.warn('[moons] Planet config for %s not found — skipping moon %s', data.planetKey, data.name);
      continue;
    }

    // Create texture
    const builder = textureBuilders[data.name];
    const texture = builder ? builder() : null;

    const material = new THREE.MeshPhongMaterial({
      map: texture,
      specular: 0x111111,
      shininess: 5,
      emissive: 0x222222,
      emissiveIntensity: 0.2,
    });
    if (texture) texture.colorSpace = THREE.SRGBColorSpace;

    // Try loading real texture for moons that have one
    if (moonTexturePaths[data.name]) {
      const loader = new THREE.TextureLoader();
      loader.load(
        moonTexturePaths[data.name],
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          material.map = tex;
          material.needsUpdate = true;
        },
        undefined,
        () => { console.warn('[moons] Failed to load %s texture, using procedural fallback', data.name); }
      );
    }

    // Sphere mesh for the moon
    const geometry = new THREE.SphereGeometry(data.size, 32, 16);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = data.name;
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    // Position at orbital distance
    mesh.position.set(data.distance, 0, 0);

    // Moon pivot — placed at planet's position within planet's pivot
    const pivot = new THREE.Group();
    pivot.name = data.name + '_pivot';
    pivot.add(mesh);

    // Position moon pivot at same offset as planet mesh inside planet's pivot
    pivot.position.set(planetCfg.orbitRadius, 0, 0);

    // Random starting angle
    pivot.rotation.y = Math.random() * Math.PI * 2;

    // Add moon pivot to planet's pivot (follows planet)
    planet.pivot.add(pivot);

    moons.push({ pivot, mesh, data });
  }

  // Expose to window
  window.moons = moons;
  window.moonData = moonData;

  console.log('[moons] %d moons created around %d planets',
    moons.length,
    new Set(moons.map(m => m.data.planetKey)).size
  );
}

/* ================================================================
   ANIMATION
   ================================================================ */
export function animateMoons(delta, timeScale) {
  const ts = timeScale ?? 1.0;
  const moons = window.moons;
  if (!moons) return;

  for (const moon of moons) {
    moon.pivot.rotation.y += moon.data.speed * delta * ts;
    if (moon.mesh && moon.data.rotationSpeed) {
      moon.mesh.rotation.y += moon.data.rotationSpeed * delta * ts;
    }
  }
}
