import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// ─── Shared scroll state (read outside React) ───────────────────────────────
let globalScrollY = 0;
let globalScrollH = 1;
if (typeof window !== 'undefined') {
  const update = () => {
    globalScrollY = window.scrollY;
    globalScrollH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
const lerp = (a, b, t) => a + (b - a) * t;

// ─── 1. Ambient particles — always present, drift with scroll ────────────────
function AmbientParticles() {
  const ref = useRef();
  const count = 1800;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#7c90a0'),
      new THREE.Color('#4e5166'),
      new THREE.Color('#b5aa9d'),
      new THREE.Color('#ffffff'),
    ];
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 120;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 160;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 60;
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3]     = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  const targetY = useRef(0);
  const currentY = useRef(0);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    const progress = globalScrollY / globalScrollH; // 0 → 1

    // gentle drift
    ref.current.rotation.y = t * 0.03 + progress * Math.PI * 0.4;
    ref.current.rotation.x = Math.sin(t * 0.04) * 0.08;

    // vertical scroll parallax
    targetY.current = -progress * 60;
    currentY.current = lerp(currentY.current, targetY.current, 0.04);
    ref.current.position.y = currentY.current;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color"    args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.18}
        vertexColors
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─── 2. Floating wireframe icosahedra ────────────────────────────────────────
function FloatingPolyhedra() {
  const group = useRef();
  const meshRefs = useRef([]);

  const configs = useMemo(() => [
    { pos: [-28, 12, -20], scale: 3.5,  speed: 0.18, color: '#7c90a0', phase: 0 },
    { pos: [ 32, -8, -25], scale: 2.8,  speed: 0.13, color: '#4e5166', phase: 1.2 },
    { pos: [-15,-20, -18], scale: 2.0,  speed: 0.22, color: '#b5aa9d', phase: 2.4 },
    { pos: [ 20, 22, -30], scale: 4.2,  speed: 0.10, color: '#7c90a0', phase: 0.7 },
    { pos: [  5,-30, -15], scale: 1.6,  speed: 0.28, color: '#4e5166', phase: 3.1 },
    { pos: [-38,  5, -35], scale: 5.0,  speed: 0.08, color: '#7c90a0', phase: 1.8 },
  ], []);

  const targetY = useRef(0);
  const currentY = useRef(0);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    const progress = globalScrollY / globalScrollH;

    targetY.current = -progress * 80;
    currentY.current = lerp(currentY.current, targetY.current, 0.035);
    group.current.position.y = currentY.current;

    meshRefs.current.forEach((m, i) => {
      if (!m) return;
      const cfg = configs[i];
      m.rotation.x = t * cfg.speed + cfg.phase;
      m.rotation.y = t * cfg.speed * 0.7 + cfg.phase;
      // gentle bob
      m.position.y = configs[i].pos[1] + Math.sin(t * 0.4 + cfg.phase) * 1.5;
    });
  });

  return (
    <group ref={group}>
      {configs.map((cfg, i) => (
        <mesh
          key={i}
          ref={el => (meshRefs.current[i] = el)}
          position={cfg.pos}
          scale={cfg.scale}
        >
          <icosahedronGeometry args={[1, 0]} />
          <meshBasicMaterial
            color={cfg.color}
            wireframe
            transparent
            opacity={0.12}
          />
        </mesh>
      ))}
    </group>
  );
}

// ─── 3. Helix ribbon (Experience section) ────────────────────────────────────
function HelixRibbon() {
  const ref = useRef();
  const count = 300;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 8;
      arr[i * 3]     = Math.cos(t) * 18;
      arr[i * 3 + 1] = t * 2.5 - 30;
      arr[i * 3 + 2] = Math.sin(t) * 18 - 40;
    }
    return arr;
  }, []);

  const targetY = useRef(0);
  const currentY = useRef(0);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    const progress = globalScrollY / globalScrollH;

    targetY.current = -progress * 80;
    currentY.current = lerp(currentY.current, targetY.current, 0.035);
    ref.current.position.y = currentY.current;
    ref.current.rotation.y = t * 0.07;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.35}
        color="#7c90a0"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ─── 4. Receding grid (Contact section) ──────────────────────────────────────
