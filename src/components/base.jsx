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

  const PARAMS = useMemo(() => ({"scale":119,"flow":0,"chaos":5,"bands":17.15}), []);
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
        
        const scale = addControl("scale", "Field Radius", 20, 200, 100);
        const flow = addControl("flow", "Flow Speed", 0, 3, 1.0);
        const chaos = addControl("chaos", "Chaos", 0, 5, 2.0);
        const bands = addControl("bands", "Energy Bands", 1, 20, 10);
        
        const t = time * flow;
        const fi = i / count;
        
        // Golden angle for even distribution
        const ga = 2.399963229728653;
        const r = Math.sqrt(fi);
        
        // Base spiral disk
        const baseAngle = i * ga;
        const baseRadius = scale * r;
        
        // Multi-frequency perturbation (strange attractor feel)
        const a1 = baseAngle + Math.sin(t + fi * bands) * chaos;
        const a2 = baseAngle * 0.5 + Math.cos(t * 0.7 + fi * bands * 0.5) * chaos;
        
        // Position with interference field
        const x = Math.cos(a1) * baseRadius + Math.sin(a2) * scale * 0.3;
        const y = Math.sin(a1) * baseRadius + Math.cos(a2) * scale * 0.3;
        
        // Vertical wave layering
        const zWave = Math.sin(baseRadius * 0.05 + t + fi * bands) + Math.cos(a2 * 1.5);
        const z = zWave * scale * 0.4;
        
        // Swirl rotation around Y axis
        const rot = t * 0.4;
        const cr = Math.cos(rot);
        const sr = Math.sin(rot);
        
        const fx = x * cr - z * sr;
        const fz = x * sr + z * cr;
        
        target.set(fx, y, fz);
        
        // Color based on energy bands + radius
        const hue = (fi + zWave * 0.15 + t * 0.05) % 1.0;
        const light = 0.45 + 0.35 * (0.5 + 0.5 * zWave);
        color.setHSL(hue, 0.85, light);
        
        if (i === 0) {
        setInfo("Strange Attractor Bloom", "A golden-angle particle field warped by multi-frequency attractor waves and rotating energy bands.");
        annotate("center", new THREE.Vector3(0, 0, 0), "Attractor Core");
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
    <div style={{ width: '100vw', height: '100vh', background: '#000' }}>
      <Canvas camera={{ position: [0, 0, 100], fov: 60 }}>
        <fog attach="fog" args={['#000000', 0.01]} />
        <ParticleSwarm />
        <OrbitControls autoRotate={true} />
        <Effects disableGamma>
            <unrealBloomPass threshold={0} strength={1.8} radius={0.4} />
        </Effects>
      </Canvas>
    </div>
  );
}