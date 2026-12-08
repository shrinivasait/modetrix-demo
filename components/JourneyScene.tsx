'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, useTexture } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { PRODUCTS } from './products';

const N = PRODUCTS.length;
const DWELL = 2.2;
const TRAVEL = 1.4;
const CARD_W = 1.12;
const CARD_H = 1.54;

/** where the journey sits: the right half on wide screens, under the copy on narrow ones */
function layout(wide: boolean, vw: number) {
  return wide ? { gx: vw * 0.235, gy: -0.25, gs: Math.min(0.76, vw / 11.6) } : { gx: -0.1, gy: -1.5, gs: Math.min(0.8, vw / 7.4) };
}

/** an oval thread through six stations, seen from above */
function useCurve() {
  return useMemo(() => {
    const pts = PRODUCTS.map((_, k) => {
      const a = Math.PI * 1.08 + (k / N) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * 2.5, Math.sin(k * 1.7) * 0.12, Math.sin(a) * 1.35);
    });
    return new THREE.CatmullRomCurve3(pts, true, 'catmullrom', 0.5);
  }, []);
}

const vert = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const frag = /* glsl */ `
uniform sampler2D uA; uniform sampler2D uB; uniform float uProg; uniform float uAspect;
varying vec2 vUv;
void main() {
  vec3 a = texture2D(uA, vUv).rgb;
  vec3 b = texture2D(uB, vec2(vUv.x, vUv.y * 0.88 + 0.12)).rgb;
  float y = 1.0 - vUv.y;
  float edge = uProg * 1.06 - 0.03;
  vec3 col = mix(a, b, smoothstep(edge + 0.004, edge - 0.004, y));
  float vis = smoothstep(0.0, 0.03, uProg) * smoothstep(1.0, 0.97, uProg);
  float d = abs(y - edge);
  vec3 thread = vec3(0.78, 0.33, 0.2);
  col = mix(col, thread, (1.0 - smoothstep(0.004, 0.008, d)) * step(0.42, fract(vUv.x * 12.0)) * vis);
  col += thread * exp(-d * 70.0) * 0.2 * vis;
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  vec2 q = abs(p) - (vec2(uAspect, 1.0) * 0.5 - 0.07);
  float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.07;
  gl_FragColor = vec4(col, 1.0 - smoothstep(-0.004, 0.004, sd));
  #include <colorspace_fragment>
}`;