function RecedingGrid() {
  const ref = useRef();
  const lines = 24;

  const positions = useMemo(() => {
    const pts = [];
    const half = lines / 2;
    for (let i = -half; i <= half; i++) {
      // horizontal lines
      pts.push(-half, 0, i,  half, 0, i);
      // vertical lines
      pts.push(i, 0, -half,  i, 0,  half);
    }
    return new Float32Array(pts);
  }, [lines]);

  const targetY = useRef(0);
  const currentY = useRef(0);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    const progress = globalScrollY / globalScrollH;

    targetY.current = -progress * 80;
    currentY.current = lerp(currentY.current, targetY.current, 0.035);

    // position in world so grid appears near bottom of page
    ref.current.position.y = currentY.current - 55;
    ref.current.position.z = -20;
    ref.current.scale.setScalar(3.5 + Math.sin(t * 0.15) * 0.3);
    ref.current.rotation.x = -Math.PI / 3;
  });

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#7c90a0" transparent opacity={0.08} />
    </lineSegments>
  );
}

// ─── 5. Connecting lines between random particle pairs ───────────────────────
function ConstellationLines() {
  const ref = useRef();
  const pairCount = 120;

  const positions = useMemo(() => {
    const arr = new Float32Array(pairCount * 6);
    for (let i = 0; i < pairCount; i++) {
      const spread = 90;
      arr[i * 6]     = (Math.random() - 0.5) * spread;
      arr[i * 6 + 1] = (Math.random() - 0.5) * 140;
      arr[i * 6 + 2] = (Math.random() - 0.5) * 40;
      arr[i * 6 + 3] = arr[i * 6]     + (Math.random() - 0.5) * 18;
      arr[i * 6 + 4] = arr[i * 6 + 1] + (Math.random() - 0.5) * 18;
      arr[i * 6 + 5] = arr[i * 6 + 2] + (Math.random() - 0.5) * 10;
    }
    return arr;
  }, []);

  const targetY = useRef(0);
  const currentY = useRef(0);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    const progress = globalScrollY / globalScrollH;

    targetY.current = -progress * 80;
    currentY.current = lerp(currentY.current, targetY.current, 0.035);
    ref.current.position.y = currentY.current;
    ref.current.rotation.y = t * 0.015;
  });

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color="#4e5166" transparent opacity={0.25} />
    </lineSegments>
  );
}

// ─── 6. Torus knot accent ────────────────────────────────────────────────────
function TorusKnot() {
  const ref = useRef();
  const targetY = useRef(0);
  const currentY = useRef(0);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    const progress = globalScrollY / globalScrollH;

    targetY.current = -progress * 80;
    currentY.current = lerp(currentY.current, targetY.current, 0.035);

    ref.current.position.y = currentY.current + 30;
    ref.current.position.x = 38;
    ref.current.position.z = -45;
    ref.current.rotation.x = t * 0.09;
    ref.current.rotation.y = t * 0.06;
  });

  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[4, 1.2, 180, 20, 2, 3]} />
      <meshBasicMaterial color="#7c90a0" wireframe transparent opacity={0.07} />
    </mesh>
  );
}

// ─── Camera gentle mouse parallax ────────────────────────────────────────────
function CameraRig() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useFrame(() => {
    current.current.x = lerp(current.current.x, mouse.current.x, 0.025);
    current.current.y = lerp(current.current.y, mouse.current.y, 0.025);
    camera.position.x = current.current.x * 3;
    camera.position.y = current.current.y * -1.5 + (camera.position.y - current.current.y * -1.5) * 0;
    camera.lookAt(0, camera.position.y, 0);
  });

  return null;
}

// ─── Root export ─────────────────────────────────────────────────────────────
export default function SceneBackground() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 55], fov: 70, near: 0.1, far: 400 }}
        gl={{ antialias: false, alpha: true }}
        style={{ background: 'transparent' }}
        dpr={[1, 1.5]}
      >
        <fog attach="fog" args={['#080a12', 60, 200]} />
        <CameraRig />
        <AmbientParticles />
        <FloatingPolyhedra />
        <HelixRibbon />
        <RecedingGrid />
        <ConstellationLines />
        <TorusKnot />
      </Canvas>
    </div>
  );
}
