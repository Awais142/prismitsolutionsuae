"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

// ──────────────────────────────────────────────
// Distorted Icosahedron with mouse parallax
// ──────────────────────────────────────────────

function DistortedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    // Slow auto-rotation
    meshRef.current.rotation.x += delta * 0.08;
    meshRef.current.rotation.y += delta * 0.12;

    // Mouse parallax tilt
    meshRef.current.rotation.x +=
      (pointer.y * 0.3 - meshRef.current.rotation.x) * delta * 0.5;
    meshRef.current.rotation.y +=
      (pointer.x * 0.3 - meshRef.current.rotation.y) * delta * 0.5;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={2.2}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#0D9488"
          emissive="#10B981"
          emissiveIntensity={0.15}
          roughness={0.3}
          metalness={0.8}
          wireframe={true}
          distort={0.25}
          speed={2}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

// ──────────────────────────────────────────────
// Ambient particles for depth
// ──────────────────────────────────────────────

function Particles() {
  const ref = useRef<THREE.Points>(null);

  const particles = useMemo(() => {
    const count = 80;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles, 3]}
          count={particles.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#10B981"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

// ──────────────────────────────────────────────
// Main Scene
// ──────────────────────────────────────────────

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#0D9488" />
        <pointLight position={[-10, -10, -5]} intensity={0.3} color="#10B981" />
        <DistortedSphere />
        <Particles />
      </Canvas>
    </div>
  );
}
