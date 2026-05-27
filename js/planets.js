/* ================================================================
   SOLAR SYSTEM - PLANETS (8 planets)
   Procedural Canvas textures, pivot-based orbits, self-rotation
   ================================================================ */

import * as THREE from 'three';

/* ================================================================
   HELPER: Noise overlay
   ================================================================ */
function addNoise(ctx, w, h, amount = 12) {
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
   HELPER: Draw an irregular blob (for continents)
   ================================================================ */
function drawBlob(ctx, cx, cy, baseRx, baseRy, color, count = 8) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const rx = baseRx * (0.5 + Math.random() * 0.6);
    const ry = baseRy * (0.5 + Math.random() * 0.6);
    const ox = cx + Math.cos(angle) * baseRx * 0.4 * (Math.random() - 0.5);
    const oy = cy + Math.sin(angle) * baseRy * 0.4 * (Math.random() - 0.5);
    ctx.ellipse(ox, oy, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
  }
  ctx.fill();
}

/* ================================================================
   TEXTURE: Mercury — gray + craters + noise
   ================================================================ */
function createMercuryTexture(w = 512, h = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Gray base
  ctx.fillStyle = '#b0a89c';
  ctx.fillRect(0, 0, w, h);

  // Subtle surface variation
  for (let i = 0; i < 200; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 3 + Math.random() * 20;
    const shade = 140 + Math.random() * 60;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(${shade},${shade * 0.95},${shade * 0.88},0.5)`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Craters with raised rims
  for (let i = 0; i < 80; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 2 + Math.random() * 12;
    // Rim
    const rimGrad = ctx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 1.3);
    rimGrad.addColorStop(0, 'rgba(80,75,68,0.7)');
    rimGrad.addColorStop(0.5, 'rgba(190,182,170,0.6)');
    rimGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rimGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.3, 0, Math.PI * 2);
    ctx.fill();
    // Crater shadow
    const shadow = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.2, 0, cx, cy, r * 0.8);
    shadow.addColorStop(0, 'rgba(50,45,40,0.5)');
    shadow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  addNoise(ctx, w, h, 10);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/* ================================================================
   TEXTURE: Venus — pale yellow + cloud swirl bands
   ================================================================ */
function createVenusTexture(w = 512, h = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Pale yellow-tan base
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0.0, '#e8d5a3');
  base.addColorStop(0.3, '#f0dfb0');
  base.addColorStop(0.5, '#f5e6c0');
  base.addColorStop(0.7, '#f0dfb0');
  base.addColorStop(1.0, '#e8d5a3');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Cloud swirl bands (horizontal wavy lines)
  for (let y = 0; y < h; y += 6 + Math.random() * 8) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 10) {
      const waveY = y + Math.sin(x * 0.03 + y * 0.1) * 3 + Math.cos(x * 0.05) * 2;
      ctx.lineTo(x, waveY);
    }
    ctx.strokeStyle = `rgba(255,250,230,${0.08 + Math.random() * 0.15})`;
    ctx.lineWidth = 2 + Math.random() * 6;
    ctx.stroke();
    ctx.restore();
  }

  // Larger cloud patches
  for (let i = 0; i < 40; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const rx = 30 + Math.random() * 80;
    const ry = 8 + Math.random() * 18;
    ctx.fillStyle = `rgba(255,250,235,${0.05 + Math.random() * 0.12})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, Math.random() * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  addNoise(ctx, w, h, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

/* ================================================================
   TEXTURE: Earth — blue oceans + continents + clouds + polar caps
   ================================================================ */
function createEarthTexture(w = 512, h = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Ocean base — deep blue with latitude variation
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, h);
  oceanGrad.addColorStop(0.0, '#1a4d8c');
  oceanGrad.addColorStop(0.08, '#1a5da0');
  oceanGrad.addColorStop(0.2, '#1a6db8');
  oceanGrad.addColorStop(0.5, '#2278c4');
  oceanGrad.addColorStop(0.8, '#1a6db8');
  oceanGrad.addColorStop(0.92, '#1a5da0');
  oceanGrad.addColorStop(1.0, '#1a4d8c');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, w, h);

  // Ocean texture — subtle wave patterns
  for (let y = 0; y < h; y += 3) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x < w; x += 5) {
      const wy = y + Math.sin(x * 0.02 + y * 0.05) * 1.5;
      ctx.lineTo(x, wy);
    }
    ctx.strokeStyle = `rgba(30,120,200,0.03)`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // ---- Continent definitions (cx, cy, rx, ry, color) ----
  const continents = [
    // North America
    { cx: 80, cy: 45,  rx: 70, ry: 55, color: '#5a8c3e' },
    { cx: 110, cy: 55, rx: 40, ry: 35, color: '#6b9e45' },
    { cx: 55, cy: 70,  rx: 35, ry: 30, color: '#4a7a2e' },
    { cx: 130, cy: 35, rx: 25, ry: 40, color: '#7aaa50' },
    { cx: 60, cy: 30,  rx: 20, ry: 25, color: '#8cba60' },
    // Central America
    { cx: 90, cy: 95,  rx: 12, ry: 20, color: '#3d6b22' },
    // South America
    { cx: 100, cy: 130, rx: 22, ry: 45, color: '#4d8030' },
    { cx: 95, cy: 110,  rx: 25, ry: 25, color: '#5a9440' },
    { cx: 105, cy: 160, rx: 15, ry: 20, color: '#3a7020' },
    { cx: 85, cy: 145,  rx: 18, ry: 15, color: '#609a38' },
    // Europe
    { cx: 235, cy: 30,  rx: 25, ry: 25, color: '#7a9e50' },
    { cx: 250, cy: 40,  rx: 20, ry: 18, color: '#8aaa58' },
    { cx: 220, cy: 35,  rx: 15, ry: 20, color: '#6d8e42' },
    { cx: 245, cy: 20,  rx: 18, ry: 15, color: '#90b860' },
    // Scandinavia
    { cx: 250, cy: 15,  rx: 10, ry: 18, color: '#a0c870' },
    // Africa
    { cx: 245, cy: 80,  rx: 28, ry: 55, color: '#8a9040' },
    { cx: 250, cy: 60,  rx: 22, ry: 20, color: '#a0a850' },
    { cx: 255, cy: 110, rx: 20, ry: 25, color: '#6a7030' },
    { cx: 240, cy: 100, rx: 18, ry: 15, color: '#9a9848' },
    { cx: 260, cy: 70,  rx: 15, ry: 20, color: '#b0b058' },
    // Middle East
    { cx: 270, cy: 55,  rx: 15, ry: 12, color: '#c4a850' },
    // Asia (Russia / Siberia)
    { cx: 320, cy: 25,  rx: 80, ry: 30, color: '#6a8a3e' },
    { cx: 350, cy: 40,  rx: 50, ry: 25, color: '#7a9648' },
    { cx: 300, cy: 20,  rx: 30, ry: 20, color: '#5a7a30' },
    { cx: 380, cy: 30,  rx: 40, ry: 22, color: '#8eaa52' },
    // China / East Asia
    { cx: 360, cy: 55,  rx: 30, ry: 25, color: '#7a9040' },
    { cx: 380, cy: 60,  rx: 20, ry: 18, color: '#8a9c4a' },
    // India
    { cx: 340, cy: 70,  rx: 15, ry: 20, color: '#608030' },
    // Southeast Asia
    { cx: 385, cy: 85,  rx: 15, ry: 20, color: '#4a7828' },
    { cx: 400, cy: 78,  rx: 18, ry: 12, color: '#5a8835' },
    { cx: 410, cy: 95,  rx: 10, ry: 15, color: '#3a6820' },
    // Japan / islands
    { cx: 395, cy: 45,  rx: 6,  ry: 12, color: '#80a050' },
    // Indonesia / Oceania
    { cx: 400, cy: 105, rx: 8,  ry: 10, color: '#4a7828' },
    { cx: 415, cy: 100, rx: 6,  ry: 8,  color: '#508030' },
    // Australia
    { cx: 400, cy: 145, rx: 25, ry: 20, color: '#c48838' },
    { cx: 410, cy: 140, rx: 20, ry: 15, color: '#d49848' },
    { cx: 395, cy: 150, rx: 18, ry: 12, color: '#b07828' },
    // New Zealand
    { cx: 430, cy: 165, rx: 5,  ry: 12, color: '#608030' },
    // Greenland
    { cx: 170, cy: 15,  rx: 15, ry: 18, color: '#d0d8d0' },
    // Antarctica
    { cx: 256, cy: 235, rx: 200, ry: 22, color: '#e8f0f0' },
    { cx: 256, cy: 240, rx: 210, ry: 18, color: '#f0f6f6' },
    // UK / Ireland
    { cx: 215, cy: 28,  rx: 8,  ry: 10, color: '#8aaa50' },
    // Madagascar
    { cx: 270, cy: 135, rx: 5,  ry: 10, color: '#6a8a38' },
  ];

  // Draw each continent as an irregular blob
  continents.forEach(c => {
    drawBlob(ctx, c.cx, c.cy, c.rx, c.ry, c.color, 7);
  });

  // Add subtle terrain variation
  for (let i = 0; i < 60; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 5 + Math.random() * 15;
    ctx.fillStyle = `rgba(${60 + Math.random() * 80},${80 + Math.random() * 80},${20 + Math.random() * 50},0.15)`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.7, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---- Cloud layer ----
  for (let i = 0; i < 120; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const rx = 10 + Math.random() * 50;
    const ry = 3 + Math.random() * 12;
    ctx.fillStyle = `rgba(255,255,255,${0.02 + Math.random() * 0.08})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, Math.random() * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cloud streaks (horizontal-ish wispy clouds)
  for (let i = 0; i < 30; i++) {
    const y = Math.random() * h;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 10) {
      ctx.lineTo(x, y + Math.sin(x * 0.04 + i) * 4 + Math.cos(x * 0.07) * 3);
    }
    ctx.strokeStyle = `rgba(255,255,255,${0.03 + Math.random() * 0.07})`;
    ctx.lineWidth = 3 + Math.random() * 8;
    ctx.stroke();
  }

  // ---- Polar ice caps ----
  // North pole
  const northGrad = ctx.createLinearGradient(0, 0, 0, 30);
  northGrad.addColorStop(0, 'rgba(240,248,252,0.9)');
  northGrad.addColorStop(0.5, 'rgba(240,248,252,0.3)');
  northGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = northGrad;
  ctx.fillRect(0, 0, w, 30);

  // South pole
  const southGrad = ctx.createLinearGradient(0, h - 30, 0, h);
  southGrad.addColorStop(0, 'rgba(0,0,0,0)');
  southGrad.addColorStop(0.5, 'rgba(240,248,252,0.3)');
  southGrad.addColorStop(1, 'rgba(240,248,252,0.85)');
  ctx.fillStyle = southGrad;
  ctx.fillRect(0, h - 30, w, 30);

  addNoise(ctx, w, h, 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ================================================================
   TEXTURE: Mars — red-brown + dark patches + polar caps + craters
   ================================================================ */
function createMarsTexture(w = 512, h = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Red-brown base
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0.0, '#c8683a');
  base.addColorStop(0.3, '#d47840');
  base.addColorStop(0.5, '#d88048');
  base.addColorStop(0.7, '#d47840');
  base.addColorStop(1.0, '#c8683a');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Dark patches (mare-like regions)
  for (let i = 0; i < 30; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const rx = 20 + Math.random() * 70;
    const ry = 15 + Math.random() * 40;
    ctx.fillStyle = `rgba(80,40,20,${0.1 + Math.random() * 0.25})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Lighter highland regions
  for (let i = 0; i < 20; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const rx = 30 + Math.random() * 60;
    const ry = 20 + Math.random() * 30;
    ctx.fillStyle = `rgba(240,180,140,${0.05 + Math.random() * 0.1})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Craters
  for (let i = 0; i < 60; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const r = 2 + Math.random() * 8;
    const g = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r);
    g.addColorStop(0, 'rgba(60,30,15,0.6)');
    g.addColorStop(0.7, 'rgba(200,120,80,0.3)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Polar caps
  const northCap = ctx.createLinearGradient(0, 0, 0, 24);
  northCap.addColorStop(0, 'rgba(250,245,235,0.85)');
  northCap.addColorStop(0.4, 'rgba(250,245,235,0.4)');
  northCap.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = northCap;
  ctx.fillRect(0, 0, w, 24);

  const southCap = ctx.createLinearGradient(0, h - 24, 0, h);
  southCap.addColorStop(0, 'rgba(0,0,0,0)');
  southCap.addColorStop(0.6, 'rgba(250,245,235,0.4)');
  southCap.addColorStop(1, 'rgba(250,245,235,0.85)');
  ctx.fillStyle = southCap;
  ctx.fillRect(0, h - 24, w, 24);

  addNoise(ctx, w, h, 8);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ================================================================
   TEXTURE: Jupiter — orange/brown horizontal bands + Great Red Spot
   ================================================================ */
function createJupiterTexture(w = 1024, h = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Base gradient
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0.0, '#c49860');
  base.addColorStop(0.15, '#d4a868');
  base.addColorStop(0.3, '#e0c080');
  base.addColorStop(0.45, '#c89858');
  base.addColorStop(0.55, '#e8d090');
  base.addColorStop(0.7, '#c89050');
  base.addColorStop(0.85, '#d8b870');
  base.addColorStop(1.0, '#c49860');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Horizontal bands — multiple tones
  const bandDefs = [
    { y: 20,  h: 18, color: 'rgba(180,100,50,0.5)' },
    { y: 45,  h: 25, color: 'rgba(230,190,120,0.45)' },
    { y: 75,  h: 30, color: 'rgba(160,85,40,0.55)' },
    { y: 110, h: 20, color: 'rgba(240,200,130,0.4)' },
    { y: 135, h: 35, color: 'rgba(150,75,35,0.6)' },
    { y: 175, h: 28, color: 'rgba(220,180,110,0.45)' },
    { y: 210, h: 22, color: 'rgba(170,95,45,0.5)' },
    { y: 240, h: 32, color: 'rgba(250,210,140,0.4)' },
    { y: 280, h: 25, color: 'rgba(155,80,38,0.55)' },
    { y: 310, h: 20, color: 'rgba(235,195,125,0.45)' },
    { y: 340, h: 30, color: 'rgba(165,90,42,0.5)' },
    { y: 375, h: 35, color: 'rgba(225,185,115,0.48)' },
    { y: 415, h: 28, color: 'rgba(150,70,35,0.6)' },
    { y: 450, h: 22, color: 'rgba(210,170,100,0.45)' },
    { y: 478, h: 20, color: 'rgba(160,85,40,0.5)' },
  ];

  bandDefs.forEach(b => {
    ctx.fillStyle = b.color;
    ctx.fillRect(0, b.y, w, b.h);
  });

  // Fine band edges and turbulence
  for (let y = 0; y < h; y += 3) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 10) {
      const wy = y + Math.sin(x * 0.015 + y * 0.02) * 2 + Math.cos(x * 0.03) * 1.5;
      ctx.lineTo(x, wy);
    }
    ctx.strokeStyle = `rgba(${180 + Math.random() * 60},${100 + Math.random() * 80},${40 + Math.random() * 40},0.08)`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // ---- Great Red Spot ----
  const grsX = w * 0.62;
  const grsY = h * 0.42;
  // Main oval
  const grsGrad = ctx.createRadialGradient(grsX, grsY, 0, grsX, grsY, 35);
  grsGrad.addColorStop(0, '#e87050');
  grsGrad.addColorStop(0.3, '#d06040');
  grsGrad.addColorStop(0.6, '#c8583a');
  grsGrad.addColorStop(0.8, '#b85038');
  grsGrad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grsGrad;
  ctx.beginPath();
  ctx.ellipse(grsX, grsY, 45, 18, 0.05, 0, Math.PI * 2);
  ctx.fill();

  // GRS inner detail
  const grsInner = ctx.createRadialGradient(grsX - 5, grsY - 2, 0, grsX, grsY, 20);
  grsInner.addColorStop(0, '#f08060');
  grsInner.addColorStop(0.5, '#e06848');
  grsInner.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grsInner;
  ctx.beginPath();
  ctx.ellipse(grsX, grsY, 25, 10, 0.05, 0, Math.PI * 2);
  ctx.fill();

  // Small spots and turbulence
  for (let i = 0; i < 50; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const rx = 8 + Math.random() * 30;
    const ry = 3 + Math.random() * 10;
    const shade = 100 + Math.random() * 120;
    ctx.fillStyle = `rgba(${shade},${shade * 0.5},${shade * 0.2},0.15)`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  addNoise(ctx, w, h, 8);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ================================================================
   TEXTURE: Saturn — pale yellow/cream + subtle horizontal bands
   ================================================================ */
function createSaturnTexture(w = 1024, h = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Cream base
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0.0, '#e8d8b0');
  base.addColorStop(0.25, '#f0e0c0');
  base.addColorStop(0.5, '#f2e4c8');
  base.addColorStop(0.75, '#f0e0c0');
  base.addColorStop(1.0, '#e8d8b0');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Subtle horizontal bands
  for (let y = 0; y < h; y += 8 + Math.random() * 12) {
    const hBand = 3 + Math.random() * 10;
    const alpha = 0.02 + Math.random() * 0.06;
    ctx.fillStyle = `rgba(200,170,130,${alpha})`;
    ctx.fillRect(0, y, w, hBand);
  }

  // Slightly darker bands
  for (let y = 0; y < h; y += 20 + Math.random() * 25) {
    const hBand = 5 + Math.random() * 15;
    const alpha = 0.03 + Math.random() * 0.07;
    ctx.fillStyle = `rgba(180,155,120,${alpha})`;
    ctx.fillRect(0, y, w, hBand);
  }

  // Subtle wavy variations along bands
  for (let y = 10; y < h; y += 15) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 15) {
      const wy = y + Math.sin(x * 0.008 + y * 0.03) * 3;
      ctx.lineTo(x, wy);
    }
    ctx.strokeStyle = `rgba(190,165,135,0.06)`;
    ctx.lineWidth = 4 + Math.random() * 6;
    ctx.stroke();
  }

  addNoise(ctx, w, h, 5);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ================================================================
   TEXTURE: Uranus — pale cyan-blue, very uniform
   ================================================================ */
function createUranusTexture(w = 512, h = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Pale cyan-blue base
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0.0, '#b0d8e8');
  base.addColorStop(0.3, '#bae0f0');
  base.addColorStop(0.5, '#c0e4f4');
  base.addColorStop(0.7, '#bae0f0');
  base.addColorStop(1.0, '#b0d8e8');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Very subtle tonal variations
  for (let i = 0; i < 20; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const rr = 30 + Math.random() * 100;
    ctx.fillStyle = `rgba(${160 + Math.random() * 40},${210 + Math.random() * 30},${225 + Math.random() * 25},0.05)`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rr, rr * 0.6, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle horizontal banding
  for (let y = 0; y < h; y += 15 + Math.random() * 10) {
    ctx.fillStyle = `rgba(200,235,245,0.03)`;
    ctx.fillRect(0, y, w, 3 + Math.random() * 6);
  }

  addNoise(ctx, w, h, 4);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ================================================================
   TEXTURE: Neptune — deep blue + darker patches
   ================================================================ */
function createNeptuneTexture(w = 512, h = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Deep blue base
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0.0, '#2048c0');
  base.addColorStop(0.25, '#2858d0');
  base.addColorStop(0.5, '#3058d8');
  base.addColorStop(0.75, '#2858d0');
  base.addColorStop(1.0, '#2048c0');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Darker patches (like Great Dark Spot features)
  for (let i = 0; i < 15; i++) {
    const cx = Math.random() * w;
    const cy = Math.random() * h;
    const rx = 15 + Math.random() * 50;
    const ry = 10 + Math.random() * 25;
    ctx.fillStyle = `rgba(10,30,100,${0.1 + Math.random() * 0.2})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, Math.random() * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Brighter cloud streaks
  for (let i = 0; i < 20; i++) {
    const y = Math.random() * h;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 10) {
      ctx.lineTo(x, y + Math.sin(x * 0.03 + i) * 3);
    }
    ctx.strokeStyle = `rgba(100,150,230,0.08)`;
    ctx.lineWidth = 2 + Math.random() * 5;
    ctx.stroke();
  }

  // Subtle banding
  for (let y = 0; y < h; y += 10 + Math.random() * 8) {
    ctx.fillStyle = `rgba(40,80,200,0.05)`;
    ctx.fillRect(0, y, w, 2 + Math.random() * 4);
  }

  addNoise(ctx, w, h, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ================================================================
   PLANET DATA
   ================================================================ */
const planetData = [
  {
    name: 'mercury', label: '水星',
    orbitRadius: 10, size: 0.4,
    orbitSpeed: 0.02281, rotationSpeed: 0.03413,
    tilt: 7.0,
    texFunc: createMercuryTexture,
  },
  {
    name: 'venus', label: '金星',
    orbitRadius: 14, size: 0.9,
    orbitSpeed: 0.00890, rotationSpeed: 0.00823,
    tilt: 3.4,
    texFunc: createVenusTexture,
  },
  {
    name: 'earth', label: '地球',
    orbitRadius: 18, size: 1.0,
    orbitSpeed: 2.0 / 365.25, rotationSpeed: 2.0,
    tilt: 0.0,
    texFunc: createEarthTexture,
  },
  {
    name: 'mars', label: '火星',
    orbitRadius: 22, size: 0.55,
    orbitSpeed: 0.00291, rotationSpeed: 1.942,
    tilt: 1.85,
    texFunc: createMarsTexture,
  },
  {
    name: 'jupiter', label: '木星',
    orbitRadius: 32, size: 3.5,
    orbitSpeed: 0.000462, rotationSpeed: 4.831,
    tilt: 1.3,
    texFunc: createJupiterTexture,
  },
  {
    name: 'saturn', label: '土星',
    orbitRadius: 50, size: 3.0,
    orbitSpeed: 0.000186, rotationSpeed: 4.505,
    tilt: 2.49,
    texFunc: createSaturnTexture,
  },
  {
    name: 'uranus', label: '天王星',
    orbitRadius: 64, size: 2.0,
    orbitSpeed: 0.0000652, rotationSpeed: 2.786,
    tilt: 6.0,
    texFunc: createUranusTexture,
  },
  {
    name: 'neptune', label: '海王星',
    orbitRadius: 76, size: 1.9,
    orbitSpeed: 0.0000332, rotationSpeed: 2.981,
    tilt: 1.77,
    texFunc: createNeptuneTexture,
  },
];

/* ================================================================
   INTERNAL STORAGE
   ================================================================ */
const planets = {};

/* ================================================================
   TEXTURE PATH MAPPING (real images as fallback source)
   ================================================================ */
const texturePaths = {
  mercury: 'textures/2k_mercury.jpg',
  venus: 'textures/2k_venus_atmosphere.jpg',
  earth: 'textures/2k_earth_daymap.jpg',
  mars: 'textures/2k_mars.jpg',
  jupiter: 'textures/2k_jupiter.jpg',
  saturn: 'textures/2k_saturn.jpg',
  uranus: 'textures/2k_uranus.jpg',
  neptune: 'textures/2k_neptune.jpg',
};

/* ================================================================
   INIT PLANETS
   ================================================================ */
export function initPlanets(scene) {
  const textureLoader = new THREE.TextureLoader();

  planetData.forEach((data) => {
    // Texture
    const texture = data.texFunc();

    // Material
    const material = new THREE.MeshPhongMaterial({
      map: texture,
      specular: 0x111111,
      shininess: 5,
      emissive: 0x222222,
      emissiveIntensity: 0.2,
    });

    // Try loading real texture, fallback to procedural on failure
    const realTexPath = texturePaths[data.name];
    if (realTexPath) {
      textureLoader.load(
        realTexPath,
        (loadedTex) => {
          loadedTex.colorSpace = THREE.SRGBColorSpace;
          material.map = loadedTex;
          material.needsUpdate = true;
        },
        undefined, // progress callback
        () => {
          // Silently fallback to procedural texture
          console.warn('[planets] Failed to load texture for ' + data.name + ', using procedural');
        }
      );
    }

    // Geometry & Mesh
    const geometry = new THREE.SphereGeometry(data.size, 64, 32);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = data.name;
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    // Position at orbit radius on X axis
    mesh.position.set(data.orbitRadius, 0, 0);

    // Pivot (at origin)
    const pivot = new THREE.Group();
    pivot.name = data.name + '_pivot';
    pivot.add(mesh);

    // Tilt the orbit plane
    const tiltRad = data.tilt * Math.PI / 180;
    pivot.rotation.x = tiltRad;

    // Random starting angle so planets aren't aligned
    pivot.rotation.y = Math.random() * Math.PI * 2;

    scene.add(pivot);

    // Store
    planets[data.name] = { pivot, mesh };
  });

  // Expose to window
  window.planets = planets;
  window.planetData = planetData;

  console.log('[planets] %d planets created with procedural textures', planetData.length);
}

/* ================================================================
   ANIMATION
   ================================================================ */
export function animatePlanets(delta, timeScale) {
  const ts = timeScale ?? 1.0;

  for (const data of planetData) {
    const p = planets[data.name];
    if (!p) continue;

    // Orbit: rotate the pivot around Y
    p.pivot.rotation.y += data.orbitSpeed * delta * ts;

    // Self-rotation: rotate the mesh around its own Y
    p.mesh.rotation.y += data.rotationSpeed * delta * ts;
  }
}
