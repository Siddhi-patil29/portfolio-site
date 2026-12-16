"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { SkillSpecimen } from "@/data/portfolio";
import { SpurGear } from "./EngineeringGeometries";

function AutoCADWireframe() {
  const ref = useRef<THREE.Group | null>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.45;
      ref.current.rotation.x = 0.35;
    }
  });
  return (
    <group ref={ref}>
      <SpurGear teeth={14} outerRadius={1.35} innerRadius={0.45} depth={0.35} color="#38bdf8" wireframe />
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.45, 0.45, 1.3, 16, 2, true]} />
        <meshStandardMaterial color="#cbd5e1" wireframe />
      </mesh>
      <gridHelper args={[3.4, 10, "#3a6b9e", "#1e293b"]} position={[0, -1.0, 0]} />
    </group>
  );
}

function CADCAMComponent() {
  const ref = useRef<THREE.Group | null>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.55;
    }
  });
  return (
    <group ref={ref} rotation={[0.3, 0, 0]}>
      <mesh position={[0, -0.45, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.25, 36]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.92} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.78, 0.92, 0.65, 36]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.94} roughness={0.14} />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.55, 32]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.12} />
      </mesh>
      <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.42, 0.015, 8, 48]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

function CProgrammingCircuit() {
  const ref = useRef<THREE.Group | null>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.4;
      ref.current.rotation.x = 0.45;
    }
  });
  const pins = [-0.7, -0.35, 0, 0.35, 0.7];
  return (
    <group ref={ref}>
      {/* PCB Base */}
      <mesh>
        <boxGeometry args={[2.1, 0.12, 1.5]} />
        <meshStandardMaterial color="#111827" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Microcontroller IC */}
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[0.85, 0.14, 0.85]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
      </mesh>
      {/* Pins & glowing circuit traces */}
      {pins.map((p, idx) => (
        <React.Fragment key={idx}>
          <mesh position={[p, 0.09, 0.58]}>
            <boxGeometry args={[0.08, 0.04, 0.35]} />
            <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={0.8} />
          </mesh>
          <mesh position={[p, 0.09, -0.58]}>
            <boxGeometry args={[0.08, 0.04, 0.35]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
          </mesh>
        </React.Fragment>
      ))}
    </group>
  );
}

function PythonCodingHelix() {
  const ref = useRef<THREE.Group | null>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.6;
      ref.current.rotation.z += delta * 0.25;
    }
  });
  return (
    <group ref={ref}>
      <mesh rotation={[0.6, 0.2, 0]}>
        <torusKnotGeometry args={[0.78, 0.18, 96, 16, 2, 3]} />
        <meshStandardMaterial color="#3a6b9e" metalness={0.82} roughness={0.2} />
      </mesh>
      <mesh>
        <octahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={1} wireframe />
      </mesh>
    </group>
  );
}

function GenerativeAINetwork() {
  const ref = useRef<THREE.Group | null>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.35;
    }
  });
  const nodes: [number, number, number][] = [
    [-1.0, 0.55, 0],
    [-1.0, -0.55, 0],
    [0, 0.8, 0.45],
    [0, 0, -0.5],
    [0, -0.8, 0.45],
    [1.0, 0.5, 0],
    [1.0, -0.5, 0],
  ];
  return (
    <group ref={ref}>
      {nodes.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <sphereGeometry args={[0.17, 20, 20]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={1.1}
            metalness={0.4}
            roughness={0.2}
          />
        </mesh>
      ))}
      <mesh>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshStandardMaterial color="#64748b" wireframe transparent opacity={0.38} />
      </mesh>
    </group>
  );
}

function HVACRefrigerationLoop() {
  const ref = useRef<THREE.Group | null>(null);
  const fanRef = useRef<THREE.Group | null>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.28;
    if (fanRef.current) fanRef.current.rotation.z -= delta * 2.6;
  });
  return (
    <group ref={ref}>
      {/* Compressor */}
      <mesh position={[-0.95, -0.3, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.9, 24]} />
        <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Condenser Fan Frame */}
      <mesh position={[0.75, 0.15, 0]}>
        <boxGeometry args={[0.95, 1.15, 0.45]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.3} wireframe />
      </mesh>
      <group ref={fanRef} position={[0.75, 0.15, 0.25]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
            <boxGeometry args={[0.68, 0.12, 0.03]} />
            <meshStandardMaterial color="#38bdf8" metalness={0.7} roughness={0.25} />
          </mesh>
        ))}
      </group>
      {/* Refrigerant Loop Tube */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.98, 0.045, 12, 40]} />
        <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

function MechanicalExploded() {
  const ref = useRef<THREE.Group | null>(null);
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.4;
      ref.current.rotation.x = 0.25 + Math.sin(state.clock.elapsedTime) * 0.08;
    }
  });
  return (
    <group ref={ref}>
      <SpurGear teeth={16} outerRadius={1.0} innerRadius={0.32} depth={0.22} position={[0, 0, -0.55]} color="#94a3b8" />
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 2.0, 24]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.15} />
      </mesh>
      <SpurGear teeth={12} outerRadius={0.75} innerRadius={0.26} depth={0.2} position={[0, 0, 0.55]} color="#38bdf8" />
    </group>
  );
}

export default function SkillWorkshop3D({
  activeSkillId,
}: {
  activeSkillId: SkillSpecimen["id"];
}) {
  switch (activeSkillId) {
    case "autocad":
      return <AutoCADWireframe />;
    case "cadcam":
      return <CADCAMComponent />;
    case "c-prog":
      return <CProgrammingCircuit />;
    case "python":
      return <PythonCodingHelix />;
    case "genai":
      return <GenerativeAINetwork />;
    case "hvacr":
      return <HVACRefrigerationLoop />;
    case "mechanical":
    default:
      return <MechanicalExploded />;
  }
}
