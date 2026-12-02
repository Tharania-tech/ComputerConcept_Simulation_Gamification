/* =====================================================
   LAB-ENGINE.JS
   Drag-and-drop game engine for 48 labs + Three.js 3D models.
   Lab content lives in lab-data.js
   ===================================================== */

/* ══════════════════════════════════════════════════════
   INIT LAB + INTERACTIVE 3D THREE.JS SCENES
   ══════════════════════════════════════════════════════ */
function initLab(slug, id, color) {
  window.LAB_SLUG  = slug;
  window.LAB_ID    = id;
  window.LAB_COLOR = color;

  spawnParticles(color);
  init3DScene(slug, color);
  renderKnowledge(slug);
}

function init3DScene(slug, color) {
  const canvas = document.getElementById('labCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const width = canvas.clientWidth || 840;
  const height = canvas.clientHeight || 360;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
  camera.position.set(0, 0.2, 5.4);

  const hex = parseInt((color || '#EB7A15').replace('#', ''), 16);

  scene.add(new THREE.AmbientLight(0xffffff, 0.78));
  const keyLight = new THREE.DirectionalLight(0xffffff, 0.9);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);
  const accentLight = new THREE.PointLight(hex, 1.3, 20);
  accentLight.position.set(-4, 2, 4);
  scene.add(accentLight);

  let mainObj;
  const scientistSlugs = ['dennis-ritchie','edsger-dijkstra','ken-thompson','john-von-neumann'];
  const binarySlugs    = ['binary-place-values','variables-boxes','slide-rule-sandbox','barcode-blunder-fix'];
  const networkSlugs   = ['internet-guide-lab','internet-introduction','web-weaver-lab','cyber-shield-challenge','digital-kindness-lab'];
  const robotSlugs     = ['robot-helpers','robotics-workshop','robot-arm-slip','lightbot-debug-lab','ai-friends','ai-learning-basics','machine-learning-garden'];

  if (slug === 'apollo-landing-save') {
    mainObj = buildRocket3D(scene);
  } else if (slug === 'antikythera-mechanism') {
    mainObj = buildEniac3D(scene);
  } else if (slug === 'picture-data-lab' || slug === 'drawing-adventures') {
    mainObj = buildShapes3D(scene);
  } else if (slug === 'digital-assistant-watch' || slug === 'digital-watch-delay' || slug === 'smart-tv' || slug === 'adventure-apps') {
    mainObj = buildMobile3D(scene, hex, slug.includes('watch'));
  } else if (scientistSlugs.includes(slug)) {
    mainObj = buildScientist3D(scene, hex);
  } else if (binarySlugs.includes(slug)) {
    mainObj = buildBinary3D(scene, hex);
  } else if (networkSlugs.includes(slug)) {
    mainObj = buildNetwork3D(scene, hex);
  } else if (robotSlugs.includes(slug)) {
    mainObj = buildRobot3D(scene, hex);
  } else {
    mainObj = buildDefault3D(scene, hex);
  }

  // Soft floating 3D sparkles
  const pGeo = new THREE.BufferGeometry();
  const pArr = new Float32Array(90 * 3);
  for (let i = 0; i < 90; i++) {
    pArr[i*3]   = (Math.random() - 0.5) * 9;
    pArr[i*3+1] = (Math.random() - 0.5) * 5;
    pArr[i*3+2] = (Math.random() - 0.5) * 4;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
  scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: hex, size: 0.08, transparent: true, opacity: 0.55 })));

  // Mouse drag to spin 3D model
  let dragging = false, prevX = 0, prevY = 0, rotOffsetX = 0, rotOffsetY = 0;
  canvas.addEventListener('pointerdown', e => { dragging = true; prevX = e.clientX; prevY = e.clientY; });
  window.addEventListener('pointerup', () => { dragging = false; });
  window.addEventListener('pointermove', e => {
    if (!dragging) return;
    rotOffsetY += (e.clientX - prevX) * 0.01;
    rotOffsetX += (e.clientY - prevY) * 0.01;
    prevX = e.clientX; prevY = e.clientY;
  });

  let t = 0;
  (function animate() {
    requestAnimationFrame(animate);
    t += 0.018;
    if (mainObj) {
      mainObj.rotation.y = Math.sin(t * 0.6) * 0.45 + rotOffsetY;
      mainObj.rotation.x = Math.sin(t * 0.4) * 0.12 + rotOffsetX;
      mainObj.position.y = Math.sin(t * 1.4) * 0.14;
      if (mainObj.userData && typeof mainObj.userData.tick === 'function') {
        mainObj.userData.tick(t);
      }
    }
    renderer.render(scene, camera);
  })();
}

