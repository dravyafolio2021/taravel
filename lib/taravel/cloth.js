// WebGL cloth: a verlet-simulated length of block-printed linen that falls, sways and parts around the cursor.
import * as THREE from 'three';

function printTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 1024;
  const g = c.getContext('2d');
  g.fillStyle = '#ECE4D4'; g.fillRect(0, 0, 1024, 1024);
  // slub texture
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(120,100,70,${Math.random() * 0.05})`; g.fillRect(Math.random() * 1024, Math.random() * 1024, Math.random() * 30 + 4, 1); }
  // indigo border bands
  g.fillStyle = '#22304F'; g.fillRect(0, 0, 1024, 70); g.fillRect(0, 954, 1024, 70);
  g.fillStyle = '#8E2F25'; g.fillRect(0, 70, 1024, 10); g.fillRect(0, 944, 1024, 10);
  // buti motif grid, slightly irregular like a hand block
  const buti = (x, y, s, col) => {
    g.save(); g.translate(x, y); g.rotate((Math.random() - 0.5) * 0.06); g.fillStyle = col;
    for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.beginPath(); g.ellipse(0, -s * 0.55, s * 0.22, s * 0.42, 0, 0, Math.PI * 2); g.fill(); }
    g.beginPath(); g.arc(0, 0, s * 0.16, 0, Math.PI * 2); g.fillStyle = '#ECE4D4'; g.fill(); g.restore();
  };
  for (let y = 140; y < 920; y += 76) for (let x = 40; x < 1024; x += 76) {
    const off = ((y - 140) / 76) % 2 ? 38 : 0;
    buti(x + off + (Math.random() - 0.5) * 2, y + (Math.random() - 0.5) * 2, 22, Math.random() > 0.08 ? '#22304F' : '#8E2F25');
  }
  // border scallops
  g.fillStyle = '#ECE4D4';
  for (let x = 0; x < 1024; x += 32) { g.beginPath(); g.arc(x + 16, 70, 9, 0, Math.PI); g.fill(); g.beginPath(); g.arc(x + 16, 954, 9, Math.PI, 0); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export function initCloth() {
  const canvas = document.getElementById('clothGl');
  if (!canvas) return () => {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch { return () => {}; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0.1, 7.2);
  scene.add(new THREE.HemisphereLight('#fff7ec', '#cdbfa9', 1.1));
  const key = new THREE.DirectionalLight('#fff1dd', 2.2); key.position.set(3, 4, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); scene.add(key);
  const rim = new THREE.DirectionalLight('#ffd9c2', 0.8); rim.position.set(-4, 2, -3); scene.add(rim);

  // cloth grid
  const W = 3.0, H = 4.0, NX = 34, NY = 44;
  const geo = new THREE.PlaneGeometry(W, H, NX, NY);
  const pos = geo.attributes.position;
  const n = pos.count;
  const cur = new Float32Array(n * 3), prev = new Float32Array(n * 3), rest = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { cur[i * 3] = pos.getX(i); cur[i * 3 + 1] = pos.getY(i); cur[i * 3 + 2] = 0; }
  rest.set(cur); prev.set(cur);
  const pinned = new Uint8Array(n);
  for (let x = 0; x <= NX; x++) pinned[x] = 1; // top row
  const cons = [];
  const idx = (x, y) => y * (NX + 1) + x;
  const dx = W / NX, dy = H / NY;
  for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) {
    if (x < NX) cons.push(idx(x, y), idx(x + 1, y), dx);
    if (y < NY) cons.push(idx(x, y), idx(x, y + 1), dy);
    if (x < NX && y < NY) cons.push(idx(x, y), idx(x + 1, y + 1), Math.hypot(dx, dy));
    if (x > 0 && y < NY) cons.push(idx(x, y), idx(x - 1, y + 1), Math.hypot(dx, dy));
  }
  const mat = new THREE.MeshPhysicalMaterial({ map: printTexture(), side: THREE.DoubleSide, roughness: 0.92, sheen: 0.6, sheenRoughness: 0.8, sheenColor: new THREE.Color('#ffffff') });
  const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = true;
  const group = new THREE.Group(); group.add(mesh); scene.add(group);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, W + 0.5, 24), new THREE.MeshStandardMaterial({ color: '#8a6a45', roughness: 0.5 }));
  rod.rotation.z = Math.PI / 2; rod.position.y = H / 2 + 0.02; group.add(rod);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.12 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -H / 2 - 0.5; floor.receiveShadow = true; scene.add(floor);

  let Wd = 1, Hd = 1;
  const resize = () => {
    const r = canvas.getBoundingClientRect(); Wd = r.width; Hd = r.height;
    renderer.setSize(Wd, Hd, false); camera.aspect = Wd / Hd; camera.updateProjectionMatrix();
    const mob = Wd < 760;
    group.position.x = mob ? 0 : 0.95; group.scale.setScalar(mob ? 0.85 : 1);
    camera.position.z = mob ? 6.4 : 7.2;
  };
  resize(); addEventListener('resize', resize);

  // pointer in cloth space
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const mouse = new THREE.Vector3(99, 99, 0); let mouseActive = 0;
  const onMove = e => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera); const p = new THREE.Vector3();
    if (ray.ray.intersectPlane(plane, p)) { group.worldToLocal(p); mouse.copy(p); mouseActive = 1; }
  };
  canvas.parentElement.addEventListener('pointermove', onMove);
  canvas.parentElement.addEventListener('pointerleave', () => { mouseActive = 0; });

  let wind = 0, scrollWind = 0, lastY = scrollY;
  const onScroll = () => { scrollWind = Math.min(2, scrollWind + Math.abs(scrollY - lastY) * 0.004); lastY = scrollY; };
  addEventListener('scroll', onScroll, { passive: true });

  let visible = false; const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; }); io.observe(canvas);
  let raf, t0 = performance.now();
  const step = (t) => {
    const g = -9.8 * 0.0004, damp = 0.985;
    wind = Math.sin(t * 0.0007) * 0.6 + Math.sin(t * 0.0019) * 0.3 + scrollWind;
    scrollWind *= 0.96;
    for (let i = 0; i < n; i++) {
      if (pinned[i]) continue;
      const k = i * 3;
      const x = cur[k], y = cur[k + 1], z = cur[k + 2];
      const vx = (x - prev[k]) * damp, vy = (y - prev[k + 1]) * damp, vz = (z - prev[k + 2]) * damp;
      prev[k] = x; prev[k + 1] = y; prev[k + 2] = z;
      const fl = Math.sin(t * 0.002 + y * 1.7 + x * 0.9) * 0.5 + 0.5;
      cur[k] = x + vx; cur[k + 1] = y + vy + g; cur[k + 2] = z + vz + wind * 0.00025 * (0.6 + fl);
      if (mouseActive) {
        const ddx = cur[k] - mouse.x, ddy = cur[k + 1] - mouse.y, d = Math.hypot(ddx, ddy);
        if (d < 0.55) { const f = (0.55 - d) * 0.03; cur[k + 2] -= f * 1.4; cur[k] += (ddx / (d + 1e-3)) * f * 0.25; }
      }
    }
    for (let it = 0; it < 6; it++) {
      for (let c = 0; c < cons.length; c += 3) {
        const a = cons[c] * 3, b = cons[c + 1] * 3, L = cons[c + 2];
        const ex = cur[b] - cur[a], ey = cur[b + 1] - cur[a + 1], ez = cur[b + 2] - cur[a + 2];
        const d = Math.hypot(ex, ey, ez) || 1e-6, diff = (d - L) / d * 0.5;
        const pa = pinned[cons[c]], pb = pinned[cons[c + 1]];
        if (!pa && !pb) { cur[a] += ex * diff; cur[a + 1] += ey * diff; cur[a + 2] += ez * diff; cur[b] -= ex * diff; cur[b + 1] -= ey * diff; cur[b + 2] -= ez * diff; }
        else if (pa && !pb) { cur[b] -= ex * diff * 2; cur[b + 1] -= ey * diff * 2; cur[b + 2] -= ez * diff * 2; }
        else if (!pa && pb) { cur[a] += ex * diff * 2; cur[a + 1] += ey * diff * 2; cur[a + 2] += ez * diff * 2; }
      }
    }
  };
  const loop = t => {
    raf = requestAnimationFrame(loop);
    if (!visible) return;
    if (!reduce) { step(t - t0); step(t - t0 + 8); }
    for (let i = 0; i < n; i++) pos.setXYZ(i, cur[i * 3], cur[i * 3 + 1], cur[i * 3 + 2]);
    pos.needsUpdate = true; geo.computeVertexNormals();
    group.rotation.y = Math.sin(t * 0.0003) * 0.18 - 0.12;
    renderer.render(scene, camera);
  };
  // settle before first frame
  for (let i = 0; i < 120; i++) step(i * 16);
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize); removeEventListener('scroll', onScroll); renderer.dispose(); };
}
