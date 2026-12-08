'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, useTexture } from '@react-three/drei';
import { Suspense, useMemo, useRef, type ReactNode } from 'react';
import * as THREE from 'three';

export type ScreenPanel = { n: string; line: string; img: string; before?: string; live?: boolean; ui?: ReactNode };

const BG = '#f3eee6';
const H = 3.3;
const FOLD = 0.62; // radians each folded leaf turns
const GAP = 0.05;

const vert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const frag = /* glsl */ `
uniform sampler2D uA; uniform sampler2D uB;
uniform vec2 uSize; uniform float uIa; uniform float uIb; uniform float uHasB;
uniform float uProg; uniform float uOn; uniform float uRefl;
varying vec2 vUv;
vec2 cover(vec2 uv, float pa, float ia) {
  if (ia > pa) { uv.x = (uv.x - 0.5) * pa / ia + 0.5; }
  else { float k = ia / pa; uv.y = (uv.y - 0.82) * k + 0.82; }
  return uv;
}
void main() {
  float pa = uSize.x / uSize.y;
  vec3 a = texture2D(uA, cover(vUv, pa, uIa)).rgb;
  vec3 col = a;
  if (uHasB > 0.5) {
    vec3 b = texture2D(uB, cover(vUv, pa, uIb)).rgb;
    float y = 1.0 - vUv.y;
    float edge = uProg * 1.06 - 0.03;
    col = mix(a, b, smoothstep(edge + 0.003, edge - 0.003, y));
    float vis = smoothstep(0.0, 0.03, uProg) * smoothstep(1.0, 0.97, uProg);
    float d = abs(y - edge) * uSize.y;
    vec3 thread = vec3(0.78, 0.33, 0.2);
    col = mix(col, thread, (1.0 - smoothstep(0.012, 0.022, d)) * step(0.42, fract(vUv.x * uSize.x * 5.0)) * vis);
    col += thread * exp(-d * 18.0) * 0.22 * vis;
  }
  // folded leaves rest quieter: softer colour, a little darker
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  vec3 quiet = mix(vec3(l), col, 0.5) * 0.86;
  col = mix(quiet, col, uOn);
  // a gentle shade at the foot, so the white type reads
  float shade = mix(0.42, 1.0, smoothstep(0.0, 0.5, vUv.y));
  col *= mix(1.0, shade, 0.35 + 0.55 * uOn);
  // rounded corners
  vec2 p = (vUv - 0.5) * uSize;
  float r = 0.14;
  vec2 q = abs(p) - (uSize * 0.5 - r);
  float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float alpha = 1.0 - smoothstep(-0.01, 0.01, sd);
  // the mirrored copy fades into the polished floor
  if (uRefl > 0.5) { alpha *= (1.0 - smoothstep(0.0, 0.42, vUv.y)) * 0.26; col = mix(col, vec3(0.953, 0.933, 0.902), 0.25); }
  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}`;

function aspect(t: THREE.Texture) {
  const img = t.image as { width: number; height: number };
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return img.width / img.height;
}

function Leaf({
  i, panel, tex, texB, state, onHover,
}: {
  i: number; panel: ScreenPanel; tex: THREE.Texture; texB?: THREE.Texture;
  state: React.MutableRefObject<{ w: number[]; a: number[]; on: number[]; pos: THREE.Vector3[]; rot: number[]; prog: number }>;
  onHover: (i: number) => void;
}) {
  const group = useRef<THREE.Group>(null!);
  const mesh = useRef<THREE.Mesh>(null!);
  const openRef = useRef<HTMLDivElement>(null);
  const foldRef = useRef<HTMLDivElement>(null);
  const uiRef = useRef<HTMLDivElement>(null);
  const uniforms = useMemo(() => ({
    uA: { value: tex }, uB: { value: texB ?? tex }, uSize: { value: new THREE.Vector2(1, H) },
    uIa: { value: aspect(tex) }, uIb: { value: texB ? aspect(texB) : 1 }, uHasB: { value: texB ? 1 : 0 },
    uProg: { value: 1 }, uOn: { value: 0 }, uRefl: { value: 0 },
  }), [tex, texB]);
  const mirror = useMemo(() => ({ ...uniforms, uRefl: { value: 1 } }), [uniforms]);
  const refl = useRef<THREE.Mesh>(null!);
  const bl = useRef<THREE.Group>(null!);
  const tr = useRef<THREE.Group>(null!);
  const ft = useRef<THREE.Group>(null!);

  useFrame(() => {
    const s = state.current;
    const w = s.w[i];
    group.current.position.copy(s.pos[i]);
    group.current.rotation.y = s.rot[i];
    mesh.current.scale.set(w, H, 1);
    refl.current.scale.set(w, -H, 1);
    refl.current.position.set(0, -H - 0.02, 0);
    uniforms.uSize.value.set(w, H);
    uniforms.uOn.value = s.on[i];
    if (texB) uniforms.uProg.value = s.prog;
    // keep the labels pinned to the leaf's corners
    bl.current.position.set(-w / 2 + 0.26, -H / 2 + 0.28, 0.01);
    tr.current.position.set(w / 2 - 0.18, H / 2 - 0.18, 0.01);
    ft.current.position.set(0, -H / 2 + 0.3, 0.01);
    const o = s.on[i];
    if (openRef.current) openRef.current.style.opacity = String(THREE.MathUtils.smoothstep(o, 0.6, 1));
    if (uiRef.current) uiRef.current.style.opacity = String(THREE.MathUtils.smoothstep(o, 0.75, 1));
    if (foldRef.current) foldRef.current.style.opacity = String(1 - THREE.MathUtils.smoothstep(o, 0, 0.35));
  });

  return (
    <group ref={group}>
      <mesh ref={mesh} onPointerOver={(e) => { e.stopPropagation(); onHover(i); document.body.style.cursor = 'pointer'; }} onPointerOut={() => { document.body.style.cursor = ''; }} onClick={() => onHover(i)}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={uniforms} transparent side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <mesh ref={refl} renderOrder={-1}>
        <planeGeometry args={[1, 1]} />
        <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={mirror} transparent depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <group ref={bl}><Html zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
        <div ref={openRef} className="sc__open" style={{ opacity: 0 }}>
          <small>0{i + 1} · {panel.live ? <b className="ed__live">Live</b> : 'Coming soon'}</small>
          <span className="sc__title">{panel.n}</span>
          <span className="sc__line">{panel.line}</span>
        </div>
      </Html></group>
      <group ref={tr}><Html zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
        {panel.ui ? <div ref={uiRef} className="sc__ui" style={{ opacity: 0 }}>{panel.ui}</div> : null}
      </Html></group>
      <group ref={ft}><Html zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
        <div ref={foldRef} className="sc__fold"><small>0{i + 1}</small>{panel.n}</div>
      </Html></group>
    </group>
  );
}