/* Lab 3: Cute 3D Animated Gadget Friend */
function buildGadgetFriend3D(scene) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshPhongMaterial({ color: 0x3ba3e8, shininess: 140 });
  const screenMat = new THREE.MeshPhongMaterial({ color: 0xf4fbff, shininess: 80 });
  const goldMat = new THREE.MeshPhongMaterial({ color: 0xffd166, shininess: 160 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.3, 0.36), bodyMat);
  g.add(body);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.8, 0.08), screenMat);
  screen.position.z = 0.18;
  g.add(screen);

  // Cute Eyes
  const eyeMat = new THREE.MeshPhongMaterial({ color: 0x263552 });
  [-0.3, 0.3].forEach(x => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), eyeMat);
    eye.position.set(x, 0.28, 0.23);
    g.add(eye);
  });

  // Smile bar
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.05, 10, 24, Math.PI), eyeMat);
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.05, 0.23);
  g.add(smile);

  // Antenna + Glowing Bobble
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.45, 12), bodyMat);
  stem.position.set(0, 1.35, 0);
  g.add(stem);
  const bobble = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), new THREE.MeshPhongMaterial({ color: 0xff7aa2, emissive: 0xff7aa2, emissiveIntensity: 0.25 }));
  bobble.position.set(0, 1.62, 0);
  g.add(bobble);

  // Waving Arms
  const leftArm = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.75, 12), goldMat);
  leftArm.position.set(-1.1, 0.1, 0);
  leftArm.rotation.z = 0.6;
  g.add(leftArm);

  const rightArm = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.75, 12), goldMat);
  rightArm.position.set(1.1, 0.1, 0);
  rightArm.rotation.z = -0.6;
  g.add(rightArm);

  // Orbiting mini icons
  const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.22), goldMat);
  g.add(orb);

  g.userData.tick = (t) => {
    leftArm.rotation.z = 0.7 + Math.sin(t * 3.5) * 0.35;
    rightArm.rotation.z = -0.7 - Math.sin(t * 3.5) * 0.35;
    orb.position.set(Math.cos(t * 1.5) * 1.9, Math.sin(t * 2) * 0.7, Math.sin(t * 1.5) * 0.9);
    orb.rotation.y = t * 2;
  };
  scene.add(g);
  return g;
}

function buildAbacus3D(scene) {
  const g = new THREE.Group();
  const frameMat = new THREE.MeshPhongMaterial({ color: 0xb66b33, shininess: 90 });
  const rodMat = new THREE.MeshPhongMaterial({ color: 0x6b4423 });
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 0.28), frameMat);
  topBar.position.y = 1.1;
  const botBar = topBar.clone();
  botBar.position.y = -1.1;
  const leftPost = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.4, 0.28), frameMat);
  leftPost.position.x = -1.5;
  const rightPost = leftPost.clone();
  rightPost.position.x = 1.5;
  g.add(topBar, botBar, leftPost, rightPost);

  const beadColors = [0xff6b6b, 0xffd166, 0x2bb8a8];
  const beads = [];
  [-0.55, 0, 0.55].forEach((y, rIdx) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.9, 10), rodMat);
    rod.rotation.z = Math.PI / 2;
    rod.position.y = y;
    g.add(rod);
    for (let i = 0; i < 4; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), new THREE.MeshPhongMaterial({ color: beadColors[rIdx], shininess: 140 }));
      b.position.set(-0.9 + i * 0.52, y, 0);
      b.userData = { baseX: -0.9 + i * 0.52, phase: i + rIdx };
      g.add(b);
      beads.push(b);
    }
  });
  g.userData.tick = (t) => {
    beads.forEach(b => { b.position.x = b.userData.baseX + Math.sin(t * 2 + b.userData.phase) * 0.16; });
  };
  scene.add(g);
  return g;
}

function buildRocket3D(scene) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 1.8, 24), new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 140 }));
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.85, 24), new THREE.MeshPhongMaterial({ color: 0xee5535, shininess: 140 }));
  nose.position.y = 1.32;
  const windowMesh = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), new THREE.MeshPhongMaterial({ color: 0x5ec8ff, shininess: 160 }));
  windowMesh.position.set(0, 0.3, 0.35);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.75, 16), new THREE.MeshPhongMaterial({ color: 0xffb703, emissive: 0xff6b00, emissiveIntensity: 0.5 }));
  flame.rotation.x = Math.PI;
  flame.position.y = -1.25;
  g.add(body, nose, windowMesh, flame);
  [-0.52, 0.52].forEach(x => {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.65, 0.12), new THREE.MeshPhongMaterial({ color: 0xee5535 }));
    fin.position.set(x, -0.65, 0);
    g.add(fin);
  });
  g.userData.tick = (t) => { flame.scale.y = 0.85 + Math.sin(t * 14) * 0.25; };
  scene.add(g);
  return g;
}

function buildEniac3D(scene) {
  const g = new THREE.Group();
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.8, 0.8), new THREE.MeshPhongMaterial({ color: 0x4d5669, shininess: 90 }));
  g.add(cab);
  const tubes = [];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 4; c++) {
      const tube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.36, 12),
        new THREE.MeshPhongMaterial({ color: 0xff8c42, emissive: 0xff5500, emissiveIntensity: 0.45 })
      );
      tube.position.set(-0.75 + c * 0.5, 0.35 - r * 0.65, 0.45);
      tube.rotation.x = Math.PI / 2;
      g.add(tube);
      tubes.push(tube);
    }
  }
  g.userData.tick = (t) => {
    tubes.forEach((tb, i) => { tb.material.emissiveIntensity = 0.25 + 0.45 * Math.abs(Math.sin(t * 3 + i)); });
  };
  scene.add(g);
  return g;
}

