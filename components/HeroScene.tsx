'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

// each card: the model's original photo, then the same model dressed by Studio
const PAIRS: [string, string][] = [
  ['model-racing', 'result-racing'],
  ['model-m3', 'result-cutout'],
  ['model-blazer', 'result-blazer'],
  ['model-m3', 'result-rose'],
  ['model-set', 'result-set'],
  ['model-m3', 'result-gown'],
  ['model-knit', 'result-tee'],
];
const URLS = PAIRS.flat().map((k) => `/media/${k}.webp`);
const CARD_W = 1.55;
const CARD_H = 2.3;
const RADIUS = 3.3;
const CYCLE = 8;
const BG = '#efe8dd';

/** A plane bent onto the ring's cylinder, so each photograph curves with it. */
function useBentPlane() {
  return useMemo(() => {
    const g = new THREE.PlaneGeometry(CARD_W, CARD_H, 32, 1);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const a = p.getX(i) / RADIUS;
      p.setX(i, Math.sin(a) * RADIUS);
      p.setZ(i, Math.cos(a) * RADIUS - RADIUS);
    }
    p.needsUpdate = true;
    g.computeVertexNormals();
    return g;
  }, []);
}

/** repeat.xy, offset.xy that cover the card with the photo, keeping the head in frame */
function cover(tex: THREE.Texture) {
  const img = tex.image as { width: number; height: number };
  const ia = img.width / img.height;
  const pa = CARD_W / CARD_H;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return ia > pa ? new THREE.Vector4(pa / ia, 1, (1 - pa / ia) / 2, 0) : new THREE.Vector4(1, ia / pa, 0, 1 - ia / pa);
}

const vert = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const frag = /* glsl */ `
uniform sampler2D uA; uniform sampler2D uB;
uniform vec4 uRA; uniform vec4 uRB;
uniform float uProg; uniform float uOpacity; uniform float uAspect;
varying vec2 vUv;
void main() {
  vec3 a = texture2D(uA, vUv * uRA.xy + uRA.zw).rgb;
  vec3 b = texture2D(uB, vUv * uRB.xy + uRB.zw).rgb;
  float y = 1.0 - vUv.y;
  float edge = uProg * 1.06 - 0.03;
  float m = smoothstep(edge + 0.004, edge - 0.004, y);
  vec3 col = mix(a, b, m);
  // the rose-clay stitch that sews the garment on
  float vis = smoothstep(0.0, 0.03, uProg) * smoothstep(1.0, 0.97, uProg);
  float d = abs(y - edge);
  float dash = step(0.42, fract(vUv.x * 16.0));
  vec3 thread = vec3(0.78, 0.33, 0.2);
  col = mix(col, thread, (1.0 - smoothstep(0.0025, 0.005, d)) * dash * vis);
  col += thread * exp(-d * 90.0) * 0.18 * vis;
  // rounded corners
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  vec2 q = abs(p) - (vec2(uAspect, 1.0) * 0.5 - 0.06);
  float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.06;
  float alpha = (1.0 - smoothstep(-0.003, 0.003, sd)) * uOpacity;
  gl_FragColor = vec4(col, alpha);
  #include <colorspace_fragment>
}`;

function Card({ a, b, angle, geo, phase }: { a: THREE.Texture; b: THREE.Texture; angle: number; geo: THREE.BufferGeometry; phase: number }) {
  const mesh = useRef<THREE.Mesh>(null!);
  const [hover, setHover] = useState(false);
  const uniforms = useMemo(() => ({
    uA: { value: a }, uB: { value: b }, uRA: { value: cover(a) }, uRB: { value: cover(b) },
    uProg: { value: 0 }, uOpacity: { value: 1 }, uAspect: { value: CARD_W / CARD_H },
  }), [a, b]);
  const dir = useMemo(() => new THREE.Vector3(), []);
  const still = useRef(false);
  useEffect(() => { still.current = matchMedia('(prefers-reduced-motion: reduce)').matches; }, []);
  useFrame((state, dt) => {
    // cards fade as they turn away, so the ring never sits behind the headline
    mesh.current.getWorldDirection(dir);
    const f = THREE.MathUtils.smoothstep(dir.z, 0.4, 0.85);
    uniforms.uOpacity.value = f;
    mesh.current.visible = f > 0.01;
    // original photo, the stitch sews the garment on, hold, then back
    const t = (state.clock.elapsedTime + phase) % CYCLE;
    const prog = still.current ? 1 : THREE.MathUtils.smoothstep(t, 1.2, 3.2) * (1 - THREE.MathUtils.smoothstep(t, 7.0, 7.7));
    uniforms.uProg.value = prog;
    const s = THREE.MathUtils.damp(mesh.current.scale.x, hover ? 1.07 : 1, 6, dt);
    mesh.current.scale.setScalar(s);
    mesh.current.position.z = THREE.MathUtils.damp(mesh.current.position.z, hover ? RADIUS + 0.25 : RADIUS, 6, dt);
  });
  return (
    <group rotation={[0, angle, 0]}>
      <mesh
        ref={mesh}
        geometry={geo}
        position={[0, 0, RADIUS]}
        onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'grab'; }}
        onPointerOut={() => { setHover(false); document.body.style.cursor = ''; }}
      >
        <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={uniforms} transparent toneMapped={false} />
      </mesh>
    </group>
  );
}

