import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface AmbientSceneProps {
  tier: 'high' | 'medium' | 'fallback';
  isTransitioning?: boolean;
  mode?: 'welcome' | 'ambient';
}

function KineticSculpture({
  isTransitioning = false,
  mode = 'welcome',
}: {
  isTransitioning?: boolean;
  mode?: 'welcome' | 'ambient';
}) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const sphereGroupRef = useRef<THREE.Group>(null);
  const progressRef = useRef(0);

  // Deduplicated vertex positions from the wireframe sphere for clean blue connecting nodes
  const { sphereGeo, nodePositionsGeo } = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.48, 1);
    const posAttr = geo.attributes.position;
    const unique = new Map<string, [number, number, number]>();

    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const z = posAttr.getZ(i);
      const key = `${x.toFixed(3)}_${y.toFixed(3)}_${z.toFixed(3)}`;
      if (!unique.has(key)) {
        unique.set(key, [x, y, z]);
      }
    }

    const flat = new Float32Array(unique.size * 3);
    let idx = 0;
    for (const [x, y, z] of unique.values()) {
      flat[idx++] = x;
      flat[idx++] = y;
      flat[idx++] = z;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(flat, 3));

    return { sphereGeo: geo, nodePositionsGeo: pointsGeo };
  }, []);

  const torusGeo = useMemo(() => new THREE.TorusGeometry(2.08, 0.008, 16, 128), []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const targetX = state.pointer.x * (mode === 'welcome' ? 0.24 : 0.14);
    const targetY = state.pointer.y * (mode === 'welcome' ? 0.18 : 0.1);

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetX + state.clock.elapsedTime * 0.055,
      0.045
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -targetY + 0.18,
      0.045
    );

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.09;
      outerRingRef.current.rotation.x += delta * 0.04;
    }

    if (sphereGroupRef.current) {
      sphereGroupRef.current.rotation.y -= delta * 0.08;
    }

    if (isTransitioning) {
      progressRef.current = THREE.MathUtils.lerp(progressRef.current, 1, 0.06);
      groupRef.current.position.z = THREE.MathUtils.lerp(0, 4.5, progressRef.current);
      const s = THREE.MathUtils.lerp(1, 2.15, progressRef.current);
      groupRef.current.scale.setScalar(s);
    } else {
      progressRef.current = THREE.MathUtils.lerp(progressRef.current, 0, 0.08);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, 0, 0.08);
      groupRef.current.scale.setScalar(mode === 'welcome' ? 1 : 0.85);
    }
  });

  return (
    <group ref={groupRef} position={mode === 'welcome' ? [0.15, 0, -0.4] : [2.4, 0.2, -1]}>
      <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.35}>
        <group ref={sphereGroupRef}>
          {/* Outer geodesic wireframe sphere */}
          <mesh geometry={sphereGeo}>
            <meshStandardMaterial
              color="#7C96E8"
              metalness={0.5}
              roughness={0.35}
              wireframe
              transparent
              opacity={mode === 'welcome' ? 0.24 : 0.15}
            />
          </mesh>

          {/* Subtle electric-blue vertex nodes */}
          <points geometry={nodePositionsGeo}>
            <pointsMaterial
              color="#527BFF"
              size={mode === 'welcome' ? 0.065 : 0.045}
              sizeAttenuation
              transparent
              opacity={mode === 'welcome' ? 0.85 : 0.45}
            />
          </points>

          {/* Inner structural wireframe */}
          <mesh scale={0.62}>
            <octahedronGeometry args={[1.1, 0]} />
            <meshStandardMaterial
              color="#527BFF"
              emissive="#527BFF"
              emissiveIntensity={0.28}
              wireframe
              transparent
              opacity={mode === 'welcome' ? 0.36 : 0.2}
            />
          </mesh>
        </group>

        {/* Precision orbital hairline ring */}
        <mesh ref={outerRingRef} geometry={torusGeo} rotation={[Math.PI / 3, 0.22, 0]}>
          <meshBasicMaterial
            color="#F5F3EE"
            transparent
            opacity={mode === 'welcome' ? 0.14 : 0.08}
          />
        </mesh>
      </Float>
    </group>
  );
}

export function AmbientScene({
  tier,
  isTransitioning = false,
  mode = 'welcome',
}: AmbientSceneProps) {
  if (tier === 'fallback') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-[34rem] w-[34rem] rounded-full bg-[#527BFF]/12 blur-[130px]" />
        <div className="absolute bottom-[-10rem] right-1/4 h-[28rem] w-[28rem] rounded-full bg-[#1C2847]/45 blur-[120px]" />
      </div>
    );
  }

  const particleCount = tier === 'medium' ? 22 : mode === 'welcome' ? 42 : 28;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Canvas
        dpr={tier === 'medium' ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, 6.4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 6, 5]} intensity={1.1} color="#F5F3EE" />
        <pointLight position={[-4, -3, 3]} intensity={1.3} color="#527BFF" />

        <KineticSculpture isTransitioning={isTransitioning} mode={mode} />

        <Sparkles
          count={particleCount}
          scale={[10.5, 6.5, 4.5]}
          size={1.25}
          speed={0.18}
          opacity={0.3}
          color="#F5F3EE"
        />
        <Sparkles
          count={Math.floor(particleCount * 0.4)}
          scale={[8.5, 5.5, 4]}
          size={1.65}
          speed={0.16}
          opacity={0.38}
          color="#527BFF"
        />
      </Canvas>
    </div>
  );
}