function buildShapes3D(scene) {
  const g = new THREE.Group();
  const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.58, 24, 24), new THREE.MeshPhongMaterial({ color: 0x4a80e2, shininess: 160 }));
  s1.position.set(-1.1, 0, 0);
  const s2 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 0.95), new THREE.MeshPhongMaterial({ color: 0xffd166, shininess: 150 }));
  s2.position.set(0, 0.25, 0);
  const s3 = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.15, 4), new THREE.MeshPhongMaterial({ color: 0xff6b57, shininess: 150 }));
  s3.position.set(1.15, -0.05, 0);
  g.add(s1, s2, s3);
  g.userData.tick = (t) => { s2.rotation.y = t; s3.rotation.y = -t; };
  scene.add(g);
  return g;
}

function buildMobile3D(scene, hex, isWatch) {
  const g = new THREE.Group();
  if (isWatch) {
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.85, 2.5, 0.2), new THREE.MeshPhongMaterial({ color: 0x4d8a91 })));
    g.add(new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.35, 0.38), new THREE.MeshPhongMaterial({ color: 0x263242, shininess: 150 })));
    const face = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.1, 0.06), new THREE.MeshPhongMaterial({ color: 0xe6fafc }));
    face.position.z = 0.2;
    g.add(face);
  } else {
    g.add(new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.2, 0.22), new THREE.MeshPhongMaterial({ color: 0x3b4563, shininess: 140 })));
    const scr = new THREE.Mesh(new THREE.BoxGeometry(1.28, 1.85, 0.06), new THREE.MeshPhongMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.15 }));
    scr.position.z = 0.11;
    g.add(scr);
  }
  scene.add(g);
  return g;
}

function buildScientist3D(scene, hex) {
  const g = new THREE.Group();
  const outer = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.2, 12, 48), new THREE.MeshPhongMaterial({ color: hex, shininess: 180 }));
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.28, 24), new THREE.MeshPhongMaterial({ color: 0xffd166, shininess: 180 }));
  hub.rotation.x = Math.PI / 2;
  g.add(outer, hub);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.24), new THREE.MeshPhongMaterial({ color: hex, shininess: 160 }));
    tooth.position.set(Math.cos(a) * 1.35, Math.sin(a) * 1.35, 0);
    tooth.rotation.z = a + Math.PI / 2;
    g.add(tooth);
  }
  g.userData.tick = (t) => { g.rotation.z = t * 0.5; };
  scene.add(g);
  return g;
}

function buildBinary3D(scene, hex) {
  const g = new THREE.Group();
  const bits = [1, 0, 1, 1, 0, 1];
  const cubes = [];
  bits.forEach((b, i) => {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.68, 0.35),
      new THREE.MeshPhongMaterial({ color: b ? hex : 0xffd166, shininess: 140 })
    );
    m.position.set((i - 2.5) * 0.68, 0, 0);
    g.add(m);
    cubes.push(m);
  });
  g.userData.tick = (t) => { cubes.forEach((c, i) => { c.position.y = Math.sin(t * 3 + i) * 0.22; }); };
  scene.add(g);
  return g;
}

function buildNetwork3D(scene, hex) {
  const g = new THREE.Group();
  const center = new THREE.Mesh(new THREE.SphereGeometry(0.45, 20, 20), new THREE.MeshPhongMaterial({ color: 0xffd166, shininess: 160 }));
  g.add(center);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * 1.65, y = Math.sin(a) * 1.25;
    const n = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), new THREE.MeshPhongMaterial({ color: hex, shininess: 150 }));
    n.position.set(x, y, 0);
    g.add(n);
    const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,0), new THREE.Vector3(x,y,0)]);
    g.add(new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: hex })));
  }
  scene.add(g);
  return g;
}

function buildRobot3D(scene, hex) {
  const g = new THREE.Group();
  const mat = new THREE.MeshPhongMaterial({ color: hex, shininess: 140 });
  g.add(new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.15, 0.65), mat));
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.78, 0.68), mat);
  head.position.y = 1.02;
  g.add(head);
  [-0.22, 0.22].forEach(x => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), new THREE.MeshPhongMaterial({ color: 0x5ef2ff, emissive: 0x00d4ff, emissiveIntensity: 0.45 }));
    eye.position.set(x, 1.06, 0.36);
    g.add(eye);
  });
  [-0.78, 0.78].forEach(x => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.85, 0.3), new THREE.MeshPhongMaterial({ color: 0xffd166 }));
    arm.position.set(x, 0.05, 0);
    g.add(arm);
  });
  scene.add(g);
  return g;
}

