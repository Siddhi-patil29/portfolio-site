"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { FeaturedProject } from "@/data/portfolio";

function SolarEVSwappingStation3D() {
  const groupRef = useRef<THREE.Group | null>(null);
  const activePackRef = useRef<THREE.Mesh | null>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.24;
    }
    if (activePackRef.current) {
      activePackRef.current.position.z = 0.42 + Math.sin(t * 2) * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      {/* Base Platform & 2W/3W EV Charging Pad */}
      <mesh position={[0, -0.55, 0]}>
        <boxGeometry args={[3.1, 0.12, 2.2]} />
        <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[-0.75, -0.47, 0.45]}>
        <boxGeometry args={[1.1, 0.04, 0.8]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.45} />
      </mesh>

      {/* Main Battery Swapping Cabinet */}
      <mesh position={[0.45, 0.28, -0.1]}>
        <boxGeometry args={[1.35, 1.55, 0.72]} />
        <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.28} />
      </mesh>

      {/* Smart Station Telemetry Screen */}
      <mesh position={[0.85, 0.55, 0.28]}>
        <boxGeometry args={[0.38, 0.48, 0.04]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1.1} />
      </mesh>

      {/* Modular Battery Swap Compartments (3 static + 1 animated swap pack) */}
      {[
        [0.15, 0.65],
        [0.15, 0.2],
        [0.15, -0.25],
      ].map(([x, y], idx) => (
        <mesh key={idx} position={[x, y, 0.25]}>
          <boxGeometry args={[0.48, 0.26, 0.3]} />
          <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.3} />
        </mesh>
      ))}
      <mesh ref={activePackRef} position={[0.15, 0.2, 0.42]}>
        <boxGeometry args={[0.42, 0.22, 0.28]} />
        <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={0.9} />
      </mesh>

      {/* Canopy Support Pillars */}
      <mesh position={[-1.1, 0.45, -0.55]}>
        <cylinderGeometry args={[0.06, 0.06, 2.0, 12]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[1.1, 0.45, -0.55]}>
        <cylinderGeometry args={[0.06, 0.06, 2.0, 12]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Tilted Solar PV Canopy */}
      <group position={[0, 1.48, -0.15]} rotation={[0.28, 0, 0]}>
        <mesh>
          <boxGeometry args={[2.9, 0.08, 1.65]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[2.7, 0.02, 1.48]} />
          <meshStandardMaterial color="#1d4ed8" metalness={0.9} roughness={0.14} />
        </mesh>
      </group>
    </group>
  );
}