function Ring({ still }: { still: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const textures = useTexture(URLS);
  const geo = useBentPlane();
  const { viewport, size } = useThree();
  const wide = size.width >= 900;
  const spin = useRef(0);
  const drag = useRef<{ x: number } | null>(null);
  const vel = useRef(0);
  const shadow = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d')!;
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(120,80,55,0.16)');
    g.addColorStop(1, 'rgba(120,80,55,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  // a soft, lit stage the ring stands on
  const stage = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d')!;
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(255,252,246,0.95)');
    g.addColorStop(0.5, 'rgba(250,242,232,0.6)');
    g.addColorStop(1, 'rgba(250,242,232,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  useEffect(() => {
    const up = () => { drag.current = null; };
    window.addEventListener('pointerup', up);
    return () => window.removeEventListener('pointerup', up);
  }, []);

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    if (!still) {
      vel.current = THREE.MathUtils.damp(vel.current, 0, 2.5, d);
      spin.current += d * 0.12 + vel.current * d;
    }
    const g = group.current;
    g.rotation.y = spin.current;
    const px = still ? 0 : state.pointer.x;
    const py = still ? 0 : state.pointer.y;
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.08 - py * 0.08, 3, d);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, -px * 0.05, 3, d);
  });

  const x = wide ? viewport.width * 0.235 : 0;
  const y = wide ? 0.1 : -viewport.height * 0.25;
  const s = wide ? Math.min(1.05, viewport.width / 11.2) : Math.min(1, viewport.width / 4.6);
  const n = PAIRS.length;

  return (
    <group position={[x, y, 0]} scale={s}>
      <group
        ref={group}
        onPointerDown={(e) => { drag.current = { x: e.clientX }; document.body.style.cursor = 'grabbing'; }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const dx = e.clientX - drag.current.x;
          drag.current.x = e.clientX;
          spin.current += dx * 0.006;
          vel.current = dx * 0.35;
        }}
      >
        {PAIRS.map((_, i) => (
          <Card key={i} a={textures[i * 2]} b={textures[i * 2 + 1]} geo={geo} angle={(i / n) * Math.PI * 2} phase={(i * CYCLE * 3) / n} />
        ))}
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -CARD_H / 2 - 0.01, 0]} renderOrder={0}>
        <planeGeometry args={[RADIUS * 2.6, RADIUS * 2.6]} />
        <meshBasicMaterial map={shadow} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -CARD_H / 2 - 0.02, 0]} renderOrder={-1}>
        <circleGeometry args={[7, 64]} />
        <meshBasicMaterial map={stage} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Rose-clay dust that drifts upward. */
function Dust({ count = 140, still }: { count?: number; still: boolean }) {
  const points = useRef<THREE.Points>(null!);
  const { positions, speed } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
      speed[i] = 0.06 + Math.random() * 0.18;
    }
    return { positions, speed };
  }, [count]);
  const sprite = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d')!;
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(196,112,79,0.9)');
    g.addColorStop(0.35, 'rgba(196,112,79,0.35)');
    g.addColorStop(1, 'rgba(196,112,79,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }, []);
  useFrame((state, dt) => {
    if (still) return;
    const a = points.current.geometry.attributes.position as THREE.BufferAttribute;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      let y = a.getY(i) + speed[i] * Math.min(dt, 0.05);
      if (y > 4.5) y = -4.5;
      a.setY(i, y);
      a.setX(i, a.getX(i) + Math.sin(t * 0.4 + i) * 0.0015);
    }
    a.needsUpdate = true;
  });
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial map={sprite} size={0.08} sizeAttenuation transparent depthWrite={false} opacity={0.8} toneMapped={false} />
    </points>
  );
}

export default function HeroScene() {
  const [still, setStill] = useState(false);
  useEffect(() => { setStill(matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.9, 10], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={still ? 'demand' : 'always'}
      aria-hidden="true"
    >
      <fog attach="fog" args={[BG, 10, 18]} />
      <Suspense fallback={null}>
        <Ring still={still} />
      </Suspense>
      <Dust still={still} />
    </Canvas>
  );
}