function buildDefault3D(scene, hex) {
  const g = new THREE.Group();
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.88, 0.28, 110, 16), new THREE.MeshPhongMaterial({ color: hex, shininess: 150 }));
  g.add(knot);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), new THREE.MeshPhongMaterial({ color: 0xffd166, shininess: 150 }));
    s.position.set(Math.cos(a) * 1.75, Math.sin(a) * 1.45, 0);
    g.add(s);
  }
  scene.add(g);
  return g;
}

/* ── Knowledge Cards ── */
function renderKnowledge(slug) {
  const data = LAB_DATA[slug];
  if (!data) return;
  const container = document.getElementById('knowledgeCards');
  if (!container || !data.knowledge) return;
  container.innerHTML = '';
  window._currentHint = data.hint || '';
  data.knowledge.forEach((k, i) => {
    const card = document.createElement('div');
    card.className = 'knowledge-card';
    card.style.animationDelay = `${i * 0.08}s`;
    card.innerHTML = `<div class="kc-icon">${k.icon}</div><div class="kc-title">${k.title}</div><div class="kc-text">${k.text}</div>`;
    container.appendChild(card);
  });
}

/* ══════════════════════════════════════════════════════
   DRAG-AND-DROP CORE  (mouse + touch via pointer events,
   with tap-a-card-then-tap-a-box fallback)
   ══════════════════════════════════════════════════════ */
const shuffle = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const mk = (cls, html) => { const d = document.createElement('div'); d.className = cls; if (html !== undefined) d.innerHTML = html; return d; };

function zoneAt(x, y) {
  const el = document.elementFromPoint(x, y);
  return el ? el.closest('.lx-zone') : null;
}

function enableDrag(card, cb) {
  card.classList.add('lx-card');
  card.addEventListener('pointerdown', e => {
    if (card.dataset.locked || e.button > 0) return;
    e.preventDefault();
    const r = card.getBoundingClientRect();
    const sx = e.clientX, sy = e.clientY, ox = sx - r.left, oy = sy - r.top;
    let ghost = null, over = null;
    const move = ev => {
      if (!ghost) {
        if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
        ghost = card.cloneNode(true);
        ghost.classList.add('lx-ghost');
        ghost.style.width = r.width + 'px';
        document.body.appendChild(ghost);
        card.classList.add('lx-dragging');
      }
      ghost.style.left = (ev.clientX - ox) + 'px';
      ghost.style.top = (ev.clientY - oy) + 'px';
      const z = zoneAt(ev.clientX, ev.clientY);
      if (over && over !== z) over.classList.remove('over');
      if (z) z.classList.add('over');
      over = z;
    };
    const end = ev => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      if (over) over.classList.remove('over');
      if (ghost) {
        const z = zoneAt(ev.clientX, ev.clientY);
        ghost.remove();
        card.classList.remove('lx-dragging');
        if (z) cb(z, false);
      } else {
        cb(null, true);
      }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  });
}

/* attempt(card, zone) is called for both drag-drop and tap-tap */
function Dnd(attempt) {
  let sel = null;
  const clear = () => { if (sel) sel.classList.remove('sel'); sel = null; };
  return {
    card(el) {
      enableDrag(el, (zone, click) => {
        if (click) {
          if (sel === el) { clear(); return; }
          clear(); sel = el; el.classList.add('sel');
        } else if (zone) { clear(); attempt(el, zone); }
      });
    },
    zone(el) {
      el.classList.add('lx-zone');
      el.addEventListener('click', () => { if (sel) { const s = sel; clear(); attempt(s, el); } });
    }
  };
}
const shake = el => { el.classList.remove('lx-shake'); void el.offsetWidth; el.classList.add('lx-shake'); };

/* ══════════════════════════════════════════════════════
   GAME RUNNER  – plays each lab as a series of rounds
   ══════════════════════════════════════════════════════ */
window.initGame = function initGame(slug) {
  const data = LAB_DATA[slug];
  const container = document.getElementById('gameContainer');
  if (!data || !container) return;
  container.innerHTML = '';
  const rounds = data.rounds;
  let ri = 0;

  function next() {
    if (ri >= rounds.length) { gameComplete(); container.innerHTML = '<div class="quiz-question">🎉 Lab complete! You finished all ' + rounds.length + ' rounds.</div>'; return; }
    const r = rounds[ri];
    const base = (ri / rounds.length) * 100, span = 100 / rounds.length;
    container.innerHTML = '';
    container.appendChild(mk('lx-round-tag', `Round ${ri + 1} of ${rounds.length}`));
    container.appendChild(mk('quiz-question', esc(r.title)));
    const body = mk('lx-body');
    container.appendChild(body);
    updateProgress(base);
    ENGINES[r.t](r, body, f => updateProgress(base + f * span), () => { ri++; showToast('Round complete!', '✅'); setTimeout(next, 900); });
  }
  next();
};

const ENGINES = {};

