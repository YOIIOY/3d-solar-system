/* ================================================================
   SOLAR SYSTEM - ORBITS
   Thin torus rings for each planet, semi-transparent white
   ================================================================ */

import * as THREE from 'three';

/* ================================================================
   INIT ORBITS
   ================================================================ */
export function initOrbits(scene, planetData) {
  const orbits = {};
  // Group to hold all orbit meshes
  const orbitGroup = new THREE.Group();
  orbitGroup.name = 'orbitGroup';

  planetData.forEach((data) => {
    const radius = data.orbitRadius;

    // Saturn orbit slightly thicker
    const tubeRadius = data.name === 'saturn' ? 0.06 : 0.03;

    const geometry = new THREE.TorusGeometry(radius, tubeRadius, 16, 256);
    const material = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: data.name === 'saturn' ? 0.35 : 0.25,
      depthWrite: false,
    });

    const torus = new THREE.Mesh(geometry, material);
    torus.name = data.name + '_orbit';

    // Lay flat in XZ plane (TorusGeometry defaults to XY plane)
    // Merge tilt into rotation.x to avoid rotation order issues
    const tiltRad = (data.tilt || 0) * Math.PI / 180;
    torus.rotation.x = -(Math.PI / 2 - tiltRad);

    orbitGroup.add(torus);
    orbits[data.name] = torus;
  });

  scene.add(orbitGroup);

  // Expose to window
  window.orbits = orbits;
  window.orbitGroup = orbitGroup;

  console.log('[orbits] %d orbit rings created', planetData.length);

  return { orbits, orbitGroup };
}