function Screen({ panels, active, onHover, still }: { panels: ScreenPanel[]; active: number; onHover: (i: number) => void; still: boolean }) {
  const urls = useMemo(() => panels.flatMap((p) => [`/media/${p.img}.webp`, ...(p.before ? [`/media/${p.before}.webp`] : [])]), [panels]);
  const loaded = useTexture(urls);
  const { size, viewport, camera } = useThree();
  const narrow = size.width < 760;
  const WIDE = narrow ? 2.3 : 4.6;
  const SLIM = narrow ? 0.34 : 1.0;
  const n = panels.length;
  const state = useRef<{ w: number[]; a: number[]; on: number[]; pos: THREE.Vector3[]; rot: number[]; prog: number }>({
    w: panels.map((_, k) => (k === active ? WIDE : SLIM)),
    a: panels.map((_, k) => (k === active ? 0 : 1)),
    on: panels.map((_, k) => (k === active ? 1 : 0)),
    pos: panels.map(() => new THREE.Vector3()),
    rot: panels.map(() => 0),
    prog: 1,
  });
  const lastActive = useRef(active);
  const group = useRef<THREE.Group>(null!);
  const look = useMemo(() => new THREE.Vector3(0, 0.15, 0), []);

  // map each panel to its texture(s)
  let t = 0;
  const texs = panels.map((p) => {
    const main = loaded[t++];
    const before = p.before ? loaded[t++] : undefined;
    return before ? { a: before, b: main } : { a: main, b: undefined };
  });

  useFrame((st, dt) => {
    const d = Math.min(dt, 0.05);
    const s = state.current;
    if (lastActive.current !== active) { lastActive.current = active; if (panels[active].before) s.prog = 0; }
    const k = still ? 60 : 5;
    for (let i = 0; i < n; i++) {
      const on = i === active ? 1 : 0;
      s.w[i] = THREE.MathUtils.damp(s.w[i], on ? WIDE : SLIM, k, d);
      s.a[i] = THREE.MathUtils.damp(s.a[i], on ? 0 : 1, k, d);
      s.on[i] = THREE.MathUtils.damp(s.on[i], on, k * 0.9, d);
    }
    // the stitch sews Studio's look on once its leaf has opened
    if (panels[active].before) s.prog = still ? 1 : Math.min(1, s.prog + (s.on[active] > 0.9 ? d / 1.8 : 0));
    // chain the leaves edge to edge, folding in a zigzag
    const cur = new THREE.Vector3();
    let minX = Infinity, maxX = -Infinity;
    for (let i = 0; i < n; i++) {
      const ang = (i % 2 === 0 ? 1 : -1) * FOLD * s.a[i];
      const dir = new THREE.Vector3(Math.cos(ang), 0, -Math.sin(ang));
      const w = s.w[i];
      s.pos[i].copy(cur).addScaledVector(dir, w / 2);
      s.pos[i].z += 0.35 * s.on[i];
      s.rot[i] = ang;
      minX = Math.min(minX, cur.x);
      cur.addScaledVector(dir, w + GAP);
      maxX = Math.max(maxX, cur.x);
    }
    const mid = (minX + maxX) / 2;
    const span = maxX - minX;
    for (let i = 0; i < n; i++) s.pos[i].x -= mid;
    const fit = Math.min(1, (viewport.width * 0.9) / span);
    group.current.scale.setScalar(THREE.MathUtils.damp(group.current.scale.x, fit, 4, d));
    // the camera drifts with the pointer
    const px = still ? 0 : st.pointer.x, py = still ? 0 : st.pointer.y;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, px * 0.7, 2.2, d);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.55 + py * 0.25, 2.2, d);
    camera.lookAt(look);
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      {panels.map((p, i) => (
        <Leaf key={p.n} i={i} panel={p} tex={texs[i].a} texB={texs[i].b} state={state} onHover={onHover} />
      ))}
    </group>
  );
}

export default function ScreenScene({ panels, active, onHover, still }: { panels: ScreenPanel[]; active: number; onHover: (i: number) => void; still: boolean }) {
  return (
    <Canvas dpr={[1, 1.75]} flat camera={{ position: [0, 0.55, 8], fov: 30 }} gl={{ antialias: true }} aria-hidden="true">
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 9, 20]} />
      <Suspense fallback={null}>
        <Screen panels={panels} active={active} onHover={onHover} still={still} />
      </Suspense>
    </Canvas>
  );
}