/* DROP – categorise / match by dragging */
ENGINES.drop = function (r, body, prog, done) {
  const total = r.items.length; let placed = 0;
  const pool = mk('lx-pool'); const zonesWrap = mk('lx-zones' + (r.one ? ' lx-zones-one' : ''));
  body.append(mk('lx-help', 'Drag each card onto the correct box (or tap a card, then tap a box).'), pool, zonesWrap);
  const dnd = Dnd((card, zone) => {
    const zi = +zone.dataset.zi, ok = +card.dataset.zi === zi;
    if (ok && !(r.one && zone.dataset.full)) {
      if (r.one) { zone.dataset.full = 1; zone.classList.add('done'); }
      zone.querySelector('.lx-zbody').appendChild(mk('lx-chip', '✓ ' + esc(r.items[+card.dataset.i][0])));
      card.remove(); placed++; addScore(10); prog(placed / total);
      if (placed === total) done();
    } else { shake(card); showToast('Not quite – try another box!', '💪'); }
  });
  r.zones.forEach((z, i) => {
    const el = mk('lx-dz', `<div class="lx-ztitle">${esc(z)}</div><div class="lx-zbody"></div>`);
    el.dataset.zi = i; dnd.zone(el); zonesWrap.appendChild(el);
  });
  shuffle(r.items.map((it, i) => [it, i])).forEach(([it, i]) => {
    const c = mk('drag-item lx-pcard', esc(it[0])); c.dataset.zi = it[1]; c.dataset.i = i; dnd.card(c); pool.appendChild(c);
  });
};

/* SEQ – drag steps into numbered slots */
ENGINES.seq = function (r, body, prog, done) {
  const n = r.steps.length; let filled = 0;
  const pool = mk('lx-pool'); const slots = mk('lx-slots');
  body.append(mk('lx-help', 'Drag each step into the correct numbered slot (or tap a step, then a slot).'), pool, slots);
  const dnd = Dnd((card, slot) => {
    if (slot.dataset.full) { shake(card); return; }
    if (+card.dataset.k === +slot.dataset.k) {
      slot.dataset.full = 1; slot.classList.add('done');
      slot.querySelector('.lx-zbody').innerHTML = '✓ ' + esc(r.steps[+card.dataset.k]);
      card.remove(); filled++; addScore(10); prog(filled / n);
      if (filled === n) done();
    } else { shake(card); showToast('That step belongs in a different slot!', '💡'); }
  });
  r.steps.forEach((s, k) => {
    const el = mk('lx-slot', `<span class="lx-num">${k + 1}</span><div class="lx-zbody lx-sbody"></div>`);
    el.dataset.k = k; dnd.zone(el); slots.appendChild(el);
  });
  shuffle(r.steps.map((s, k) => [s, k])).forEach(([s, k]) => {
    const c = mk('drag-item lx-pcard', esc(s)); c.dataset.k = k; dnd.card(c); pool.appendChild(c);
  });
};

/* QUIZ – multiple choice (optionally with a mountain-climb tracker) */
ENGINES.quiz = function (r, body, prog, done) {
  let qi = 0; const qs = r.qs;
  function show() {
    if (qi >= qs.length) { done(); return; }
    const [q, opts, ans] = qs[qi];
    const order = shuffle(opts.map((o, i) => [o, i]));
    body.innerHTML = '';
    if (r.climb) {
      const track = mk('lx-climb');
      for (let i = qs.length; i >= 0; i--) track.appendChild(mk('lx-step' + (i === qi ? ' here' : ''), i === qi ? '🧗' : (i === qs.length ? '🚩' : '▫️')));
      body.appendChild(track);
    }
    body.appendChild(mk('lx-qtext', esc(q)));
    const wrap = mk('quiz-options'); const fb = mk('quiz-feedback');
    order.forEach(([o, i]) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'quiz-option'; b.innerHTML = esc(o);
      b.onclick = () => {
        wrap.querySelectorAll('button').forEach(x => x.disabled = true);
        if (i === ans) { b.classList.add('correct'); fb.textContent = '✅ Correct! Great job!'; fb.className = 'quiz-feedback correct-fb'; addScore(10); }
        else { b.classList.add('wrong'); wrap.querySelectorAll('button').forEach((x, k) => { if (order[k][1] === ans) x.classList.add('correct'); }); fb.textContent = '❌ Not quite – see the green answer!'; fb.className = 'quiz-feedback wrong-fb'; }
        setTimeout(() => { qi++; prog(qi / qs.length); show(); }, 1300);
      };
      wrap.appendChild(b);
    });
    body.append(wrap, fb, mk('lx-help', `Question ${qi + 1} of ${qs.length}`));
  }
  show();
};

