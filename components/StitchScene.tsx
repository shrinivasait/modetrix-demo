'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

const DASH = 0.26, GAP = 0.13;

/** The brand's X in three dimensions: gold stitches sewn in one by one, then turning toward the pointer. */
function Stitches({ still }: { still: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const meshes = useRef<THREE.Mesh[]>([]);
  const start = useRef<number | null>(null);
  const items = useMemo(() => {
    const out: { pos: THREE.Vector3; rot: number; order: number }[] = [];
    const L = 2 * Math.SQRT2 * 1.0;
    const n = Math.floor(L / (DASH + GAP));
    [1, -1].forEach((dir, k) => {
      for (let i = 0; i < n; i++) {
        const t = -L / 2 + (i + 0.5) * (DASH + GAP) + GAP / 2;
        const x = (t / Math.SQRT2) * dir, y = t / Math.SQRT2;
        out.push({ pos: new THREE.Vector3(x, -y * dir * dir, k === 0 ? 0.05 : -0.05), rot: dir * Math.PI / 4, order: k * n + i });
      }
    });
    return out.map((o) => ({ ...o, pos: new THREE.Vector3(o.pos.x, o.rot > 0 ? o.pos.x : -o.pos.x, o.pos.z) }));
  }, []);
  const total = items.length;
  useFrame((state, dt) => {
    if (start.current === null) start.current = state.clock.elapsedTime;
    const t = state.clock.elapsedTime - start.current;
    meshes.current.forEach((m, i) => {
      if (!m) return;
      const s = still ? 1 : THREE.MathUtils.clamp((t - 0.3 - (items[i].order / total) * 1.6) / 0.35, 0, 1);
      m.scale.set(1 - Math.pow(1 - s, 3), 1, 1);
    });
    const g = group.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, still ? 0.3 : state.pointer.x * 0.7 + Math.sin(t * 0.5) * 0.25, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, still ? -0.2 : -state.pointer.y * 0.5, 3, dt);
  });
  return (
    <group ref={group}>
      {items.map((it, i) => (
        <mesh key={i} ref={(m) => { if (m) meshes.current[i] = m; }} position={it.pos} rotation={[0, 0, it.rot]}>
          <boxGeometry args={[DASH, 0.11, 0.11]} />
          <meshStandardMaterial color="#e59a7a" metalness={0.35} roughness={0.42} />
        </mesh>
      ))}
    </group>
  );
}

export default function StitchScene() {
  const still = typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 4.2], fov: 35 }} gl={{ antialias: true, alpha: true }} aria-hidden="true">
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={3} color="#fff1e8" />
      <pointLight position={[-3, -2, 3]} intensity={20} color="#e59a7a" />
      <pointLight position={[2, -3, 2]} intensity={12} color="#ffffff" />
      <Stitches still={still} />
    </Canvas>
  );
}
