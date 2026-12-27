/* Celular 3D de la portada (Three.js). Solo dibuja cuando se ve y hay algo que mover. */
import * as THREE from './vendor/three.js';
import { BIZ } from './data.js';
import { W, H, drawNotice } from './screen.js';

export function createScene(host, screen, { calm }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const el = renderer.domElement;
  el.className = 'gl'; el.setAttribute('role', 'img');
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, .1, 100);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new THREE.RoomEnvironment(), .04).texture;
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-4, 6, 7); scene.add(key);

  const PW = 3.9, PH = 8.44;
  const rounded = (w, h, r) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };
  const phone = new THREE.Group(), rig = new THREE.Group(); rig.add(phone); scene.add(rig);
  const shell = new THREE.MeshStandardMaterial({ metalness: .75, roughness: .28 });
  const black = new THREE.MeshStandardMaterial({ color: 0x0c0b1e, metalness: .3, roughness: .25 });
  const add = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); phone.add(m); return m; };
  add(new THREE.ExtrudeGeometry(rounded(PW + .22, PH + .22, .7), { depth: .3, bevelEnabled: true, bevelSize: .07, bevelThickness: .07, bevelSegments: 6, curveSegments: 24 }), shell, 0, 0, -.15);
  add(new THREE.ShapeGeometry(rounded(PW + .2, PH + .2, .69), 24), black, 0, 0, .224);
  // cámaras, se ven cuando el celular gira
  for (const [x, y] of [[1.2, 3.3], [1.2, 2.25], [.25, 3.3]]) { const m = add(new THREE.CylinderGeometry(.4, .42, .16, 40), black, x, y, -.28); m.rotation.x = Math.PI / 2; }
  add(new THREE.CylinderGeometry(.05, .05, .9, 12), shell, PW / 2 + .19, 1.4, 0);

  const sg = new THREE.ShapeGeometry(rounded(PW, PH, .6), 24), pos = sg.attributes.position, uv = sg.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / PW + .5, pos.getY(i) / PH + .5);
  const tex = new THREE.CanvasTexture(screen.canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const glass = add(sg, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }), 0, 0, .232);

  // aviso para el dueño, flotando delante
  const nc = document.createElement('canvas'); nc.width = 720; nc.height = 172;
  const nt = new THREE.CanvasTexture(nc); nt.colorSpace = THREE.SRGBColorSpace;
  const notice = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 1.075), new THREE.MeshBasicMaterial({ map: nt, transparent: true, toneMapped: false, opacity: 0, depthTest: false }));
  notice.renderOrder = 5; rig.add(notice);
  let noticeAt = -1e9;

  // sombra
  const sc = document.createElement('canvas'); sc.width = sc.height = 128;
  const sx = sc.getContext('2d'), gr = sx.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(10,5,15,.5)'); gr.addColorStop(1, 'rgba(10,5,15,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, toneMapped: false }));
  shadow.position.set(0, -4.7, -.6); scene.add(shadow);

  const paint = () => { const c = new THREE.Color(BIZ[screen.state.biz].bg); shell.color.copy(c.lerp(new THREE.Color('#fff'), .3)); };
  paint();

  const BASE_Y = -.42, BASE_X = .05;
  let mx = 0, my = 0, drag = 0, spinFrom = 0, spinAt = -1e9, building = true, dirty = true, visible = true, down = null, last = 0, swapped = true;
  const SPIN = 1100;

  function resize() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    // que entren siempre el celular y el aviso
    const t = Math.tan(camera.fov * Math.PI / 360);
    camera.position.z = Math.max(9.75 / 2 / t, 5.6 / 2 / t / camera.aspect);
    camera.updateProjectionMatrix(); dirty = true;
  }
  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(e => { visible = e[0].isIntersecting; dirty = true; }).observe(host);

  function frame(now) {
    requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const spin = Math.min(1, (now - spinAt) / SPIN), se = 1 - Math.pow(1 - spin, 4);
    const nAge = now - noticeAt, showing = nAge < 5200;
    if (calm && !dirty && !showing) return;

    if (spin >= .16 && !swapped) { swapped = true; paint(); building = true; dirty = true; }
    if (dirty || building) { building = screen.draw(now); tex.needsUpdate = true; dirty = false; }

    if (!down) drag = THREE.MathUtils.damp(drag, 0, 4, dt);
    const sway = calm ? 0 : Math.sin(now / 2600) * .045;
    const ty = BASE_Y + mx * .22 + sway, tx = BASE_X + my * .1;
    rig.rotation.y = calm ? BASE_Y : THREE.MathUtils.damp(rig.rotation.y, ty, 5, dt) ;
    rig.rotation.x = calm ? BASE_X : THREE.MathUtils.damp(rig.rotation.x, tx, 5, dt);
    phone.rotation.y = drag + (calm ? 0 : spinFrom * (1 - se));
    phone.position.y = calm ? 0 : Math.sin(now / 1900) * .06;

    const inn = Math.min(1, nAge / (calm ? 1 : 480)), out = Math.min(1, Math.max(0, (nAge - 4600) / 500)), ne = 1 - Math.pow(1 - inn, 4);
    notice.visible = showing;
    notice.material.opacity = Math.min(1, inn * 2) * (1 - out);
    notice.position.set(-.35, 1.9 + (1 - ne) * .9, 1.5);
    notice.scale.setScalar(.92 + .08 * ne);
    renderer.render(scene, camera);
  }

  // tocar la pantalla
  const ray = new THREE.Raycaster(), v = new THREE.Vector2();
  const pick = e => {
    const r = el.getBoundingClientRect(); v.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    ray.setFromCamera(v, camera); const h = ray.intersectObject(glass)[0]; return h && [h.uv.x * W, (1 - h.uv.y) * H];
  };
  addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }
    if (down) { const dx = e.clientX - down.x; if (Math.abs(dx) > 6) down.moved = true; if (down.moved && !calm) drag = down.d + dx / 130; }
  }, { passive: true });
  el.addEventListener('pointermove', e => { if (!down) { const p = pick(e); el.classList.toggle('hot', !!(p && screen.at(...p))); } });
  el.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, d: drag, moved: false }; });
  addEventListener('pointerup', e => { if (down && !down.moved && Math.abs(e.clientY - down.y) < 8) { const p = pick(e); if (p) screen.tap(...p); } down = null; });
  addEventListener('pointercancel', () => { down = null; });

  screen.on('change', assemble => {
    if (assemble) {
      noticeAt = -1e9;
      if (calm) { paint(); }
      else { spinAt = performance.now(); spinFrom = -Math.PI * 2; swapped = false; screen.begin(330); building = false; dirty = false; return; }
    }
    dirty = true;
  });
  screen.on('notify', n => { drawNotice(nc.getContext('2d'), 720, 172, n); nt.needsUpdate = true; noticeAt = performance.now(); });

  resize(); host.append(el);
  if (!calm) { spinAt = performance.now(); spinFrom = -Math.PI * 2; screen.begin(330); }
  requestAnimationFrame(frame);
  return el;
}