/* BINARY – drag 0/1 tokens into place-value slots */
ENGINES.binary = function (r, body, prog, done) {
  let ni = 0; const vals = [8, 4, 2, 1]; let bits;
  function show() {
    if (ni >= r.nums.length) { done(); return; }
    const target = r.nums[ni]; bits = [null, null, null, null];
    body.innerHTML = `<div class="lx-qtext">Make the number <b class="lx-big">${target}</b> in binary</div>`;
    const pool = mk('lx-pool'); const slots = mk('lx-bslots'); const info = mk('lx-help', 'Current value: 0');
    const upd = () => {
      const sum = bits.reduce((a, b, i) => a + (b ? vals[i] : 0), 0);
      info.innerHTML = `Binary <b>${bits.map(b => b === null ? '_' : b).join('')}</b> = <b>${sum}</b>`;
      if (bits.every(b => b !== null)) {
        if (sum === target) { addScore(20); info.innerHTML += ' ✅'; prog((ni + 1) / r.nums.length); ni++; setTimeout(show, 1100); }
        else { showToast(`That makes ${sum}. Try again!`, '💡'); }
      }
    };
    const dnd = Dnd((card, slot) => {
      const i = +slot.dataset.i; bits[i] = +card.dataset.v;
      slot.querySelector('.lx-bval').textContent = card.dataset.v; slot.classList.add('done'); upd();
    });
    vals.forEach((v, i) => { const s = mk('lx-bslot', `<div class="lx-bplace">${v}</div><div class="lx-bval">?</div>`); s.dataset.i = i; dnd.zone(s); slots.appendChild(s); });
    [0, 1].forEach(v => { const c = mk('drag-item lx-pcard lx-token', String(v)); c.dataset.v = v; dnd.card(c); pool.appendChild(c); });
    body.append(mk('lx-help', 'Drag a 0 or a 1 into each slot. You can replace a digit any time.'), pool, slots, info);
  }
  show();
};

/* ROBOT – drag arrow instructions to program the robot */
ENGINES.robot = function (r, body, prog, done) {
  let li = 0;
  const DIR = { U: [0, -1, '⬆️'], D: [0, 1, '⬇️'], L: [-1, 0, '⬅️'], R: [1, 0, '➡️'] };
  function level() {
    if (li >= r.levels.length) { done(); return; }
    const lv = r.levels[li]; const prog_ = Array(lv.slots).fill(null); if (lv.pre) lv.pre.forEach((d, i) => prog_[i] = d);
    body.innerHTML = '';
    body.appendChild(mk('lx-help', `Level ${li + 1} of ${r.levels.length} – ${esc(lv.note)}`));
    const grid = mk('lx-grid'); grid.style.gridTemplateColumns = `repeat(${lv.w}, 54px)`;
    const cells = [];
    for (let y = 0; y < lv.h; y++) for (let x = 0; x < lv.w; x++) {
      const wall = lv.walls.some(w => w[0] === x && w[1] === y);
      const c = mk('lx-cell' + (wall ? ' wall' : ''), wall ? '🧱' : (x === lv.goal[0] && y === lv.goal[1] ? '⭐' : '')); cells.push(c); grid.appendChild(c);
    }
    const cellAt = (x, y) => cells[y * lv.w + x];
    let rx = lv.start[0], ry = lv.start[1];
    const robot = mk('lx-robot', '🤖');
    const place = () => { const c = cellAt(rx, ry); c.appendChild(robot); };
    place();
    const slotsEl = mk('lx-pslots'); const pool = mk('lx-pool'); const msg = mk('lx-help', '');
    const dnd = Dnd((card, slot) => { prog_[+slot.dataset.i] = card.dataset.d; draw(); });
    function draw() {
      slotsEl.innerHTML = '';
      prog_.forEach((d, i) => {
        const s = mk('lx-pslot' + (d ? ' filled' : ''), d ? DIR[d][2] : `${i + 1}`); s.dataset.i = i; dnd.zone(s);
        s.title = 'Drop here. Tap a filled slot with nothing selected to clear.';
        s.addEventListener('dblclick', () => { prog_[i] = null; draw(); });
        slotsEl.appendChild(s);
      });
    }
    Object.keys(DIR).forEach(d => { const c = mk('drag-item lx-pcard lx-token', DIR[d][2]); c.dataset.d = d; dnd.card(c); pool.appendChild(c); });
    const run = document.createElement('button'); run.type = 'button'; run.className = 'btn-next'; run.textContent = '▶ Run program';
    const clr = document.createElement('button'); clr.type = 'button'; clr.className = 'btn-restart'; clr.textContent = '🧹 Clear'; clr.onclick = () => { prog_.fill(null); draw(); };
    run.onclick = async () => {
      if (prog_.some(d => !d)) { msg.textContent = 'Fill every slot first!'; return; }
      run.disabled = true; rx = lv.start[0]; ry = lv.start[1]; place();
      for (const d of prog_) {
        await new Promise(res => setTimeout(res, 500));
        const nx = rx + DIR[d][0], ny = ry + DIR[d][1];
        if (nx < 0 || ny < 0 || nx >= lv.w || ny >= lv.h || lv.walls.some(w => w[0] === nx && w[1] === ny)) { msg.textContent = '💥 Bump! The robot hit a wall.'; shake(robot); continue; }
        rx = nx; ry = ny; place();
      }
      await new Promise(res => setTimeout(res, 300));
      if (rx === lv.goal[0] && ry === lv.goal[1]) { msg.textContent = '🎉 The robot reached the star!'; addScore(25); li++; prog(li / r.levels.length); setTimeout(level, 1200); }
      else { msg.textContent = '😅 Not at the star yet. Debug your instructions and try again!'; run.disabled = false; }
    };
    body.append(grid, mk('lx-help', 'Drag arrows into the program slots (double-click a slot to clear it):'), slotsEl, pool, mk('lx-actions'), msg);
    body.querySelector('.lx-actions').append(run, clr);
    draw();
  }
  level();
};

