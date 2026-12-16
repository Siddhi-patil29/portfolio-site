"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SpurGear } from "./EngineeringGeometries";

function TurbineRotor() {
  const rotorRef = useRef<THREE.Group | null>(null);
  const blades = Array.from({ length: 12 }, (_, idx) => idx);

  useFrame((_, delta) => {
    if (rotorRef.current) {
      rotorRef.current.rotation.z += delta * 0.85;
    }
  });

  return (
    <group ref={rotorRef} position={[0, 0, 0.42]}>
      {/* Central machined nose cone */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.32, 0.65, 24]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.14} />
      </mesh>

      {/* Outer intake shroud */}
      <mesh>
        <torusGeometry args={[1.05, 0.06, 16, 48]} />
        <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.22} />
      </mesh>

      {/* Electric-blue telemetry accent ring */}
      <mesh position={[0, 0, -0.05]}>
        <torusGeometry args={[0.88, 0.018, 12, 48]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0ea5e9"
          emissiveIntensity={1.2}
          metalness={0.4}
          roughness={0.2}
        />
      </mesh>

      {/* Radial turbine blades */}
      {blades.map((idx) => {
        const angle = (idx / blades.length) * Math.PI * 2;
        return (
          <group key={idx} rotation={[0, 0, angle]}>
            <mesh position={[0.56, 0, 0]} rotation={[0.45, 0.25, 0]}>
              <boxGeometry args={[0.62, 0.14, 0.035]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.92}
                roughness={0.18}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export default function HeroAssembly3D() {
  const assemblyRef = useRef<THREE.Group | null>(null);
  const primaryGearRef = useRef<THREE.Group | null>(null);
  const secondaryGearRef = useRef<THREE.Group | null>(null);
  const planetaryRingRef = useRef<THREE.Group | null>(null);

  useFrame((state, delta) => {
    if (primaryGearRef.current) {
      primaryGearRef.current.rotation.z -= delta * 0.35;
    }
    if (secondaryGearRef.current) {
      secondaryGearRef.current.rotation.z += delta * 0.56;
    }
    if (planetaryRingRef.current) {
      planetaryRingRef.current.rotation.z += delta * 0.12;
    }
    if (assemblyRef.current) {
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.35 - 0.2;
      assemblyRef.current.rotation.x = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.x,
        targetX,
        0.05
      );
      assemblyRef.current.rotation.y = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.y,
        targetY,
        0.05
      );
    }
  });

  return (
    <group ref={assemblyRef} position={[0, 0, 0]}>
      {/* Main Precision Drive Gear */}
      <group ref={primaryGearRef} position={[0, 0, -0.25]}>
        <SpurGear
          teeth={20}
          outerRadius={1.55}
          innerRadius={0.48}
          depth={0.34}
          color="#94a3b8"
          metalness={0.9}
          roughness={0.22}
        />
      </group>

      {/* Secondary Meshing Pinion Gear */}
      <group ref={secondaryGearRef} position={[1.98, -0.95, -0.25]}>
        <SpurGear
          teeth={12}
          outerRadius={0.92}
          innerRadius={0.28}
          depth={0.3}
          color="#64748b"
          metalness={0.88}
          roughness={0.26}
        />
      </group>

      {/* Outer Steel Wireframe Reference Ring */}
      <group ref={planetaryRingRef}>
        <mesh rotation={[Math.PI / 10, 0, 0]}>
          <torusGeometry args={[2.25, 0.015, 10, 72]} />
          <meshStandardMaterial
            color="#3a6b9e"
            metalness={0.7}
            roughness={0.3}
            wireframe
          />
        </mesh>
      </group>

      {/* Automotive Radial Turbine Core */}
      <TurbineRotor />
    </group>
  );
}
