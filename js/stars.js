/* ================================================================
   SOLAR SYSTEM - STARS (BACKGROUND)
   ~8000 twinkling stars in a spherical shell (radius 200~500)
   ================================================================ */

import * as THREE from 'three';

/* ---------- Canvas-based point sprite texture ---------- */
function createStarTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Radial gradient: bright white center → soft blue-white edge → transparent
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  gradient.addColorStop(0.02, 'rgba(255,255,255,0.95)');
  gradient.addColorStop(0.1, 'rgba(220,230,255,0.7)');
  gradient.addColorStop(0.4, 'rgba(150,180,240,0.15)');
  gradient.addColorStop(0.7, 'rgba(60,90,180,0.03)');
  gradient.addColorStop(1.0, 'rgba(0,0,0,0)');

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  return new THREE.CanvasTexture(canvas);
}

/* ---------- Stars field ---------- */
export function initStars(scene) {
  const starCount = 8000;

  // ---- Buffers ----
  const positions = new Float32Array(starCount * 3);
  const sizes     = new Float32Array(starCount);
  const phases    = new Float32Array(starCount);       // twinkle phase offset
  const freqs     = new Float32Array(starCount);       // twinkle speed
  const baseAlpha = new Float32Array(starCount);       // base opacity

  const innerR = 200;
  const outerR = 500;

  for (let i = 0; i < starCount; i++) {
    // Random point inside spherical shell (not just on surface)
    // Use cube-root weighting so volume is evenly sampled
    const t = Math.random();
    const r = Math.cbrt(
      (1 - t) * Math.pow(innerR, 3) + t * Math.pow(outerR, 3)
    );
    const theta = Math.random() * Math.PI * 2;
    const phi   = Math.acos(2 * Math.random() - 1);

    positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    sizes[i]     = 0.1 + Math.random() * 1.4;          // 0.1 ~ 1.5
    phases[i]    = Math.random() * Math.PI * 2;        // 0 ~ 2pi
    freqs[i]     = 0.3 + Math.random() * 1.7;          // 0.3 ~ 2.0 rad/s
    baseAlpha[i] = 0.45 + Math.random() * 0.55;        // 0.45 ~ 1.0
  }

  // ---- Geometry ----
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',    new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aSize',       new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase',      new THREE.BufferAttribute(phases, 1));
  geometry.setAttribute('aFreq',       new THREE.BufferAttribute(freqs, 1));
  geometry.setAttribute('aBaseAlpha',  new THREE.BufferAttribute(baseAlpha, 1));

  // ---- Texture ----
  const texture = createStarTexture();

  // ---- Custom ShaderMaterial (twinkling) ----
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime:    { value: 0 },
      uTexture: { value: texture },
    },
    vertexShader: /* glsl */ `
      attribute float aSize;
      attribute float aPhase;
      attribute float aFreq;
      attribute float aBaseAlpha;

      varying float vBaseAlpha;
      varying float vPhase;
      varying float vFreq;

      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        // Farther stars appear smaller — adjustable constant
        gl_PointSize = aSize * (400.0 / -mvPosition.z);
        gl_PointSize = clamp(gl_PointSize, 0.3, 6.0);

        vBaseAlpha = aBaseAlpha;
        vPhase     = aPhase;
        vFreq      = aFreq;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform sampler2D uTexture;

      varying float vBaseAlpha;
      varying float vPhase;
      varying float vFreq;

      void main() {
        vec4 tex = texture2D(uTexture, gl_PointCoord);

        // Twinkle: sine wave with unique phase & frequency per star
        float twinkle = 0.55 + 0.45 * sin(uTime * vFreq + vPhase);
        // Keep twinkle positive, map to [0.55, 1.0] then multiply by base
        float alpha = tex.a * vBaseAlpha * twinkle;

        gl_FragColor = vec4(tex.rgb, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  // ---- Points object ----
  const stars = new THREE.Points(geometry, material);
  stars.name = 'stars';
  stars.renderOrder = -1; // render behind everything

  scene.add(stars);

  // Expose to window and store easy-access refs for animation loop
  window.stars = stars;
  // Attach animation data so main loop can find it
  stars.userData.material = material;

  console.log('[stars] %d stars placed in shell r=%d–%d', starCount, innerR, outerR);

  return stars;
}
