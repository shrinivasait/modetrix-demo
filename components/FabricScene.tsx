'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';

const vert = /* glsl */ `
uniform vec2 uMouse; uniform float uAmp; uniform float uTime;
varying vec2 vUv; varying float vWave;
void main() {
  vUv = uv;
  vec3 p = position;
  float d = distance(uv, uMouse);
  float w = sin(d * 26.0 - uTime * 5.0) * exp(-d * 4.5) * uAmp;
  float drift = sin(uv.y * 5.0 + uTime * 0.7) * 0.025 + sin(uv.x * 4.0 + uTime * 0.5) * 0.015;
  p.z += w * 0.22 + drift;
  vWave = w + drift * 2.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;
const frag = /* glsl */ `
uniform sampler2D uTex; uniform vec2 uRepeat; uniform vec2 uOffset;
varying vec2 vUv; varying float vWave;
void main() {
  vec2 uv = vUv * uRepeat + uOffset + vec2(vWave * 0.008);
  vec3 c = texture2D(uTex, uv).rgb;
  c += vec3(0.79, 0.66, 0.43) * max(vWave, 0.0) * 0.28;
  c *= 1.0 - max(-vWave, 0.0) * 0.25;
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;

function Silk({ still }: { still: boolean }) {
  const tex = useTexture('/media/result-gown.webp');
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const group = useRef<THREE.Group>(null!);
  const { viewport } = useThree();
  const last = useRef(new THREE.Vector2());
  const uniforms = useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    const img = tex.image as { width: number; height: number };
    const ia = img.width / img.height, pa = 4 / 5;
    const rep = ia > pa ? new THREE.Vector2(pa / ia, 1) : new THREE.Vector2(1, ia / pa);
    const off = ia > pa ? new THREE.Vector2((1 - rep.x) / 2, 0) : new THREE.Vector2(0, 1 - rep.y - 0.02);
    return { uTex: { value: tex }, uRepeat: { value: rep }, uOffset: { value: off }, uMouse: { value: new THREE.Vector2(0.5, 0.5) }, uAmp: { value: 0 }, uTime: { value: 0 } };
  }, [tex]);
  const h = Math.min(viewport.height, viewport.width / 0.8) * 0.94;
  const w = h * 0.8;
  useFrame((state, dt) => {
    const u = mat.current.uniforms;
    if (!still) u.uTime.value += dt;
    u.uAmp.value = THREE.MathUtils.damp(u.uAmp.value, 0, 1.6, dt);
    const g = group.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, still ? 0 : state.pointer.x * 0.22, 4, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, still ? 0 : -state.pointer.y * 0.16, 4, dt);
  });
  return (
    <group ref={group}>
      <mesh
        onPointerMove={(e) => {
          if (still || !e.uv) return;
          const u = mat.current.uniforms;
          const speed = e.uv.distanceTo(last.current);
          last.current.copy(e.uv);
          u.uMouse.value.copy(e.uv);
          u.uAmp.value = Math.min(1, u.uAmp.value + speed * 6);
        }}
      >
        <planeGeometry args={[w, h, 96, 120]} />
        <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} />
      </mesh>
    </group>
  );
}

export default function FabricScene() {
  const still = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 5], fov: 30 }} gl={{ antialias: true, alpha: true }} aria-hidden="true">
      <Suspense fallback={null}><Silk still={still} /></Suspense>
    </Canvas>
  );
}
