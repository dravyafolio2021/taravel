// WebGL hero: the campaign photo rendered through a shader. Liquid reveal on load, silk ripple under the cursor.
import * as THREE from 'three';

export function initHero() {
  const canvas = document.getElementById('heroGl');
  const wrap = document.getElementById('heroMedia');
  const imgEl = wrap?.querySelector('img');
  if (!canvas || !imgEl) return () => {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false }); } catch { return () => {}; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    uTex: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, uImg: { value: new THREE.Vector2(1672, 941) },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) }, uVel: { value: 0 }, uTime: { value: 0 }, uReveal: { value: reduce ? 1 : 0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `
      precision highp float;
      uniform sampler2D uTex; uniform vec2 uRes, uImg, uMouse; uniform float uVel, uTime, uReveal;
      varying vec2 vUv;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y); }
      vec2 cover(vec2 uv){ float rs = uRes.x/uRes.y, ri = uImg.x/uImg.y;
        vec2 s = rs < ri ? vec2(rs/ri, 1.) : vec2(1., ri/rs); vec2 o = (1.-s) * vec2(.62, .4); return uv*s + o; }
      void main(){
        vec2 uv = vUv;
        vec2 m = uMouse; vec2 d = uv - m; d.x *= uRes.x/uRes.y;
        float dist = length(d);
        float ripple = sin(dist*38. - uTime*4.) * exp(-dist*7.) * uVel;
        uv += normalize(d + 1e-4) * ripple * 0.012;
        float n = noise(vUv*3. + uTime*.05);
        float edge = smoothstep(uReveal - .25, uReveal, n * .8 + (1.-vUv.y) * .2 + .1);
        vec2 suv = cover(uv) + vec2(0., (1.-uReveal) * .04);
        vec4 c = texture2D(uTex, suv);
        float a = 1. - edge;
        gl_FragColor = vec4(c.rgb, a);
      }`,
  });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
  new THREE.TextureLoader().load(imgEl.currentSrc || imgEl.src, t => {
    t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter;
    uniforms.uTex.value = t; uniforms.uImg.value.set(t.image.width, t.image.height);
    imgEl.style.visibility = 'hidden';
    start = performance.now();
  });
  let start = 0;
  const resize = () => { const r = wrap.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); uniforms.uRes.value.set(r.width, r.height); };
  resize(); addEventListener('resize', resize);
  const target = new THREE.Vector2(0.5, 0.5); let vel = 0, last = null;
  const onMove = e => { const r = wrap.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = 1 - (e.clientY - r.top) / r.height;
    if (last) vel = Math.min(1, vel + Math.hypot(x - last.x, y - last.y) * 6); last = { x, y }; target.set(x, y); };
  wrap.parentElement.addEventListener('pointermove', onMove);
  let raf, visible = true;
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; }); io.observe(wrap);
  const loop = t => {
    raf = requestAnimationFrame(loop);
    if (!visible || !uniforms.uTex.value) return;
    uniforms.uTime.value = t / 1000;
    if (!reduce) { const p = Math.min(1, (performance.now() - start - 400) / 1800); uniforms.uReveal.value = Math.max(0, 1 - Math.pow(1 - Math.max(0, p), 3)) * 1.3; }
    uniforms.uMouse.value.lerp(target, 0.08); vel *= 0.95; uniforms.uVel.value = reduce ? 0 : vel;
    renderer.render(scene, camera);
  };
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize); renderer.dispose(); };
}
