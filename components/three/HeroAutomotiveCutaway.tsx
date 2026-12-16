"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "../ThemeProvider";

function AutomotiveBrakeRotorAssembly({ isDark }: { isDark: boolean }) {
  const assemblyRef = useRef<THREE.Group | null>(null);
  const rotorGroupRef = useRef<THREE.Group | null>(null);

  const coolingVanes = useMemo(() => Array.from({ length: 18 }, (_, i) => i), []);
  const lugBolts = useMemo(() => Array.from({ length: 5 }, (_, i) => i), []);
  const drillHoles = useMemo(() => {
    const pts: [number, number][] = [];
    for (let ring = 0; ring < 3; ring++) {
      const r = 1.12 + ring * 0.24;
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2 + ring * 0.2;
        pts.push([Math.cos(angle) * r, Math.sin(angle) * r]);
      }
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    if (rotorGroupRef.current) {
      // Very restrained slow inspection rotation
      rotorGroupRef.current.rotation.z -= delta * 0.14;
    }
    if (assemblyRef.current) {
      const targetX = -0.18 + state.pointer.y * 0.12;
      const targetY = 0.35 + state.pointer.x * 0.16;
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

  const rotorMetal = isDark ? "#b8c2d0" : "#c9d0da";
  const hubMetal = isDark ? "#232a36" : "#2b3442";
  const caliperColor = isDark ? "#2a5584" : "#1e4d7b";

  return (
    <group ref={assemblyRef} rotation={[-0.18, 0.35, 0]}>
      {/* Rotating Ventilated Brake Rotor & Hub */}
      <group ref={rotorGroupRef}>
        {/* Outer friction disc */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.76, 1.76, 0.16, 64]} />
          <meshStandardMaterial
            color={rotorMetal}
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>

        {/* Cross-drilled ventilation pattern */}
        {drillHoles.map(([x, y], idx) => (
          <mesh key={idx} position={[x, y, 0.082]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.028, 0.028, 0.012, 10]} />
            <meshStandardMaterial color="#1e293b" metalness={0.4} roughness={0.6} />
          </mesh>
        ))}

        {/* Machined cooling vane ring */}
        {coolingVanes.map((idx) => {
          const angle = (idx / coolingVanes.length) * Math.PI * 2;
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 1.45, Math.sin(angle) * 1.45, 0]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[0.52, 0.035, 0.18]} />
              <meshStandardMaterial
                color={isDark ? "#475569" : "#64748b"}
                metalness={0.85}
                roughness={0.3}
              />
            </mesh>
          );
        })}

        {/* Anodized center hub bell */}
        <mesh position={[0, 0, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.88, 0.96, 0.28, 48]} />
          <meshStandardMaterial
            color={hubMetal}
            metalness={0.82}
            roughness={0.28}
          />
        </mesh>

        {/* Center bore & machined collar */}
        <mesh position={[0, 0, 0.29]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.32, 0.34, 0.08, 32]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.95}
            roughness={0.14}
          />
        </mesh>

        {/* 5 precision wheel lug studs */}
        {lugBolts.map((idx) => {
          const angle = (idx / lugBolts.length) * Math.PI * 2;
          return (
            <mesh
              key={idx}
              position={[Math.cos(angle) * 0.6, Math.sin(angle) * 0.6, 0.29]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.075, 0.075, 0.14, 16]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.95}
                roughness={0.15}
              />
            </mesh>
          );
        })}
      </group>

      {/* Fixed 6-Piston Steel-Blue Monoblock Brake Caliper */}
      <group position={[1.38, 0.52, 0.04]} rotation={[0, 0, -0.35]}>
        <mesh>
          <boxGeometry args={[0.78, 1.48, 0.56]} />
          <meshStandardMaterial
            color={caliperColor}
            metalness={0.72}
            roughness={0.22}
          />
        </mesh>
        {/* Machined piston reliefs */}
        {[-0.42, 0, 0.42].map((yPos, idx) => (
          <mesh
            key={idx}
            position={[0.05, yPos, 0.29]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.14, 0.14, 0.04, 24]} />
            <meshStandardMaterial
              color="#d1d5db"
              metalness={0.92}
              roughness={0.18}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function HeroAutomotiveCutaway() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="w-full h-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.1, 4.9], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={isDark ? 0.55 : 0.9} />
        <directionalLight
          position={[5, 6, 6]}
          intensity={isDark ? 2.1 : 1.9}
          color="#ffffff"
        />
        <directionalLight
          position={[-5, -3, 4]}
          intensity={isDark ? 1.0 : 0.85}
          color={isDark ? "#93c5fd" : "#cbd5e1"}
        />
        <pointLight
          position={[0, 3, -3]}
          intensity={0.9}
          color={isDark ? "#60a5fa" : "#f8fafc"}
        />
        <AutomotiveBrakeRotorAssembly isDark={isDark} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
        />
      </Canvas>
    </div>
  );
}
