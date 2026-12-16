"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SpurGear } from "./EngineeringGeometries";

/** 7. Leadership – ISHRAE Engineering Conference Stage */
export function LeadershipStage3D() {
  const groupRef = useRef<THREE.Group | null>(null);
  const fanRef = useRef<THREE.Group | null>(null);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.16;
    if (fanRef.current) fanRef.current.rotation.z += delta * 1.8;
  });

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      {/* Conference Stage Platform */}
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[1.95, 2.1, 0.22, 48]} />
        <meshStandardMaterial color="#18202c" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.23, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.94, 0.02, 10, 48]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.9} />
      </mesh>

      {/* Curved Presentation Backdrop Screen */}
      <mesh position={[0, 0.55, -0.85]}>
        <boxGeometry args={[2.35, 1.25, 0.08]} />
        <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.2} />
      </mesh>
      {/* HVAC Impeller Graphic on Stage Screen */}
      <group ref={fanRef} position={[0, 0.55, -0.78]}>
        <mesh>
          <torusGeometry args={[0.38, 0.025, 10, 32]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]}>
            <boxGeometry args={[0.64, 0.08, 0.02]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Speaker Podium */}
      <mesh position={[0, 0.1, 0.45]}>
        <boxGeometry args={[0.42, 0.72, 0.34]} />
        <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.22} />
      </mesh>
    </group>
  );
}

/** 8. Certifications – Holographic Metallic Achievement Gallery */
export function CertificationsWall3D({ activeIndex = 0 }: { activeIndex?: number }) {
  const groupRef = useRef<THREE.Group | null>(null);
  const ringRef = useRef<THREE.Mesh | null>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      const targetRot = -activeIndex * 0.18;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRot,
        0.04
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.35;
    }
  });

  const angles = [-0.8, -0.4, 0, 0.4, 0.8];

  return (
    <group ref={groupRef}>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} position={[0, -0.95, 0]}>
        <torusGeometry args={[1.85, 0.02, 10, 64]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.85} />
      </mesh>
      {angles.map((angle, idx) => {
        const radius = 1.65;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius - 1.3;
        const isHighlighted = idx === activeIndex % angles.length;
        return (
          <group key={idx} position={[x, 0.05, z]} rotation={[0, -angle, 0]}>
            <mesh>
              <boxGeometry args={[0.68, 0.92, 0.05]} />
              <meshStandardMaterial
                color={isHighlighted ? "#e2e8f0" : "#475569"}
                metalness={0.9}
                roughness={0.2}
              />
            </mesh>
            <mesh position={[0, 0, 0.03]}>
              <boxGeometry args={[0.56, 0.78, 0.015]} />
              <meshStandardMaterial
                color="#0f172a"
                emissive={isHighlighted ? "#0284c7" : "#000000"}
                emissiveIntensity={isHighlighted ? 0.55 : 0}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/** 9. Education – Mechanical Blueprint Drafting Compass & Grid */
export function EducationBlueprint3D() {
  const groupRef = useRef<THREE.Group | null>(null);
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.25;
  });
  return (
    <group ref={groupRef} position={[0, -0.15, 0]}>
      <gridHelper args={[3.6, 12, "#38bdf8", "#1e293b"]} position={[0, -0.75, 0]} />
      {/* Drafting Compass Arms */}
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.28, 16]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.18} />
      </mesh>
      <mesh position={[-0.36, 0.02, 0]} rotation={[0, 0, -0.38]}>
        <boxGeometry args={[0.09, 1.45, 0.09]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.22} />
      </mesh>
      <mesh position={[0.36, 0.02, 0]} rotation={[0, 0, 0.38]}>
        <boxGeometry args={[0.09, 1.45, 0.09]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.22} />
      </mesh>
      {/* Precision Blueprint Ring */}
      <mesh position={[0, -0.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.85, 0.025, 10, 48]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}

/** 10. Experience – Industrial CAD Workstation */
export function ExperienceWorkstation3D() {
  const groupRef = useRef<THREE.Group | null>(null);
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.22;
  });
  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      {/* Desk */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[2.5, 0.1, 1.35]} />
        <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.35} />
      </mesh>
      {/* Dual Curved Monitors */}
      <mesh position={[-0.56, 0.52, -0.28]} rotation={[0, 0.22, 0]}>
        <boxGeometry args={[1.05, 0.65, 0.05]} />
        <meshStandardMaterial color="#0f172a" emissive="#0369a1" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[0.56, 0.52, -0.28]} rotation={[0, -0.22, 0]}>
        <boxGeometry args={[1.05, 0.65, 0.05]} />
        <meshStandardMaterial color="#0f172a" emissive="#0284c7" emissiveIntensity={0.35} />
      </mesh>
      {/* Desktop CAD Specimen */}
      <SpurGear
        teeth={10}
        outerRadius={0.28}
        innerRadius={0.09}
        depth={0.12}
        position={[0.65, 0.06, 0.25]}
        rotation={[Math.PI / 2, 0, 0]}
        color="#38bdf8"
      />
    </group>
  );
}

/** 11. Contact – Converging Collaborative Gears */
export function ContactGears3D() {
  const leftGearRef = useRef<THREE.Group | null>(null);
  const rightGearRef = useRef<THREE.Group | null>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const converge = Math.min(1, t * 0.45);
    const offset = THREE.MathUtils.lerp(1.55, 1.02, converge);

    if (leftGearRef.current) {
      leftGearRef.current.position.x = -offset;
      leftGearRef.current.rotation.z += delta * 0.5;
    }
    if (rightGearRef.current) {
      rightGearRef.current.position.x = offset;
      rightGearRef.current.rotation.z -= delta * 0.5;
    }
  });

  return (
    <group rotation={[0.22, 0.15, 0]}>
      <group ref={leftGearRef} position={[-1.02, 0, 0]}>
        <SpurGear teeth={16} outerRadius={1.12} innerRadius={0.34} depth={0.26} color="#cbd5e1" />
      </group>
      <group ref={rightGearRef} position={[1.02, 0, 0]}>
        <SpurGear teeth={16} outerRadius={1.12} innerRadius={0.34} depth={0.26} color="#38bdf8" />
      </group>
    </group>
  );
}