function Journey({ still, target, onArrive }: { still: boolean; target: number | null; onArrive: (k: number) => void }) {
  const curve = useCurve();
  const [flat, worn] = useTexture(['/media/product-gown.webp', '/media/result-gown.webp']);
  useMemo(() => { [flat, worn].forEach((t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; }); }, [flat, worn]);
  const uniforms = useMemo(() => ({ uA: { value: flat }, uB: { value: worn }, uProg: { value: 0 }, uAspect: { value: CARD_W / CARD_H } }), [flat, worn]);
  const floor = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d')!;
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(229,154,122,0.32)');
    g.addColorStop(0.55, 'rgba(229,154,122,0.12)');
    g.addColorStop(1, 'rgba(229,154,122,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 400, 0.016, 8, true), [curve]);
  const card = useRef<THREE.Group>(null!);
  const pulses = useRef<THREE.Mesh[]>([]);
  const clock = useRef({ from: 0, to: 1, t: still ? 0 : -1.2, stop: still ? 2 : 0 });
  const last = useRef(-1);
  const group = useRef<THREE.Group>(null!);
  const { size, viewport, camera } = useThree();
  const wide = size.width >= 1000;

  useEffect(() => {
    if (target === null) return;
    const c = clock.current;
    const at = c.t < 0 ? c.stop : c.to;
    if (target === at) return;
    c.from = at; c.to = target; c.t = DWELL; // leave now
  }, [target]);

  useFrame((state, dt) => {
    const c = clock.current;
    const d = Math.min(dt, 0.05);
    if (!still) c.t += d;
    // dwell at a stop, then travel to the next
    let u: number;
    if (still) u = 2 / N;
    else if (c.t < 0) u = c.stop / N;
    else if (c.t < DWELL) { u = c.from / N; if (last.current !== c.from) { last.current = c.from; onArrive(c.from); } }
    else {
      const k = THREE.MathUtils.smoothstep(c.t - DWELL, 0, TRAVEL);
      let span = (c.to - c.from + N) % N || N;
      u = (c.from + span * k) / N;
      if (c.t >= DWELL + TRAVEL) { c.from = c.to; c.to = (c.to + 1) % N; c.t = 0; }
    }
    u = ((u % 1) + 1) % 1;
    const p = curve.getPoint(u);
    card.current.position.set(p.x, p.y + CARD_H / 2 + 0.05, p.z);
    card.current.lookAt(camera.position.x, card.current.position.y, camera.position.z);
    // garment is sewn onto the model between Insights and Studio
    const s = u * N;
    uniforms.uProg.value = still ? 1 : THREE.MathUtils.clamp(s - 1, 0, 1) * (s < 5.5 ? 1 : 1 - THREE.MathUtils.clamp((s - 5.5) * 2, 0, 1));
    // pulses running along the thread
    const t = state.clock.elapsedTime;
    pulses.current.forEach((m, i) => { if (m) m.position.copy(curve.getPoint(((t * 0.05 + i / 3) % 1))); });
    // camera follows the pointer a little
    const px = still ? 0 : state.pointer.x, py = still ? 0 : state.pointer.y;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, px * 0.9, 2.5, d);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 3.1 + py * 0.5, 2.5, d);
    camera.lookAt(px * 0.3, -0.1, 0);
  });

  const { gx, gy, gs } = layout(wide, viewport.width);

  return (
    <group ref={group} position={[gx, gy, 0]} scale={gs}>
      <mesh geometry={tube}><meshBasicMaterial color="#c4704f" toneMapped={false} /></mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => { if (m) pulses.current[i] = m; }}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color="#e59a7a" toneMapped={false} />
        </mesh>
      ))}
      {PRODUCTS.map((_, k) => {
        const p = curve.getPoint(k / N);
        return (
          <group key={k} position={p}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.13, 0.17, 48]} /><meshBasicMaterial color="#c4704f" toneMapped={false} /></mesh>
            <mesh><sphereGeometry args={[0.075, 24, 24]} /><meshBasicMaterial color="#1c2b4a" toneMapped={false} /></mesh>
          </group>
        );
      })}
      {/* a soft lit floor under the thread */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} scale={[1, 0.62, 1]}>
        <circleGeometry args={[3.6, 64]} />
        <meshBasicMaterial map={floor} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <group ref={card}>
        <mesh>
          <planeGeometry args={[CARD_W, CARD_H]} />
          <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={uniforms} transparent toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

function Labels({ active, onPick }: { active: number; onPick: (k: number) => void }) {
  const curve = useCurve();
  const { size, viewport } = useThree();
  const wide = size.width >= 1000;
  const { gx, gy, gs } = layout(wide, viewport.width);
  return (
    <group position={[gx, gy, 0]} scale={gs}>
      {PRODUCTS.map((p, k) => {
        const q = curve.getPoint(k / N);
        const front = q.z > 0;
        return (
          <Html key={p.n} position={[q.x, q.y + (front ? -0.32 : -0.28), q.z]} center zIndexRange={[20, 0]}>
            <button type="button" className={`jr__stop${k === active ? ' is-on' : ''}${'live' in p ? ' is-live' : ''}`} onClick={() => onPick(k)} aria-label={`Show ${p.n}: ${p.sub}`}>
              <span className="jr__num">0{k + 1}</span>
              <b>{p.n}</b>
              {'live' in p && <span className="jr__live">Live</span>}
              <small>{p.sub}</small>
            </button>
          </Html>
        );
      })}
    </group>
  );
}

export default function JourneyScene({ onActive }: { onActive?: (k: number) => void }) {
  const [still, setStill] = useState(false);
  const [active, setActive] = useState(0);
  const [target, setTarget] = useState<number | null>(null);
  useEffect(() => { setStill(matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  const arrive = (k: number) => { setActive(k); onActive?.(k); };
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 3.1, 8.6], fov: 34 }} gl={{ antialias: true, alpha: true }} frameloop={still ? 'demand' : 'always'}>
      <Suspense fallback={null}>
        <Journey still={still} target={target} onArrive={arrive} />
        <Labels active={still ? 2 : active} onPick={(k) => setTarget(k)} />
      </Suspense>
    </Canvas>
  );
}
