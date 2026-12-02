/* =====================================================
   HERO3D.JS – Three.js hero scene on the dashboard
   ===================================================== */

(function initHeroScene() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.set(0, 0, 8);

  // Lights
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const dLight = new THREE.DirectionalLight(0x6c63ff, 1.2);
  dLight.position.set(5, 5, 5);
  scene.add(dLight);
  const pLight = new THREE.PointLight(0xff6584, 1, 20);
  pLight.position.set(-4, 2, 3);
  scene.add(pLight);

  // Floating geometries
  const shapes = [];
  const geoFns = [
    () => new THREE.TorusGeometry(0.5, 0.18, 12, 48),
    () => new THREE.OctahedronGeometry(0.5),
    () => new THREE.IcosahedronGeometry(0.5),
    () => new THREE.TetrahedronGeometry(0.5),
    () => new THREE.SphereGeometry(0.4, 16, 16),
    () => new THREE.BoxGeometry(0.6, 0.6, 0.6),
    () => new THREE.ConeGeometry(0.4, 0.8, 8),
    () => new THREE.TorusKnotGeometry(0.35, 0.12, 64, 8),
  ];
  const colors = [0x6c63ff, 0xff6584, 0x43e97b, 0xffd700, 0x38f9d7, 0xff8c42, 0xa78bfa, 0xf59e0b];

  for (let i = 0; i < 12; i++) {
    const geo = geoFns[i % geoFns.length]();
    const mat = new THREE.MeshPhongMaterial({
      color: colors[i % colors.length],
      shininess: 100,
      transparent: true,
      opacity: 0.75,
      wireframe: i % 3 === 2
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2);
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    mesh.userData = {
      vy: (Math.random() - 0.5) * 0.002,
      rx: (Math.random() - 0.5) * 0.02,
      ry: (Math.random() - 0.5) * 0.02,
    };
    scene.add(mesh);
    shapes.push(mesh);
  }

  // Particle field
  const pGeo = new THREE.BufferGeometry();
  const pCount = 200;
  const pPositions = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPositions[i * 3]     = (Math.random() - 0.5) * 20;
    pPositions[i * 3 + 1] = (Math.random() - 0.5) * 4;
    pPositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  const pMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.06, transparent: true, opacity: 0.5 });
  scene.add(new THREE.Points(pGeo, pMat));

  let frame = 0;
  function animate() {
    requestAnimationFrame(animate);
    frame++;
    shapes.forEach(m => {
      m.rotation.x += m.userData.rx;
      m.rotation.y += m.userData.ry;
      m.position.y += m.userData.vy;
      if (Math.abs(m.position.y) > 1.5) m.userData.vy *= -1;
    });
    // Scroll-based camera drift
    camera.position.x = Math.sin(frame * 0.002) * 1.5;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
  });
})();
