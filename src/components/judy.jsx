import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import { OrbitControls, Effects } from '@react-three/drei';
import { UnrealBloomPass } from 'three-stdlib';
import * as THREE from 'three';

extend({ UnrealBloomPass });

const ParticleSwarm = () => {
  const meshRef = useRef();
  const count = 20000;
  const speedMult = 1;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const target = useMemo(() => new THREE.Vector3(), []);
  const pColor = useMemo(() => new THREE.Color(), []);
  const color = pColor; // Alias for user code compatibility
  
  const positions = useMemo(() => {
     const pos = [];
     for(let i=0; i<count; i++) pos.push(new THREE.Vector3((Math.random()-0.5)*100, (Math.random()-0.5)*100, (Math.random()-0.5)*100));
     return pos;
  }, []);

  // Material & Geom
  const material = useMemo(() => new THREE.MeshBasicMaterial({ color: 0xffffff }), []);
  const geometry = useMemo(() => new THREE.TetrahedronGeometry(0.25), []);

  const PARAMS = useMemo(() => ({"fibers":300,"scale":40,"unfold":1.15,"spin":0.3,"resonance":6.17}), []);
  const addControl = (id, l, min, max, val) => {
      return PARAMS[id] !== undefined ? PARAMS[id] : val;
  };
  const setInfo = () => {};
  const annotate = () => {};

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime() * speedMult;
    const THREE_LIB = THREE;

    if(material.uniforms && material.uniforms.uTime) {
         material.uniforms.uTime.value = time;
    }

    for (let i = 0; i < count; i++) {
        // USER CODE START
        const fibers = addControl("fibers", "Quantum Fibers", 10.0, 1000.0, 300.0);
        const scale = addControl("scale", "Manifold Scale", 10.0, 100.0, 40.0);
        const unfold = addControl("unfold", "4D Unfold", 1.01, 3.0, 1.15);
        const spin = addControl("spin", "Hyper-spin Rate", 0.0, 2.0, 0.3);
        const resonance = Math.floor(addControl("resonance", "Resonance (Twists)", 1.0, 12.0, 3.0));
        
        const safeFibers = Math.max(1, Math.floor(fibers));
        const pointsPerFiber = Math.max(1, Math.floor(count / safeFibers));
        
        const fIdx = Math.floor(i / pointsPerFiber);
        const pIdx = i % pointsPerFiber;
        
        const u = Math.min(fIdx, safeFibers - 1) / Math.max(1, safeFibers - 1);
        const v = pIdx / pointsPerFiber;
        
        const t = time * spin;
        
        let eta = u * (Math.PI / 2.0);
        eta += Math.sin(time * 2.0 + u * 15.0) * 0.05;
        
        const xi1 = v * Math.PI * 2.0 + t;
        const xi2 = u * Math.PI * 2.0 * resonance + t * 0.5;
        
        const x1 = Math.cos(xi1) * Math.sin(eta);
        const x2 = Math.sin(xi1) * Math.sin(eta);
        const x3 = Math.cos(xi2) * Math.cos(eta);
        const x4 = Math.sin(xi2) * Math.cos(eta);
        
        const denom = Math.max(0.001, unfold - x4);
        const wDiv = scale / denom;
        
        const x = x1 * wDiv;
        const y = x2 * wDiv;
        const z = x3 * wDiv;
        
        target.set(x, y, z);
        
        const energyPulse = Math.pow(Math.abs(Math.sin(xi1 * 3.0 - time * 5.0)), 8.0);
        const depth = (x4 + 1.0) / 2.0;
        
        const hue = (u + time * 0.15 + depth * 0.2) % 1.0;
        const sat = 0.6 + 0.4 * depth;
        const lum = 0.15 + 0.4 * depth + 0.45 * energyPulse;
        
        color.setHSL(hue, sat, Math.min(1.0, Math.max(0.0, lum)));
        
        if (i === 0) {
        setInfo("4D Hopf Fibration", "Stereographic projection of an S3 hypersphere manifesting as a breathing quantum torus.");
        annotate("core", new THREE.Vector3(0, 0, 0), "Projection Origin");
        }
        // USER CODE END

        positions[i].lerp(target, 0.1);
        dummy.position.copy(positions[i]);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
        meshRef.current.setColorAt(i, pColor);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, material, count]} />
  );
};

export default function App() {
  return (
    <div style={{ width: '100%', height: '100%', background: '#000' }}>
      <Canvas camera={{ position: [0, 0, 100], fov: 60 }}>
        <fog attach="fog" args={['#000000', 0.01]} />
        <ParticleSwarm />
        <OrbitControls autoRotate={true} enableZoom={false} enablePan={false} />
        <Effects disableGamma>
            <unrealBloomPass threshold={0} strength={0.4} radius={0.4} />
        </Effects>
      </Canvas>
    </div>
  );
}