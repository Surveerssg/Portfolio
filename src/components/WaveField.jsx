import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ParticleField = () => {
  const meshRef = useRef();
  const count = 8000;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const positions = useMemo(() => {
    const pos = [];
    const gridSize = Math.ceil(Math.cbrt(count));
    const spacing = 3;
    
    for (let i = 0; i < count; i++) {
      const x = (i % gridSize) * spacing - (gridSize * spacing) / 2;
      const y = (Math.floor(i / gridSize) % gridSize) * spacing - (gridSize * spacing) / 2;
      const z = Math.floor(i / (gridSize * gridSize)) * spacing - (gridSize * spacing) / 2;
      pos.push(new THREE.Vector3(x, y, z));
    }
    return pos;
  }, []);

  const geometry = useMemo(() => new THREE.SphereGeometry(0.15, 8, 8), []);
  const material = useMemo(() => new THREE.MeshBasicMaterial({ color: 0xffffff }), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const basePos = positions[i];
      
      // Create flowing wave motion
      const waveX = Math.sin(basePos.x * 0.1 + time * 0.5) * 2;
      const waveY = Math.cos(basePos.y * 0.1 + time * 0.3) * 2;
      const waveZ = Math.sin(basePos.z * 0.1 + time * 0.4) * 2;
      
      // Combine waves for organic motion
      const x = basePos.x + waveX;
      const y = basePos.y + waveY;
      const z = basePos.z + waveZ;
      
      dummy.position.set(x, y, z);
      
      // Subtle rotation
      dummy.rotation.x = time * 0.2 + basePos.x * 0.1;
      dummy.rotation.y = time * 0.15 + basePos.y * 0.1;
      
      // Calculate distance from center for color
      const dist = Math.sqrt(x * x + y * y + z * z);
      const normalizedDist = (dist % 30) / 30;
      
      // Color gradient: steel blue to warm gray from your palette
      const hue = 0.55 + normalizedDist * 0.1; // Blue to teal range
      const sat = 0.3 + Math.sin(time + i * 0.01) * 0.2;
      const light = 0.4 + Math.sin(time * 2 + normalizedDist * 10) * 0.3;
      
      color.setHSL(hue, sat, light);
      
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      meshRef.current.setColorAt(i, color);
    }
    
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, material, count]} />
  );
};

export default function WaveField() {
  return (
    <div style={{ width: '100%', height: '100%', background: 'transparent' }}>
      <Canvas 
        camera={{ position: [0, 0, 60], fov: 75 }}
        style={{ background: 'transparent' }}
      >
        <fog attach="fog" args={['#000000', 30, 100]} />
        <ambientLight intensity={0.5} />
        <ParticleField />
      </Canvas>
    </div>
  );
}
