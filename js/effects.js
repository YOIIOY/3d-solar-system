/* ================================================================
   SOLAR SYSTEM - EFFECTS
   Earth atmosphere · Cloud layer · Asteroid belt · Bloom tuning
   ================================================================ */

import * as THREE from 'three';

/* ================================================================
   BLOOM TUNING
   ================================================================ */
export function tuneBloom() {
  const bloomPass = window.bloomPass;
  if (!bloomPass) return;

  bloomPass.threshold = 0.3;  // lower = more objects glow
  bloomPass.strength  = 1.2;
  bloomPass.radius    = 0.5;
}

/* ================================================================
   EARTH ATMOSPHERE — Fresnel glow rim
   ================================================================ */
export function initEarthAtmosphere() {
  const earth = window.planets && window.planets.earth;
  if (!earth || !earth.mesh) return;

  const earthRadius = earth.mesh.geometry.parameters.radius || 1.0;
  const atmosRadius = earthRadius * 1.12;

  const atmosGeom = new THREE.SphereGeometry(atmosRadius, 64, 32);

  // Custom shader with Fresnel effect: edges glow blue, center transparent
  const atmosMat = new THREE.ShaderMaterial({
    uniforms: {
      uColor:       { value: new THREE.Color(0x4488ff) },
      uFresnelPower: { value: 2.5 },
      uOpacity:     { value: 0.35 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewDir = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;
      uniform vec3 uColor;
      uniform float uFresnelPower;
      uniform float uOpacity;
      void main() {
        float fresnel = 1.0 - abs(dot(vNormal, vViewDir));
        fresnel = pow(fresnel, uFresnelPower);
        // stronger at edges, fully transparent at center
        float alpha = fresnel * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    blending: THREE.AdditiveBlending,
  });

  const atmosphere = new THREE.Mesh(atmosGeom, atmosMat);
  atmosphere.name = 'earthAtmosphere';
  atmosphere.renderOrder = 999;
  earth.mesh.add(atmosphere);

  return atmosphere;
}

/* ================================================================
   EARTH CLOUD LAYER — semi-transparent rotating shell
   ================================================================ */
export function initEarthClouds() {
  const earth = window.planets && window.planets.earth;
  if (!earth || !earth.mesh) return;

  const earthRadius = earth.mesh.geometry.parameters.radius || 1.0;
  const cloudRadius = earthRadius * 1.03;

  const cloudGeom = new THREE.SphereGeometry(cloudRadius, 48, 24);

  // Procedural cloud texture
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Transparent base
  ctx.clearRect(0, 0, 512, 256);

  // Draw random white cloud patches
  for (let i = 0; i < 600; i++) {
    const cx = Math.random() * 512;
    const cy = Math.random() * 256;
    const rx = 3 + Math.random() * 50;
    const ry = rx * (0.3 + Math.random() * 0.5);
    const alpha = Math.random() * 0.5;

    ctx.save();
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Add some wispy cloud bands (horizontal streaks)
  for (let i = 0; i < 40; i++) {
    const y = Math.random() * 256;
    ctx.strokeStyle = `rgba(255, 255, 255, ${Math.random() * 0.3})`;
    ctx.lineWidth = 2 + Math.random() * 8;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x < 512; x += 20) {
      ctx.lineTo(x, y + (Math.random() - 0.5) * 10);
    }
    ctx.stroke();
  }

  const cloudTexture = new THREE.CanvasTexture(canvas);
  cloudTexture.wrapS = THREE.RepeatWrapping;
  cloudTexture.wrapT = THREE.RepeatWrapping;

  const cloudMat = new THREE.MeshStandardMaterial({
    map: cloudTexture,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
    roughness: 1.0,
    metalness: 0.0,
  });

  const cloudMesh = new THREE.Mesh(cloudGeom, cloudMat);
  cloudMesh.name = 'earthClouds';
  cloudMesh.renderOrder = 1;
  earth.mesh.add(cloudMesh);

  // Store for animation
  earth.cloudMesh = cloudMesh;

  return cloudMesh;
}

/* ================================================================
   ASTEROID BELT — particles between Mars and Jupiter
   ================================================================ */
export function initAsteroidBelt(scene) {
  const count = 3000;
  const innerRadius = 26;
  const outerRadius = 33;
  const heightSpread = 1.2;

  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    // Random angle
    const angle = Math.random() * Math.PI * 2;
    // Distance: biased toward center of belt
    const t = Math.random();
    const radius = innerRadius + t * (outerRadius - innerRadius);
    // Height variation (thin disk)
    const y = (Math.random() - 0.5) * heightSpread * (1 - Math.abs(t - 0.5) * 1.5);

    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(angle) * radius;

    sizes[i] = 0.04 + Math.random() * 0.2;
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  // Canvas dot sprite
  const dotCanvas = document.createElement('canvas');
  dotCanvas.width = 16;
  dotCanvas.height = 16;
  const dctx = dotCanvas.getContext('2d');
  const gradient = dctx.createRadialGradient(8, 8, 0, 8, 8, 8);
  gradient.addColorStop(0, 'rgba(200, 180, 150, 1)');
  gradient.addColorStop(0.3, 'rgba(150, 130, 110, 0.8)');
  gradient.addColorStop(0.7, 'rgba(100, 80, 60, 0.2)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  dctx.fillStyle = gradient;
  dctx.fillRect(0, 0, 16, 16);

  const dotTexture = new THREE.CanvasTexture(dotCanvas);

  const mat = new THREE.PointsMaterial({
    map: dotTexture,
    color: 0xaa9977,
    size: 0.25,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    opacity: 0.7,
  });

  const asteroidBelt = new THREE.Points(geom, mat);
  asteroidBelt.name = 'asteroidBelt';
  asteroidBelt.renderOrder = -1;
  scene.add(asteroidBelt);

  return asteroidBelt;
}

/* ================================================================
   ANIMATION UPDATE — called each frame
   ================================================================ */
export function updateEffects(delta, timeScale) {
  const ts = timeScale ?? 1.0;

  // Earth cloud rotation (slightly faster than earth)
  const earth = window.planets && window.planets.earth;
  if (earth && earth.cloudMesh) {
    earth.cloudMesh.rotation.y += delta * 0.6 * ts;
  }

  // Asteroid belt slow rotation
  const belt = window.scene && window.scene.getObjectByName('asteroidBelt');
  if (belt) {
    belt.rotation.y += delta * 0.08 * ts;
  }
}