/* SORT – drag to reorder, then watch sorting methods animate */
ENGINES.sort = function (r, body, prog, done) {
  const asc = Math.random() < 0.5; let arr = shuffle([7, 3, 9, 1, 5, 8, 2]);
  const goal = [...arr].sort((a, b) => asc ? a - b : b - a);
  body.innerHTML = '';
  const row = mk('lx-sortrow'); const msg = mk('lx-help', '');
  body.append(mk('lx-help', `Drag a card onto another card to swap them. Order them <b>${asc ? 'ascending (small → big)' : 'descending (big → small)'}</b>.`), row, msg);
  const dnd = Dnd((card, tgt) => { const a = +card.dataset.i, b = +tgt.dataset.i; if (a === b) return; [arr[a], arr[b]] = [arr[b], arr[a]]; draw(); });
  function draw(hi) {
    row.innerHTML = '';
    arr.forEach((v, i) => {
      const c = mk('drag-item lx-numcard', `<span>${v}</span><i style="height:${v * 9}px"></i>`); c.dataset.i = i;
      if (hi && hi.includes(i)) c.classList.add('hi');
      if (!locked) dnd.card(c);
      dnd.zone(c); row.appendChild(c);
    });
  }
  let locked = false; draw();
  const check = document.createElement('button'); check.type = 'button'; check.className = 'btn-next'; check.textContent = '✓ Check order';
  const act = mk('lx-actions'); act.appendChild(check); body.appendChild(act);
  check.onclick = () => {
    if (arr.every((v, i) => v === goal[i])) {
      addScore(20); locked = true; draw(); check.remove(); prog(0.6);
      msg.innerHTML = '✅ Sorted! Now pick a sorting method and watch the cards race into place:';
      const methods = { Bubble: bubble, Selection: selection, Insertion: insertion };
      Object.keys(methods).forEach(m => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'btn-hint'; b.textContent = `${m} sort`;
        b.onclick = async () => { act.querySelectorAll('button').forEach(x => x.disabled = true); arr = shuffle([7, 3, 9, 1, 5, 8, 2]); draw(); await methods[m](); msg.textContent = `✅ ${m} sort finished!`; act.querySelectorAll('button').forEach(x => x.disabled = false); };
        act.appendChild(b);
      });
      const fin = document.createElement('button'); fin.type = 'button'; fin.className = 'btn-next'; fin.textContent = 'Finish ✓'; fin.onclick = () => done(); act.appendChild(fin);
    } else { showToast('Not sorted yet – keep swapping!', '💡'); }
  };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const gt = (a, b) => asc ? a > b : a < b;
  async function bubble() { for (let i = 0; i < arr.length - 1; i++) for (let j = 0; j < arr.length - 1 - i; j++) { draw([j, j + 1]); await wait(260); if (gt(arr[j], arr[j + 1])) { [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]; draw([j, j + 1]); await wait(260); } } draw(); }
  async function selection() { for (let i = 0; i < arr.length - 1; i++) { let m = i; for (let j = i + 1; j < arr.length; j++) { draw([m, j]); await wait(200); if (gt(arr[m], arr[j])) m = j; } if (m !== i) { [arr[i], arr[m]] = [arr[m], arr[i]]; draw([i, m]); await wait(320); } } draw(); }
  async function insertion() { for (let i = 1; i < arr.length; i++) { let j = i; while (j > 0 && gt(arr[j - 1], arr[j])) { [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]]; draw([j - 1, j]); await wait(280); j--; } } draw(); }
};

/* SEARCH – binary search by dragging the magnifier to the middle */
ENGINES.search = function (r, body, prog, done) {
  let lo = 0, hi = r.list.length - 1, steps = 0;
  body.innerHTML = '';
  const row = mk('lx-sortrow'); const msg = mk('lx-help', `🎯 Target: <b>${r.target}</b>. Search the sorted list by checking the <b>middle</b> of the remaining cards.`);
  const pool = mk('lx-pool'); const tok = mk('drag-item lx-pcard lx-token', '🔍');
  body.append(msg, row, pool); pool.appendChild(tok);
  const dnd = Dnd((card, tgt) => {
    const i = +tgt.dataset.i; const mid = Math.floor((lo + hi) / 2);
    if (i < lo || i > hi) { showToast('That card is already ruled out!', '🚫'); return; }
    if (i !== mid) { shake(tok); showToast('Look at the MIDDLE of the remaining cards!', '✂️'); return; }
    steps++; addScore(10);
    const v = r.list[mid];
    if (v === r.target) { draw(mid); msg.innerHTML = `🎉 Found ${r.target} in only ${steps} steps! Linear search would need ${r.list.indexOf(r.target) + 1}.`; prog(1); setTimeout(done, 1500); return; }
    if (v < r.target) { lo = mid + 1; msg.innerHTML = `${v} is too small → ignore the left half. Check the new middle!`; } else { hi = mid - 1; msg.innerHTML = `${v} is too big → ignore the right half. Check the new middle!`; }
    prog(Math.min(0.9, steps / 4)); draw();
  });
  dnd.card(tok);
  function draw(found) {
    row.innerHTML = '';
    r.list.forEach((v, i) => { const c = mk('lx-numcard lx-searchcard' + (i < lo || i > hi ? ' out' : '') + (i === found ? ' hi' : ''), `<span>${v}</span>`); c.dataset.i = i; dnd.zone(c); row.appendChild(c); });
  }
  draw();
};

