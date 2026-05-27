/* ================================================================
   DEEP SPACE BACKGROUND
   LAYER 0: ESO Milky Way panorama sky sphere (r=900)
   ================================================================ */

import * as THREE from 'three';

let deepSpaceGroup = null;

export function initDeepSpace(scene) {
  deepSpaceGroup = new THREE.Group();
  deepSpaceGroup.name = 'deepSpaceGroup';

  /* ---- LAYER 0: ESO Milky Way sky sphere ---- */
  const SKY_RADIUS = 900;
  const skyGeo = new THREE.SphereGeometry(SKY_RADIUS, 64, 32);
  const skyMat = new THREE.MeshBasicMaterial({
    side: THREE.BackSide,
    color: 0x111122,  // fallback dark blue
  });
  const skySphere = new THREE.Mesh(skyGeo, skyMat);
  skySphere.renderOrder = -5;
  deepSpaceGroup.add(skySphere);

  // Try loading ESO Milky Way panorama
  const skyTextureLoader = new THREE.TextureLoader();
  skyTextureLoader.load(
    'textures/milkyway.jpg',
    function(tex) {
      tex.colorSpace = THREE.SRGBColorSpace;
      skyMat.map = tex;
      skyMat.color.set(0xffffff);
      skyMat.needsUpdate = true;
      console.log('[deep-space] ESO Milky Way panorama loaded');
    },
    undefined,
    function() {
      console.log('[deep-space] Milky Way texture not found, using fallback dark sky');
    }
  );

  /* ---- Add to scene ---- */
  scene.add(deepSpaceGroup);
  window.deepSpaceGroup = deepSpaceGroup;

  console.log('[deep-space] LAYER 0 ESO Milky Way sky sphere initialized');
}
