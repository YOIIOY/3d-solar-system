/* ================================================================
   SOLAR SYSTEM — SATURN RINGS
   Multi-layer ring system with procedural Canvas textures
   A/B/C rings + Cassini division
   ================================================================ */

import * as THREE from 'three';

/* ================================================================
   TEXTURE: Generate ring texture with radial gradient and ringlets
   ================================================================ */
function createRingTexture({
  innerColor,
  outerColor,
  innerAlpha,
  outerAlpha,
  width = 512,
  height = 32,
  ringletCount = 80,
  ringletAlpha = 0.06,
}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Radial gradient along width (x = radial direction, inner → outer)
  const grad = ctx.createLinearGradient(0, 0, width, 0);
  grad.addColorStop(0.0, `rgba(${innerColor},${innerAlpha * 0.1})`);
  grad.addColorStop(0.08, `rgba(${innerColor},${innerAlpha * 0.5})`);
  grad.addColorStop(0.15, `rgba(${innerColor},${innerAlpha})`);
  grad.addColorStop(0.5, `rgba(${outerColor},${outerAlpha})`);
  grad.addColorStop(0.85, `rgba(${outerColor},${innerAlpha})`);
  grad.addColorStop(0.92, `rgba(${outerColor},${innerAlpha * 0.5})`);
  grad.addColorStop(1.0, `rgba(${outerColor},${innerAlpha * 0.05})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Fine ringlet lines across the radial direction
  for (let i = 0; i < ringletCount; i++) {
    const x = Math.random() * width;
    const lineAlpha = ringletAlpha * (0.3 + Math.random() * 0.7);
    const bright = 220 + Math.random() * 35;
    ctx.fillStyle = `rgba(${bright},${bright - 20},${bright - 40},${lineAlpha})`;
    ctx.fillRect(x, 0, 1 + Math.random() * 2.5, height);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

/* ================================================================
   INIT SATURN RINGS
   ================================================================ */
export function initSaturnRings() {
  const saturn = window.planets && window.planets.saturn;
  if (!saturn) {
    console.warn('[rings] Saturn not found in window.planets — skipping');
    return;
  }

  // Remove old simple ring (if any remains)
  const oldRing = saturn.mesh.getObjectByName('saturn_ring');
  if (oldRing) {
    oldRing.removeFromParent();
    if (oldRing.geometry) oldRing.geometry.dispose();
    if (oldRing.material) {
      if (oldRing.material.map) oldRing.material.map.dispose();
      oldRing.material.dispose();
    }
  }

  // Ring group (will be added to Saturn's mesh)
  const ringGroup = new THREE.Group();
  ringGroup.name = 'saturn_rings';

  /* ==============================================================
     Ring definitions:
     - C Ring: innermost, very faint (semi-transparent gray-tan)
     - B Ring: brightest & widest (golden tan)
     - Cassini Division: gap between B ring and A ring (~6.6-6.9)
     - A Ring: outer, slightly darker (muted brown-gray)
     ============================================================== */

  // C Ring: inner 3.5, outer 4.5, very faint pale gray
  const cRingTex = createRingTexture({
    innerColor: '170,155,135',
    outerColor: '160,145,125',
    innerAlpha: 0.35,
    outerAlpha: 0.25,
    ringletCount: 50,
    ringletAlpha: 0.04,
  });
  const cRingGeo = new THREE.RingGeometry(3.5, 4.5, 256);
  const cRingMat = new THREE.MeshStandardMaterial({
    map: cRingTex,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    roughness: 0.6,
    metalness: 0.1,
    emissive: 0x111111,
    emissiveIntensity: 0.15,
  });
  const cRing = new THREE.Mesh(cRingGeo, cRingMat);
  cRing.name = 'saturn_C_ring';
  ringGroup.add(cRing);

  // B Ring: inner 4.8, outer 6.6, brightest golden
  // (gap 4.5-4.8 from C ring)
  const bRingTex = createRingTexture({
    innerColor: '210,185,145',
    outerColor: '225,200,160',
    innerAlpha: 0.85,
    outerAlpha: 0.78,
    ringletCount: 120,
    ringletAlpha: 0.08,
  });
  const bRingGeo = new THREE.RingGeometry(4.8, 6.6, 320);
  const bRingMat = new THREE.MeshStandardMaterial({
    map: bRingTex,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
    roughness: 0.6,
    metalness: 0.1,
    emissive: 0x111111,
    emissiveIntensity: 0.15,
  });
  const bRing = new THREE.Mesh(bRingGeo, bRingMat);
  bRing.name = 'saturn_B_ring';
  ringGroup.add(bRing);

  // A Ring: inner 6.9, outer 8.0, slightly darker
  // Cassini division: gap 6.6-6.9 between B ring and A ring
  const aRingTex = createRingTexture({
    innerColor: '185,160,130',
    outerColor: '175,150,120',
    innerAlpha: 0.7,
    outerAlpha: 0.6,
    ringletCount: 90,
    ringletAlpha: 0.07,
  });
  const aRingGeo = new THREE.RingGeometry(6.9, 8.0, 280);
  const aRingMat = new THREE.MeshStandardMaterial({
    map: aRingTex,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    roughness: 0.6,
    metalness: 0.1,
    emissive: 0x111111,
    emissiveIntensity: 0.15,
  });
  const aRing = new THREE.Mesh(aRingGeo, aRingMat);
  aRing.name = 'saturn_A_ring';
  ringGroup.add(aRing);

  // Tilt the entire ring system
  // RingGeometry is in XY plane; rotate to XZ plane (-PI/2)
  // then add Saturn's ~26.7-degree axial tilt
  const tiltRad = THREE.MathUtils.degToRad(26.7);
  ringGroup.rotation.x = -Math.PI / 2 + tiltRad;

  // Add ring group to Saturn's mesh (follows Saturn)
  saturn.mesh.add(ringGroup);

  // Expose to window
  window.saturnRings = ringGroup;

  console.log('[rings] Multi-layer Saturn rings created (C/B/A + Cassini division)');
}
