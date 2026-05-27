/* ================================================================
   SOLAR SYSTEM - SUN
   Procedural textured sphere + multi-layer corona + particle corona
   ================================================================ */

import * as THREE from 'three';

/* ================================================================
   CANVAS TEXTURE HELPERS
   ================================================================ */

/**
 * Generate a procedural sun surface texture.
 * Orange-yellow base with dark sunspot-like patches and bright active regions.
 */
function createSunTexture(size = 2048) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const half = size / 2;

  /* --- base radial gradient --- */
  const base = ctx.createRadialGradient(half, half, 0, half, half, half);
  base.addColorStop(0.0, '#fffa90');
  base.addColorStop(0.25, '#ffe040');
  base.addColorStop(0.5, '#ffa800');
  base.addColorStop(0.75, '#ee6600');
  base.addColorStop(0.9, '#cc3300');
  base.addColorStop(1.0, '#991100');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  /* --- large-scale granulation (horizontal elongated cells) --- */
  for (let i = 0; i < 150; i++) {
    const cx = Math.random() * size;
    const cy = Math.random() * size;
    const rx = 20 + Math.random() * 120;
    const ry = rx * (0.3 + Math.random() * 0.5); // flattened vertically
    const alpha = 0.02 + Math.random() * 0.08;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.random() * Math.PI * 0.15 - Math.PI * 0.075);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    if (Math.random() < 0.55) {
      // bright cell
      g.addColorStop(0, `rgba(255,240,180,${alpha})`);
    } else {
      // dark cell
      g.addColorStop(0, `rgba(80,20,0,${alpha * 1.5})`);
    }
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* --- medium-scale spots / active regions --- */
  for (let i = 0; i < 250; i++) {
    const cx = Math.random() * size;
    const cy = Math.random() * size;
    const r = 8 + Math.random() * 50;
    const alpha = 0.03 + Math.random() * 0.12;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    if (Math.random() < 0.45) {
      // darker sunspot-like
      g.addColorStop(0, `rgba(40,10,0,${alpha * 2})`);
    } else {
      // brighter facula
      g.addColorStop(0, `rgba(255,250,200,${alpha})`);
    }
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  /* --- multi-scale fine-grain noise overlay --- */
  const imageData = ctx.getImageData(0, 0, size, size);
  const pixels = imageData.data;
  // Pass 1: medium-scale noise (cell-level variation)
  for (let i = 0; i < pixels.length; i += 4) {
    const noise = (Math.random() - 0.5) * 24;
    pixels[i]     = Math.min(255, Math.max(0, pixels[i] + noise));
    pixels[i + 1] = Math.min(255, Math.max(0, pixels[i + 1] + noise * 0.8));
    pixels[i + 2] = Math.min(255, Math.max(0, pixels[i + 2] + noise * 0.4));
  }
  // Pass 2: fine-scale noise (sub-pixel grain)
  for (let i = 0; i < pixels.length; i += 4) {
    const fineNoise = (Math.random() - 0.5) * 10;
    pixels[i]     = Math.min(255, Math.max(0, pixels[i] + fineNoise));
    pixels[i + 1] = Math.min(255, Math.max(0, pixels[i + 1] + fineNoise * 0.9));
    pixels[i + 2] = Math.min(255, Math.max(0, pixels[i + 2] + fineNoise * 0.5));
  }
  ctx.putImageData(imageData, 0, 0);

  /* --- limb darkening (darker edge) --- */
  const limb = ctx.createRadialGradient(half, half, half * 0.82, half, half, half);
  limb.addColorStop(0, 'rgba(0,0,0,0)');
  limb.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = limb;
  ctx.fillRect(0, 0, size, size);

  return new THREE.CanvasTexture(canvas);
}

/**
 * Create a radial-glow SpriteMaterial for corona layers.
 */
function createGlowMaterial(innerColor, outerColor, texSize = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = texSize;
  canvas.height = texSize;
  const ctx = canvas.getContext('2d');

  const half = texSize / 2;
  const g = ctx.createRadialGradient(half, half, 0, half, half, half);
  g.addColorStop(0.0, innerColor);
  g.addColorStop(0.15, innerColor);
  g.addColorStop(0.45, outerColor);
  g.addColorStop(0.8, 'rgba(0,0,0,0)');
  g.addColorStop(1.0, 'rgba(0,0,0,0)');

  ctx.fillStyle = g;
  ctx.fillRect(0, 0, texSize, texSize);

  return new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(canvas),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
  });
}

/* ================================================================
   SUN INIT
   ================================================================ */