function EngineerReadyWorkstation3D() {
  const groupRef = useRef<THREE.Group | null>(null);
  const coreRef = useRef<THREE.Mesh | null>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.25;
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.8;
      coreRef.current.position.y = 0.38 + Math.sin(t * 1.8) * 0.08;
    }
  });

  const panels: { pos: [number, number, number]; rotY: number; color: string }[] = [
    { pos: [-1.15, 0.35, 0.2], rotY: 0.45, color: "#38bdf8" },
    { pos: [0, 0.55, -0.65], rotY: 0, color: "#60a5fa" },
    { pos: [1.15, 0.35, 0.2], rotY: -0.45, color: "#38bdf8" },
  ];

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {/* Workstation Base */}
      <mesh position={[0, -0.48, 0]}>
        <cylinderGeometry args={[1.45, 1.6, 0.14, 36]} />
        <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Orbit Ring */}
      <mesh position={[0, -0.38, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.38, 0.02, 12, 48]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={1} />
      </mesh>

      {/* Central AI Node */}
      <mesh ref={coreRef} position={[0, 0.38, 0]}>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial color="#38bdf8" wireframe emissive="#0ea5e9" emissiveIntensity={0.8} />
      </mesh>

      {/* Holographic UI Dashboard Panels */}
      {panels.map((p, idx) => (
        <group key={idx} position={p.pos} rotation={[0, p.rotY, 0]}>
          <mesh>
            <boxGeometry args={[0.92, 0.68, 0.04]} />
            <meshStandardMaterial
              color="#0f172a"
              metalness={0.6}
              roughness={0.2}
              transparent
              opacity={0.85}
            />
          </mesh>
          <mesh position={[0, 0.16, 0.03]}>
            <boxGeometry args={[0.72, 0.1, 0.01]} />
            <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={0.8} />
          </mesh>
          <mesh position={[-0.1, -0.05, 0.03]}>
            <boxGeometry args={[0.52, 0.06, 0.01]} />
            <meshStandardMaterial color="#94a3b8" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function CopyCraftStudio3D() {
  const groupRef = useRef<THREE.Group | null>(null);
  const prismRef = useRef<THREE.Mesh | null>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.28;
    if (prismRef.current) {
      prismRef.current.rotation.x += delta * 0.5;
      prismRef.current.rotation.y += delta * 0.7;
      prismRef.current.position.y = 0.45 + Math.sin(t * 2) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      <mesh position={[0, -0.5, 0]}>
        <boxGeometry args={[2.2, 0.14, 1.5]} />
        <meshStandardMaterial color="#18202c" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh ref={prismRef} position={[0, 0.45, 0]}>
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.14} />
      </mesh>
      {/* Floating Content Cards */}
      {[-0.95, 0, 0.95].map((x, idx) => (
        <mesh
          key={idx}
          position={[x, 0.12 + (idx === 1 ? 0.48 : 0), idx === 1 ? -0.7 : 0.35]}
          rotation={[0, idx === 0 ? 0.35 : idx === 2 ? -0.35 : 0, 0]}
        >
          <boxGeometry args={[0.68, 0.88, 0.04]} />
          <meshStandardMaterial color="#3a6b9e" metalness={0.55} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function NashikClimateCare3D() {
  const groupRef = useRef<THREE.Group | null>(null);
  const fanRef = useRef<THREE.Group | null>(null);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.24;
    if (fanRef.current) fanRef.current.rotation.z -= delta * 3.0;
  });

  const seoBars = [0.35, 0.55, 0.82, 0.68, 0.98];

  return (
    <group ref={groupRef} position={[0, -0.25, 0]}>
      {/* Ground Slab */}
      <mesh position={[0, -0.52, 0]}>
        <boxGeometry args={[2.8, 0.12, 1.7]} />
        <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.3} />
      </mesh>

      {/* Miniature HVAC Condenser Unit */}
      <group position={[-0.65, 0.15, 0]}>
        <mesh>
          <boxGeometry args={[1.15, 1.15, 0.65]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[-0.1, 0, 0.34]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.38, 0.03, 12, 32]} />
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
        </mesh>
        <group ref={fanRef} position={[-0.1, 0, 0.35]}>
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
              <boxGeometry args={[0.64, 0.12, 0.025]} />
              <meshStandardMaterial color="#38bdf8" metalness={0.6} roughness={0.2} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Digital SEO Analytics Dashboard Slab */}
      <group position={[0.78, 0.2, 0]} rotation={[0, -0.25, 0]}>
        <mesh>
          <boxGeometry args={[1.1, 0.95, 0.06]} />
          <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.3} />
        </mesh>
        {seoBars.map((h, idx) => (
          <mesh
            key={idx}
            position={[-0.36 + idx * 0.18, -0.35 + h * 0.35, 0.06]}
          >
            <boxGeometry args={[0.1, h * 0.7, 0.04]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={0.65}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function ProjectScene3D({
  projectId,
}: {
  projectId: FeaturedProject["id"];
}) {
  switch (projectId) {
    case "solar-ev-station":
      return <SolarEVSwappingStation3D />;
    case "engineerready-ai":
      return <EngineerReadyWorkstation3D />;
    case "copycraft-ai":
      return <CopyCraftStudio3D />;
    case "nashik-climatecare":
    default:
      return <NashikClimateCare3D />;
  }
}
