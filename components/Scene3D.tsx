'use client';
import { Component, useEffect, useRef, useState, type ReactNode } from 'react';

/** Catches a 3D scene that fails, so the rest of the page stays up. */
class Guard extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch { return false; }
}

/** Draws the fallback until the scene is near the screen, and keeps it where the browser has no WebGL. */
export default function Scene3D({ fallback, children }: { fallback: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!hasWebGL()) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '300px 0px' });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return <span ref={ref} className="scene3d">{near ? <Guard fallback={fallback}>{children}</Guard> : fallback}</span>;
}
