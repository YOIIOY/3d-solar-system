/* ================================================================
   SOLAR SYSTEM - UI
   CSS2D labels · Raycaster · Info panel · Tooltip · Speed control
   ================================================================ */

import * as THREE from 'three';
import { CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

/* ================================================================
   PLANET & SUN INFO DATA
   ================================================================ */

const sunInfo = {
  nameZh:      '太阳',
  nameEn:      'Sun',
  diameter:    '1,392,700 km',
  distanceFromSun: '—（太阳系中心）',
  type:        '恒星 (G型主序星)',
  temperature: '表面约 5,500°C',
  moons:       ['八大行星'],
  description: '太阳是太阳系的中心天体，一颗G型主序星。它包含了太阳系99.86%的质量，通过核聚变将氢转化为氦，为地球提供光和热，是地球上几乎所有能量的最终来源。',
};

const extraPlanetInfo = {
  mercury: {
    diameter:    '4,879 km',
    distanceFromSun: '5,790 万 km',
    type:        '岩石行星',
    temperature: '-180°C ~ 430°C',
    description: '水星是太阳系中最小的行星，也是距离太阳最近的行星。它几乎没有大气层，表面布满了撞击坑，昼夜温差极为悬殊，可达600°C以上。',
  },
  venus: {
    diameter:    '12,104 km',
    distanceFromSun: '1.08 亿 km',
    type:        '岩石行星',
    temperature: '约 462°C（平均）',
    description: '金星是太阳系中最亮的行星，大小与地球相近，被称为地球的"姐妹星"。浓密的二氧化碳大气层造成了极强的温室效应，使其成为太阳系表面温度最高的行星。',
  },
  earth: {
    diameter:    '12,742 km',
    distanceFromSun: '1.496 亿 km',
    type:        '岩石行星',
    temperature: '-89°C ~ 57°C',
    description: '地球是太阳系中唯一已知存在生命的天体。它拥有液态水和适宜的大气层，一颗天然卫星——月球围绕其运转，构成了独特的地月系统。',
  },
  mars: {
    diameter:    '6,779 km',
    distanceFromSun: '2.279 亿 km',
    type:        '岩石行星',
    temperature: '-140°C ~ 20°C',
    description: '火星因其红色外观被称为"红色星球"。它拥有太阳系中最高的山峰——奥林帕斯山（21.9公里），以及巨大的峡谷系统——水手号谷。科学家认为火星曾经存在液态水。',
  },
  jupiter: {
    diameter:    '139,820 km',
    distanceFromSun: '7.786 亿 km',
    type:        '气态巨行星',
    temperature: '约 -145°C（云顶）',
    description: '木星是太阳系中最大的行星，质量超过其他行星总和的2.5倍。著名的大红斑是一个持续了数百年之久的风暴系统。木星拥有强大的磁场和超过90颗已知卫星。',
  },
  saturn: {
    diameter:    '116,460 km',
    distanceFromSun: '14.34 亿 km',
    type:        '气态巨行星',
    temperature: '约 -178°C（云顶）',
    description: '土星以其壮丽的环系统闻名于世，由数十亿冰碎片和岩石颗粒组成。它是太阳系中密度最低的行星，平均密度甚至小于水——理论上能浮在水面上。',
  },
  uranus: {
    diameter:    '50,724 km',
    distanceFromSun: '28.71 亿 km',
    type:        '冰巨行星',
    temperature: '约 -224°C（云顶）',
    description: '天王星是太阳系中温度最低的行星。其自转轴几乎平行于公转平面，像一个"躺着"旋转的球。这种极端的轴倾斜可能是远古时期一次巨大碰撞造成的。',
  },
  neptune: {
    diameter:    '49,244 km',
    distanceFromSun: '45.04 亿 km',
    type:        '冰巨行星',
    temperature: '约 -218°C（云顶）',
    description: '海王星是太阳系中距离太阳最远的行星，拥有太阳系中最强的风暴，风速可超过2,100公里/小时。它美丽的蓝色来自大气中的甲烷。',
  },
};

/* ================================================================
   EXTEND PLANET DATA WITH INFO
   ================================================================ */
function extendPlanetData() {
  const planetData = window.planetData;
  if (!planetData) return;

  for (const p of planetData) {
    const extra = extraPlanetInfo[p.name];
    if (extra) {
      p.info = { ...extra };
      // Resolve moon list from simulation
      const simMoons = (window.moonData || []).filter(m => m.planetKey === p.name);
      if (simMoons.length > 0) {
        p.info.moons = simMoons.map(m => {
          const labels = { luna:'月球', io:'木卫一(Io)', europa:'木卫二(Europa)',
                           ganymede:'木卫三(Ganymede)', callisto:'木卫四(Callisto)',
                           titan:'土卫六(Titan)' };
          return labels[m.name] || m.name;
        });
      } else {
        p.info.moons = ['无'];
      }
    }
  }
}

/* ================================================================
   DOM ELEMENTS
   ================================================================ */
let infoPanel, infoBody, tooltipDiv, speedSlider, speedValue;

function cacheDom() {
  infoPanel  = document.getElementById('info-panel');
  infoBody   = infoPanel ? infoPanel.querySelector('.info-body') : null;
  speedSlider = document.getElementById('speed-slider');
  speedValue  = document.getElementById('speed-value');

  // Create tooltip div
  tooltipDiv = document.createElement('div');
  tooltipDiv.id = 'planet-tooltip';
  tooltipDiv.className = 'planet-tooltip';
  document.body.appendChild(tooltipDiv);

  // Create close button for info panel if not present
  if (infoPanel && !infoPanel.querySelector('.info-close')) {
    const closeBtn = document.createElement('button');
    closeBtn.className = 'info-close';
    closeBtn.innerHTML = '&times;';
    closeBtn.title = '关闭';
    closeBtn.addEventListener('click', () => {
      hideInfoPanel();
    });
    infoPanel.appendChild(closeBtn);
  }
}

/* ================================================================
   CSS2D LABELS
   ================================================================ */
const labelMap = new Map();  // mesh -> CSS2DObject

function createLabel(text, parentMesh, yOffset) {
  const div = document.createElement('div');
  div.className = 'planet-label';
  div.textContent = text;

  const label = new CSS2DObject(div);
  label.position.set(0, yOffset, 0);
  label.name = parentMesh.name + '_label';
  parentMesh.add(label);

  labelMap.set(parentMesh, label);
  return label;
}

function createAllLabels() {
  const planets = window.planets;
  const planetData = window.planetData;
  if (!planets || !planetData) return;

  for (const data of planetData) {
    const planet = planets[data.name];
    if (!planet || !planet.mesh) continue;
    const yOffset = data.size + 0.6;
    createLabel(data.label, planet.mesh, yOffset);
  }

  // Sun label
  const sunMesh = window.sunGroup
    ? window.sunGroup.getObjectByName('sunSphere')
    : null;
  if (sunMesh) {
    createLabel('太阳', sunMesh, 6.0);
  }
}

/* ================================================================
   RAYCASTER
   ================================================================ */
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

let hoveredObject = null;
const originalScales = new Map();

function collectClickableObjects() {
  const objects = [];

  // Sun mesh
  if (window.sunGroup) {
    const sunMesh = window.sunGroup.getObjectByName('sunSphere');
    if (sunMesh) objects.push(sunMesh);
  }

  // Planet meshes
  if (window.planets) {
    for (const key of Object.keys(window.planets)) {
      const mesh = window.planets[key].mesh;
      if (mesh) objects.push(mesh);
    }
  }

  window.clickableObjects = objects;
}

function setHovered(obj) {
  if (hoveredObject === obj) return;

  // Restore previous
  if (hoveredObject) {
    const origScale = originalScales.get(hoveredObject);
    if (origScale) hoveredObject.scale.copy(origScale);

    // Restore label opacity
    const prevLabel = labelMap.get(hoveredObject);
    if (prevLabel) prevLabel.element.style.opacity = '';

    // Restore emissive if it was a StandardMaterial
    if (hoveredObject.material && hoveredObject.material.emissive) {
      hoveredObject.material.emissive.set(0x000000);
      hoveredObject.material.emissiveIntensity = (hoveredObject.material._origEmissiveIntensity !== undefined)
        ? hoveredObject.material._origEmissiveIntensity : 0;
    }
  }

  hoveredObject = obj;
  document.body.style.cursor = obj ? 'pointer' : '';

  if (obj) {
    // Store original scale
    if (!originalScales.has(obj)) {
      originalScales.set(obj, obj.scale.clone());
    }
    // Scale up
    obj.scale.copy(originalScales.get(obj)).multiplyScalar(1.1);

    // Emissive highlight for StandardMaterial
    if (obj.material && obj.material.emissive !== undefined) {
      if (obj.material._origEmissiveIntensity === undefined) {
        obj.material._origEmissiveIntensity = obj.material.emissiveIntensity || 0;
      }
      obj.material.emissive.set(0x666666);
      obj.material.emissiveIntensity = 0.4;
    }

    // Brighten label
    const label = labelMap.get(obj);
    if (label) label.element.style.opacity = '1';

    // Tooltip
    const name = getObjectDisplayName(obj);
    tooltipDiv.textContent = name;
    tooltipDiv.style.display = 'block';
  } else {
    tooltipDiv.style.display = 'none';
  }
}

function getObjectDisplayName(obj) {
  if (!obj) return '';
  // Check if it's the sun
  if (obj.name === 'sunSphere') return '太阳 Sun';
  // Find planet data
  const pd = window.planetData;
  if (pd) {
    const found = pd.find(p => p.name === obj.name);
    if (found) return found.label + ' ' + found.name.charAt(0).toUpperCase() + found.name.slice(1);
  }
  return obj.name || '';
}

/* ================================================================
   MOUSE EVENTS
   ================================================================ */
function onMouseMove(event) {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  // Move tooltip
  tooltipDiv.style.left = (event.clientX + 16) + 'px';
  tooltipDiv.style.top  = (event.clientY - 10) + 'px';
}

function onClick(event) {
  // Skip if this click is part of a double-click sequence
  if (event.detail === 2) return;

  // Ignore if clicking on UI controls
  if (event.target.closest('#speed-control') ||
      event.target.closest('#info-panel') ||
      event.target.closest('#planet-tooltip')) {
    return;
  }

  raycaster.setFromCamera(mouse, window.camera);
  const objects = window.clickableObjects;
  if (!objects) return;

  const intersects = raycaster.intersectObjects(objects, false);

  if (intersects.length > 0) {
    const obj = intersects[0].object;
    showInfoForObject(obj);
  } else {
    hideInfoPanel();
  }
}

function onDblClick(event) {
  // Ignore if clicking on UI controls
  if (event.target.closest('#speed-control') ||
      event.target.closest('#info-panel') ||
      event.target.closest('#planet-tooltip')) {
    return;
  }

  const dblMouse = new THREE.Vector2();
  dblMouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  dblMouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  const dblRaycaster = new THREE.Raycaster();
  dblRaycaster.setFromCamera(dblMouse, window.camera);
  const clickable = window.clickableObjects || [];
  const intersects = dblRaycaster.intersectObjects(clickable, false);

  if (intersects.length > 0) {
    const obj = intersects[0].object;
    // Check if sun
    if (obj.name === 'sunSphere' || (obj.parent && obj.parent.name === 'sunGroup')) {
      if (typeof window.focusSun === 'function') { window.focusSun(); window._isDragging = false; }
    } else {
      // Find planet index
      const planetData = window.planetData || [];
      for (let i = 0; i < planetData.length; i++) {
        if (obj.name === planetData[i].name) {
          if (typeof window.focusPlanetByIndex === 'function') { window.focusPlanetByIndex(i); window._isDragging = false; }
          break;
        }
      }
    }
  }
}

/* ================================================================
   INFO PANEL
   ================================================================ */
function showInfoForObject(obj) {
  if (!infoPanel || !infoBody) return;

  let info;
  if (obj.name === 'sunSphere') {
    info = { ...sunInfo, nameZh: sunInfo.nameZh, nameEn: sunInfo.nameEn };
  } else {
    const pd = (window.planetData || []).find(p => p.name === obj.name);
    if (!pd || !pd.info) return;
    info = {
      nameZh: pd.label,
      nameEn: pd.name.charAt(0).toUpperCase() + pd.name.slice(1),
      ...pd.info,
    };

    // Track selected planet
    window.selectedPlanet = obj.name;
  }

  // Build info body HTML
  let html = `
    <div class="info-planet-name">
      <span class="info-name-zh">${info.nameZh}</span>
      <span class="info-name-en">${info.nameEn}</span>
    </div>
    <table class="info-table">
      <tr><td class="info-label">类型</td><td>${info.type}</td></tr>
      <tr><td class="info-label">直径</td><td>${info.diameter}</td></tr>
      <tr><td class="info-label">距太阳</td><td>${info.distanceFromSun}</td></tr>
      <tr><td class="info-label">温度</td><td>${info.temperature}</td></tr>
    </table>
    <p class="info-desc">${info.description}</p>
    <p class="info-moons"><span class="info-label">卫星</span> ${Array.isArray(info.moons) ? info.moons.join('、') : info.moons}</p>
  `;

  // Add local date for planets (not sun)
  if (obj.name !== 'sunSphere') {
    const pd = (window.planetData || []).find(p => p.name === obj.name);
    if (pd) {
      const dayLength = 2.0 / (pd.rotationSpeed || 2.0);
      const localDays = (window.simulatedElapsedDays || 0) / dayLength;
      const epoch = window.startDate || new Date('2000-01-01T00:00:00');
      const localDate = new Date(epoch.getTime() + localDays * 86400000);
      const yyyy = localDate.getFullYear();
      const mm = String(localDate.getMonth() + 1).padStart(2, '0');
      const dd = String(localDate.getDate()).padStart(2, '0');
      html += '<p id="info-localdate">本地日期 ' + yyyy + '-' + mm + '-' + dd + ' (1天=' + dayLength.toFixed(3).replace(/\.?0+$/, '') + '地球日)</p>';
    }
  }

  infoBody.innerHTML = html;

  // Show panel with animation
  infoPanel.classList.remove('hidden');
  infoPanel.style.display = '';
}

function hideInfoPanel() {
  if (infoPanel) {
    infoPanel.classList.add('hidden');
  }
  window.selectedPlanet = null;
}

// Exposed for controls.js
window.showPlanetInfo = function(planetName) {
  // Handle sun special case
  if (planetName === 'sun') {
    const sunMesh = window.sunGroup && window.sunGroup.getObjectByName('sunSphere');
    if (sunMesh) {
      showInfoForObject(sunMesh);
    }
    return;
  }
  const planet = window.planets && window.planets[planetName];
  if (planet && planet.mesh) {
    showInfoForObject(planet.mesh);
  }
};

/* ================================================================
   SPEED CONTROL (keyboard-driven, slider binding exists in main.js)
   ================================================================ */
function setupSpeedControl() {
  // main.js already binds the slider → just read initial state
  if (speedSlider) {
    window.timeScale = parseFloat(speedSlider.value) || 1.0;
  }
}

/* ================================================================
   PER-FRAME UPDATE
   ================================================================ */
export function updateUI() {
  // Refresh local date in info panel if visible
  if (infoPanel && infoPanel.style.display !== 'none' && !infoPanel.classList.contains('hidden')) {
    const localDateEl = document.getElementById('info-localdate');
    if (localDateEl && window.selectedPlanet && window.selectedPlanet !== 'sun') {
      const data = window.planetData.find(d => d.name === window.selectedPlanet);
      if (data) {
        const dayLength = 2.0 / (data.rotationSpeed || 2.0);
        const localDays = (window.simulatedElapsedDays || 0) / dayLength;
        const epoch = window.startDate || new Date('2000-01-01T00:00:00');
        const localDate = new Date(epoch.getTime() + localDays * 86400000);
        const yyyy = localDate.getFullYear();
        const mm = String(localDate.getMonth() + 1).padStart(2, '0');
        const dd = String(localDate.getDate()).padStart(2, '0');
        localDateEl.textContent = '本地日期 ' + yyyy + '-' + mm + '-' + dd + ' (1天=' + dayLength.toFixed(3).replace(/\.?0+$/, '') + '地球日)';
      }
    }
  }

  // --- Raycaster hover check ---
  const objects = window.clickableObjects;
  const camera  = window.camera;
  if (objects && camera && objects.length > 0) {
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(objects, false);

    if (intersects.length > 0) {
      setHovered(intersects[0].object);
    } else {
      setHovered(null);
    }
  }

  // --- Label distance scaling ---
  const camPos = camera ? camera.position : null;
  if (camPos) {
    labelMap.forEach((label, mesh) => {
      // Only scale labels that aren't currently hovered
      if (hoveredObject === mesh) return;

      const worldPos = new THREE.Vector3();
      mesh.getWorldPosition(worldPos);
      const dist = camPos.distanceTo(worldPos);
      // Scale between 0.5 (far) and 1.0 (near), for distances between 10 and 80
      const scale = THREE.MathUtils.clamp(1.0 - (dist - 10) / 70, 0.5, 1.0);
      const opacity = 0.4 + scale * 0.3;
      label.element.style.opacity = String(opacity);
      label.element.style.fontSize = (12 * scale) + 'px';
    });

    // Ensure hovered label is bright
    if (hoveredObject) {
      const hl = labelMap.get(hoveredObject);
      if (hl) {
        hl.element.style.opacity = '1';
        hl.element.style.fontSize = '14px';
      }
    }
  }
}

/* ================================================================
   INIT
   ================================================================ */
export function initUI() {
  cacheDom();

  // Extend planet data with detailed info
  extendPlanetData();

  // Planet select + focus button
  const planetSelect = document.getElementById('planet-select');
  const focusBtn = document.getElementById('focus-btn');
  if (planetSelect && focusBtn) {
    // Populate options: 太阳 first, then 8 planets
    const pd = window.planetData;
    if (pd) {
      // 太阳 option
      const sunOpt = document.createElement('option');
      sunOpt.value = '-1';
      sunOpt.textContent = '太阳';
      planetSelect.appendChild(sunOpt);
      // Planet options
      pd.forEach((p, i) => {
        const opt = document.createElement('option');
        opt.value = String(i);
        opt.textContent = p.label;
        planetSelect.appendChild(opt);
      });
    }

    // Bind focus button
    focusBtn.addEventListener('click', () => {
      const val = planetSelect.value;
      if (val === '') return;
      const idx = parseInt(val, 10);
      if (idx === -1) {
        if (typeof window.focusSun === 'function') window.focusSun();
      } else if (idx >= 0 && idx <= 7) {
        if (typeof window.focusPlanetByIndex === 'function') window.focusPlanetByIndex(idx);
      }
    });
  }

  // CSS2D labels
  createAllLabels();

  // Raycaster objects
  collectClickableObjects();

  // Mouse events
  window.addEventListener('mousemove', onMouseMove, { passive: true });
  window.addEventListener('click', onClick);
  window.addEventListener('dblclick', onDblClick);

  // Speed control
  setupSpeedControl();

  // Expose raycaster & mouse for external use
  window.raycaster = raycaster;
  window.mouse    = mouse;

  console.log('[ui] UI system initialized — %d labels, %d clickable objects',
    labelMap.size,
    (window.clickableObjects || []).length
  );
}
