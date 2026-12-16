"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function CricketStadium3D({
  lightsBoost = 1,
}: {
  lightsBoost?: number;
}) {
  const stadiumRef = useRef<THREE.Group | null>(null);
  const ballRef = useRef<THREE.Group | null>(null);
  const batRef = useRef<THREE.Group | null>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (stadiumRef.current) {
      stadiumRef.current.rotation.y += delta * 0.14;
    }
    if (ballRef.current) {
      ballRef.current.rotation.x += delta * 1.4;
      ballRef.current.rotation.z += delta * 0.9;
      ballRef.current.position.y = 0.85 + Math.sin(t * 2.2) * 0.14;
    }
    if (batRef.current) {
      batRef.current.rotation.z = -0.35 + Math.sin(t * 1.1) * 0.06;
    }
  });

  const floodlightCorners: [number, number, number][] = [
    [-1.65, 0.75, -1.65],
    [1.65, 0.75, -1.65],
    [-1.65, 0.75, 1.65],
    [1.65, 0.75, 1.65],
  ];

  return (
    <group ref={stadiumRef} position={[0, -0.45, 0]}>
      {/* Stadium Outer Bowl Ring */}
      <mesh position={[0, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.15, 0.24, 14, 56]} />
        <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.35} />
      </mesh>

      {/* Outfield Turf */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[2.05, 2.1, 0.12, 48]} />
        <meshStandardMaterial color="#14532d" roughness={0.85} metalness={0.05} />
      </mesh>

      {/* 22-Yard Pitch Strip */}
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[0.52, 0.04, 1.9]} />
        <meshStandardMaterial color="#d6b88d" roughness={0.9} />
      </mesh>

      {/* Stumps at Bowler/Batsman Ends */}
      {[-0.78, 0.78].map((zPos, endIdx) => (
        <group key={endIdx} position={[0, 0.22, zPos]}>
          {[-0.08, 0, 0.08].map((xPos, i) => (
            <mesh key={i} position={[xPos, 0, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.36, 8]} />
              <meshStandardMaterial color="#f8fafc" />
            </mesh>
          ))}
        </group>
      ))}

      {/* Stadium Floodlight Towers */}
      {floodlightCorners.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh>
            <cylinderGeometry args={[0.04, 0.055, 1.5, 10]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.78, 0]}>
            <boxGeometry args={[0.38, 0.18, 0.1]} />
            <meshStandardMaterial
              color="#e0f2fe"
              emissive="#bae6fd"
              emissiveIntensity={0.85 * lightsBoost}
            />
          </mesh>
        </group>
      ))}

      {/* Rotating Leather Cricket Ball with Seam */}
      <group ref={ballRef} position={[-0.45, 0.85, 0.25]}>
        <mesh>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshStandardMaterial color="#991b1b" roughness={0.35} metalness={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.203, 0.012, 8, 32]} />
          <meshStandardMaterial color="#f8fafc" />
        </mesh>
      </group>

      {/* Stylized Willow Cricket Bat */}
      <group ref={batRef} position={[0.45, 0.8, -0.15]} rotation={[0.15, -0.3, -0.35]}>
        {/* Handle */}
        <mesh position={[0, 0.58, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.48, 12]} />
          <meshStandardMaterial color="#0f172a" roughness={0.7} />
        </mesh>
        {/* Blade */}
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[0.22, 0.72, 0.07]} />
          <meshStandardMaterial color="#e7cba9" roughness={0.55} />
        </mesh>
      </group>
    </group>
  );
}
