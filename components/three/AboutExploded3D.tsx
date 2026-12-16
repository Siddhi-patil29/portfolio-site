"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SpurGear } from "./EngineeringGeometries";

interface AboutExploded3DProps {
  explosionFactor?: number;
}

export default function AboutExploded3D({
  explosionFactor = 0.65,
}: AboutExploded3DProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const topCapRef = useRef<THREE.Group | null>(null);
  const pistonRef = useRef<THREE.Group | null>(null);
  const conRodRef = useRef<THREE.Group | null>(null);
  const crankRef = useRef<THREE.Group | null>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const spread = explosionFactor + Math.sin(t * 0.9) * 0.12;

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.28 + state.pointer.y * 0.12,
        0.05
      );
    }
    if (topCapRef.current) {
      topCapRef.current.position.y = 1.05 * spread + 0.45;
    }
    if (pistonRef.current) {
      pistonRef.current.position.y = 0.35 * spread + 0.1;
    }
    if (conRodRef.current) {
      conRodRef.current.position.y = -0.38 * spread - 0.15;
    }
    if (crankRef.current) {
      crankRef.current.position.y = -1.05 * spread - 0.45;
      crankRef.current.rotation.z += delta * 0.6;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Wireframe CAD Cylinder Sleeve */}
      <mesh>
        <cylinderGeometry args={[1.05, 1.05, 2.6, 24, 4, true]} />
        <meshStandardMaterial
          color="#38bdf8"
          wireframe
          transparent
          opacity={0.32}
        />
      </mesh>

      {/* 1. Cylinder Head / Valve Cap */}
      <group ref={topCapRef}>
        <mesh>
          <cylinderGeometry args={[0.92, 0.96, 0.24, 32]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[-0.3, 0.18, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.22, 16]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.7} />
        </mesh>
        <mesh position={[0.3, 0.18, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.22, 16]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.7} />
        </mesh>
      </group>

      {/* 2. Precision Piston Head + Compression Rings */}
      <group ref={pistonRef}>
        <mesh>
          <cylinderGeometry args={[0.72, 0.72, 0.56, 32]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.92} roughness={0.18} />
        </mesh>
        {[0.18, 0.04].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.735, 0.018, 10, 36]} />
            <meshStandardMaterial color="#38bdf8" metalness={0.8} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* 3. Forged Connecting Rod */}
      <group ref={conRodRef}>
        <mesh>
          <boxGeometry args={[0.18, 0.85, 0.14]} />
          <meshStandardMaterial color="#64748b" metalness={0.86} roughness={0.28} />
        </mesh>
        <mesh position={[0, -0.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.22, 0.06, 12, 24]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* 4. Crankshaft Timing Gear */}
      <group ref={crankRef}>
        <SpurGear
          teeth={16}
          outerRadius={0.86}
          innerRadius={0.24}
          depth={0.24}
          color="#cbd5e1"
        />
      </group>
    </group>
  );
}