/* STACK – PUSH blocks onto the tower by dragging, POP with the button */
ENGINES.stack = function (r, body, prog, done) {
  let oi = 0; const stack = [];
  body.innerHTML = '';
  const instr = mk('lx-instr'); const tower = mk('lx-tower lx-zone', '<div class="lx-tfloor">Tower</div>'); const pool = mk('lx-pool'); const msg = mk('lx-help', '');
  const popBtn = document.createElement('button'); popBtn.type = 'button'; popBtn.className = 'btn-hint'; popBtn.textContent = '⬇️ POP';
  body.append(mk('lx-help', 'Do each instruction in turn: drag the named block onto the tower for PUSH, or press POP to remove the top block.'), instr, tower, pool, popBtn, msg);
  const dnd = Dnd((card, zone) => {
    const op = r.ops[oi]; if (!op) return;
    if (op.startsWith('PUSH') && op.endsWith(card.dataset.b)) { stack.push(card.dataset.b); step(); } else { shake(card); showToast(`Not that one! Instruction: ${op}`, '💡'); }
  });
  dnd.zone(tower);
  r.blocks.forEach(b => { const c = mk('drag-item lx-pcard lx-token', b); c.dataset.b = b; dnd.card(c); pool.appendChild(c); });
  popBtn.onclick = () => {
    const op = r.ops[oi]; if (!op) return;
    if (op === 'POP') { const top = stack.pop(); msg.innerHTML = `Popped ${top} – the LAST block in came out FIRST!`; step(); } else { showToast(`Instruction is ${op} – drag the block!`, '💡'); }
  };
  function step() { addScore(10); oi++; prog(oi / r.ops.length); render(); if (oi >= r.ops.length) setTimeout(done, 1200); }
  function render() {
    instr.innerHTML = r.ops.map((o, i) => `<span class="lx-op ${i < oi ? 'done' : i === oi ? 'now' : ''}">${o}</span>`).join('');
    tower.innerHTML = stack.map((b, i) => `<div class="lx-block ${i === stack.length - 1 ? 'top' : ''}">${b}</div>`).reverse().join('') + '<div class="lx-tfloor">Tower</div>';
  }
  render();
};

/* PIXELS – paint a pixel grid by dragging colour blocks */
ENGINES.pixels = function (r, body, prog, done) {
  const h = r.grid.length, w = r.grid[0].length; const cur = r.grid.map(row => row.split('').map(() => null));
  body.innerHTML = '';
  const mkGrid = (fill) => { const g = mk('lx-pgrid'); g.style.gridTemplateColumns = `repeat(${w}, 38px)`; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = mk('lx-pix'); fill(c, x, y); g.appendChild(c); } return g; };
  const target = mkGrid((c, x, y) => { const k = r.grid[y][x]; c.style.background = k === '.' ? '#fff' : r.colors[k]; });
  target.classList.add('small');
  const msg = mk('lx-help', '');
  const dnd = Dnd((card, cell) => { cur[+cell.dataset.y][+cell.dataset.x] = card.dataset.k; cell.style.background = card.dataset.k === '.' ? '#fff' : r.colors[card.dataset.k]; check(); });
  const canvas = mkGrid((c, x, y) => { c.dataset.x = x; c.dataset.y = y; dnd.zone(c); });
  const pool = mk('lx-pool');
  [...Object.keys(r.colors), '.'].forEach(k => { const c = mk('drag-item lx-pcard lx-token', ''); c.style.background = k === '.' ? '#fff' : r.colors[k]; c.style.minWidth = '56px'; c.textContent = k === '.' ? '⬜' : ''; c.dataset.k = k; dnd.card(c); pool.appendChild(c); });
  body.append(mk('lx-help', 'Copy the picture on the left. Drag colour blocks onto the grid (blank = white).'), mk('lx-twocol'), pool, msg);
  const two = body.querySelector('.lx-twocol'); two.append(mk('lx-pcap', 'Target'), target, mk('lx-pcap', 'Your picture'), canvas);
  function check() {
    let good = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if ((cur[y][x] || '.') === r.grid[y][x]) good++;
    prog(good / (w * h)); msg.textContent = `Pixels correct: ${good} / ${w * h}`;
    if (good === w * h) { addScore(30); setTimeout(done, 900); }
  }
  check();
};
