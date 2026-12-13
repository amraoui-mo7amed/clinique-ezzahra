import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function SurgicalLattice({ scrollProgress }) {
  const groupRef = useRef();
  const ringA = useRef();
  const ringB = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const mx = state.pointer.x * 0.38;
    const my = state.pointer.y * 0.38;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        t * 0.2 + mx + scrollProgress.current * Math.PI * 1.2,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -my * 0.55,
        0.05
      );
    }

    if (ringA.current) ringA.current.rotation.z = t * 0.25;
    if (ringB.current) ringB.current.rotation.z = -t * 0.18;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.75} rotationIntensity={0.3} floatIntensity={0.6}>
        {/* Glass Dodecahedron Core */}
        <mesh>
          <dodecahedronGeometry args={[1.2, 0]} />
          <MeshTransmissionMaterial
            backside
            samples={8}
            thickness={1.2}
            chromaticAberration={0.07}
            distortion={0.14}
            ior={1.48}
            color="#99F6E4"
            roughness={0.08}
          />
        </mesh>

        {/* Teal Wireframe Cage */}
        <mesh>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshStandardMaterial
            color="#14B8A6"
            wireframe
            emissive="#14B8A6"
            emissiveIntensity={0.55}
          />
        </mesh>

        <mesh ref={ringA} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[2.05, 0.024, 24, 128]} />
          <meshStandardMaterial color="#14B8A6" metalness={0.9} roughness={0.2} />
        </mesh>

        <mesh ref={ringB} rotation={[-Math.PI / 4, 0.5, 0]}>
          <torusGeometry args={[2.35, 0.015, 24, 128]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.85} roughness={0.2} />
        </mesh>
      </Float>

      <Sparkles count={55} scale={6.2} size={2.1} speed={0.3} color="#14B8A6" opacity={0.55} />
    </group>
  );
}

export default function Scene3D({ scrollProgress }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 6], fov: 42 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 5]} intensity={1.7} color="#F0FDFA" />
      <pointLight position={[-4, -3, 4]} intensity={2} color="#14B8A6" />
      <Environment preset="city" />
      <SurgicalLattice scrollProgress={scrollProgress} />
    </Canvas>
  );
}
