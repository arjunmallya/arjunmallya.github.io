import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AboutCoreSceneProps {
  reducedMotion: boolean;
}

function NeuralLattice({ reducedMotion }: AboutCoreSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
      groupRef.current.rotation.x = Math.sin(t * 0.35) * 0.18;
    }
    if (innerRef.current) {
      innerRef.current.rotation.z -= delta * 0.25;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.x += delta * 0.14;
      outerRingRef.current.rotation.y -= delta * 0.12;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 4]} intensity={1.6} color="#f8fafc" />
      <pointLight position={[-3, -2, 3]} intensity={1.4} color="#38bdf8" />
      <pointLight position={[3, 2, -2]} intensity={1.1} color="#d8b37c" />

      <group ref={groupRef}>
        <mesh ref={innerRef}>
          <octahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial
            color="#111827"
            metalness={0.88}
            roughness={0.18}
            emissive="#1e3a5f"
            emissiveIntensity={0.45}
          />
        </mesh>

        <mesh>
          <octahedronGeometry args={[1.42, 1]} />
          <meshBasicMaterial
            color="#7dd3fc"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>

        <mesh ref={outerRingRef}>
          <torusKnotGeometry args={[1.55, 0.018, 128, 16, 2, 3]} />
          <meshStandardMaterial
            color="#d8b37c"
            emissive="#d8b37c"
            emissiveIntensity={0.35}
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>
      </group>
    </>
  );
}

export default function AboutCoreScene({ reducedMotion }: AboutCoreSceneProps) {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <NeuralLattice reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
