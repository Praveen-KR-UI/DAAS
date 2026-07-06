"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import type { Group, Mesh } from "three";

function Rotor({ position }: { position: [number, number, number] }) {
  const blade = useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (blade.current) blade.current.rotation.y += delta * 24;
  });
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.05, 0.07, 0.16, 16]} />
        <meshStandardMaterial color="#17294a" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh ref={blade} position={[0, 0.1, 0]}>
        <boxGeometry args={[1.1, 0.02, 0.09]} />
        <meshStandardMaterial
          color="#06b6d4"
          metalness={0.6}
          roughness={0.2}
          transparent
          opacity={0.85}
        />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.62, 0.03, 12, 48]} />
        <meshStandardMaterial color="#2563eb" metalness={0.7} roughness={0.25} />
      </mesh>
    </group>
  );
}

function DroneModel() {
  const group = useRef<Group>(null);

  useFrame(({ pointer, clock }) => {
    if (!group.current) return;
    const t = clock.elapsedTime;
    group.current.rotation.y += (pointer.x * 0.7 - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (-pointer.y * 0.35 - group.current.rotation.x) * 0.04;
    group.current.position.y = Math.sin(t * 1.2) * 0.12;
    group.current.position.x = pointer.x * 0.4;
  });

  const arms: [number, number, number][] = [
    [1.05, 0.18, 1.05],
    [-1.05, 0.18, 1.05],
    [1.05, 0.18, -1.05],
    [-1.05, 0.18, -1.05],
  ];

  return (
    <group ref={group} scale={1.15}>
      <mesh>
        <boxGeometry args={[1.3, 0.32, 1.6]} />
        <meshStandardMaterial color="#0a1628" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[0.9, 0.18, 1.1]} />
        <meshStandardMaterial color="#10203a" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.05, 0.85]}>
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={0.7}
          metalness={0.4}
          roughness={0.15}
        />
      </mesh>
      {arms.map((pos, i) => (
        <group key={i}>
          <mesh
            position={[pos[0] / 2, pos[1], pos[2] / 2]}
            rotation={[0, Math.atan2(pos[0], pos[2]), Math.PI / 2]}
          >
            <cylinderGeometry args={[0.05, 0.05, 1.55, 12]} />
            <meshStandardMaterial color="#17294a" metalness={0.8} roughness={0.3} />
          </mesh>
          <Rotor position={pos} />
        </group>
      ))}
      <mesh position={[0, -0.34, 0]}>
        <boxGeometry args={[0.7, 0.1, 0.7]} />
        <meshStandardMaterial
          color="#10b981"
          emissive="#10b981"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}

export default function Drone3D({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 1.4, 5.2], fov: 42 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[4, 6, 4]} intensity={1.4} />
          <pointLight position={[-4, 2, -3]} intensity={0.7} color="#06b6d4" />
          <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
            <DroneModel />
          </Float>
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
