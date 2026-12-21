import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HeroSceneProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

function KineticArchitecture({
  isMobile,
  reducedMotion,
}: HeroSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const pointerTarget = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerTarget.current = { x: nx, y: ny };
    };

    const handleScroll = () => {
      const vh = window.innerHeight || 1;
      scrollProgress.current = Math.min(window.scrollY / vh, 1.5);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion]);

  // Interconnected orbital nodes
  const { nodePositions, lineGeometry } = useMemo(() => {
    const count = isMobile ? 8 : 14;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = isMobile ? 2.1 : 2.35;
      pts.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ),
      );
    }

    const linePositions: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 2.65) {
          linePositions.push(pts[i].x, pts[i].y, pts[i].z);
          linePositions.push(pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(linePositions, 3),
    );
    return { nodePositions: pts, lineGeometry: geo };
  }, [isMobile]);

  // Subtle ambient spatial particles
  const particleGeometry = useMemo(() => {
    const count = isMobile ? 140 : 380;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 3.2 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [isMobile]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const s = scrollProgress.current;

    if (rootRef.current) {
      const targetRotY = pointerTarget.current.x * 0.35 + s * 0.65;
      const targetRotX = pointerTarget.current.y * 0.2 + s * 0.25;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.045,
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.045,
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        -s * 0.6,
        0.06,
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22;
      coreRef.current.rotation.x = Math.sin(t * 0.4) * 0.25;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.14;
      ringARef.current.rotation.x = Math.PI * 0.32 + Math.sin(t * 0.25) * 0.08;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.11;
      ringBRef.current.rotation.y = Math.PI * 0.28 + Math.cos(t * 0.2) * 0.08;
    }

    if (nodesRef.current) {
      nodesRef.current.rotation.y -= delta * 0.09;
      nodesRef.current.rotation.z += delta * 0.04;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.025;
    }

    // Subtle camera depth breath on scroll
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      (isMobile ? 7.6 : 6.4) + s * 1.4,
      0.05,
    );
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 5]} intensity={1.8} color="#f8fafc" />
      <pointLight position={[-4, -3, 3]} intensity={1.6} color="#38bdf8" />
      <pointLight position={[4, 2, -3]} intensity={1.2} color="#d8b37c" />

      <group
        ref={rootRef}
        position={[isMobile ? 0 : 1.45, isMobile ? 0.35 : 0.05, 0]}
        scale={isMobile ? 0.78 : 1}
      >
        {/* Central Precision Core */}
        <mesh ref={coreRef} castShadow receiveShadow>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color="#0e1420"
            metalness={0.85}
            roughness={0.22}
            emissive="#0c263d"
            emissiveIntensity={0.45}
            flatShading
          />
        </mesh>

        {/* Outer Architectural Wireframe Shell */}
        <mesh rotation={[0.4, 0.2, 0]}>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshBasicMaterial
            color="#38bdf8"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

        {/* Kinetic Orbital Gimbal Rings */}
        <mesh ref={ringARef}>
          <torusGeometry args={[1.82, 0.014, 16, 96]} />
          <meshStandardMaterial
            color="#7dd3fc"
            emissive="#38bdf8"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        <mesh ref={ringBRef}>
          <torusGeometry args={[2.16, 0.01, 16, 96]} />
          <meshStandardMaterial
            color="#d8b37c"
            emissive="#d8b37c"
            emissiveIntensity={0.35}
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>

        {/* Interconnected Node Lattice */}
        <group ref={nodesRef}>
          <lineSegments geometry={lineGeometry}>
            <lineBasicMaterial color="#38bdf8" transparent opacity={0.16} />
          </lineSegments>
          {nodePositions.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[idx % 3 === 0 ? 0.055 : 0.038, 12, 12]} />
              <meshStandardMaterial
                color={idx % 3 === 0 ? '#ebd1a7' : '#7dd3fc'}
                emissive={idx % 3 === 0 ? '#d8b37c' : '#38bdf8'}
                emissiveIntensity={0.85}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* Atmospheric Particle Field */}
      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          size={isMobile ? 0.03 : 0.024}
          color="#94a3b8"
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export default function HeroScene({ isMobile, reducedMotion }: HeroSceneProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, isMobile ? 7.6 : 6.4], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <KineticArchitecture isMobile={isMobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