export function initSun(scene) {
  const sunGroup = new THREE.Group();
  sunGroup.name = 'sunGroup';

  /* ---- (a) Sun sphere ---- */
  const sunGeo = new THREE.SphereGeometry(5, 128, 64);
  const sunTex = createSunTexture(2048);
  sunTex.colorSpace = THREE.SRGBColorSpace;

  const sunMat = new THREE.MeshBasicMaterial({
    map: sunTex,
    // MeshBasicMaterial is self-illuminated — perfect for the sun
  });

  const sunMesh = new THREE.Mesh(sunGeo, sunMat);
  sunMesh.name = 'sunSphere';
  sunGroup.add(sunMesh);

  /* ---- Try loading real sun texture (silent fallback if missing) ---- */
  const textureLoader = new THREE.TextureLoader();
  textureLoader.load(
    'textures/2k_sun.jpg',
    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      sunMesh.material.map = texture;
      sunMesh.material.needsUpdate = true;
      console.log('[sun] Loaded real sun texture: textures/2k_sun.jpg');
    },
    undefined,
    () => { /* silent fallback — procedural texture already in place */ }
  );

  /* ---- (b) Multi-layer corona sprites ---- */
  const coronaLayers = [
    { scale: 6.2,  inner: 'rgba(255,240,200,0.2)',  outer: 'rgba(255,180,50,0.15)'  },
    { scale: 7.5,  inner: 'rgba(255,200,50,0.4)',   outer: 'rgba(255,140,20,0.1)'   },
    { scale: 9.5,  inner: 'rgba(255,180,30,0.4)',   outer: 'rgba(255,100,10,0.06)'  },
    { scale: 10.8, inner: 'rgba(255,165,25,0.32)',  outer: 'rgba(255,90,5,0.045)'   },
    { scale: 12.0, inner: 'rgba(255,150,20,0.25)',  outer: 'rgba(255,80,0,0.03)'    },
    { scale: 15.5, inner: 'rgba(255,120,10,0.12)',  outer: 'rgba(255,60,0,0.01)'    },
    { scale: 19.0, inner: 'rgba(255,100,15,0.06)',  outer: 'rgba(255,40,0,0.005)'   },
  ];

  coronaLayers.forEach((cfg) => {
    const mat = createGlowMaterial(cfg.inner, cfg.outer, 256);
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(cfg.scale, cfg.scale, 1);
    sunGroup.add(sprite);
  });

  /* ---- (c) Point lights ---- */
  // Main sunlight
  const sunLight = new THREE.PointLight(0xffeedd, 60, 200, 1.5);
  sunLight.name = 'sunLight';
  sunGroup.add(sunLight);

  // Softer fill light to reduce harsh shadows on planets
  const sunFill = new THREE.PointLight(0xffccaa, 15, 300, 1.5);
  sunFill.name = 'sunFill';
  sunGroup.add(sunFill);

  /* ---- (d) Particle corona ---- */
  const particleCount = 1500;
  const pPositions = new Float32Array(particleCount * 3);
  const pSizes     = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    // Shell between 5.02 and 10.0 radius
    const r = 5.02 + Math.random() * 4.98;
    const theta = Math.random() * Math.PI * 2;
    const phi   = Math.acos(2 * Math.random() - 1);

    pPositions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    pPositions[i * 3 + 2] = r * Math.cos(phi);
    pSizes[i] = 0.03 + Math.random() * 0.15;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));

  // Tiny circular sprite for corona particles
  const pCanvas = document.createElement('canvas');
  pCanvas.width = 32;
  pCanvas.height = 32;
  const pCtx = pCanvas.getContext('2d');
  const pGrad = pCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
  pGrad.addColorStop(0, 'rgba(255,200,80,1)');
  pGrad.addColorStop(0.2, 'rgba(255,150,30,0.6)');
  pGrad.addColorStop(0.6, 'rgba(255,80,0,0.08)');
  pGrad.addColorStop(1, 'rgba(0,0,0,0)');
  pCtx.fillStyle = pGrad;
  pCtx.fillRect(0, 0, 32, 32);

  const pMat = new THREE.PointsMaterial({
    map: new THREE.CanvasTexture(pCanvas),
    color: 0xffaa33,
    size: 0.2,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    opacity: 0.55,
  });

  const coronaParticles = new THREE.Points(pGeo, pMat);
  coronaParticles.name = 'coronaParticles';
  sunGroup.add(coronaParticles);
  window.coronaParticles = coronaParticles;

  /* ---- Add to scene ---- */
  scene.add(sunGroup);

  /* ---- Expose ---- */
  window.sunGroup  = sunGroup;
  window.sunLight  = sunLight;

  console.log('[sun] Sun group created — mesh + %d corona layers + 2 lights + %d corona particles',
    coronaLayers.length, particleCount);

  return { group: sunGroup, light: sunLight };
}
