"use client";

import React, { useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme, type ThemeMode } from "../ThemeProvider";

function AutomotiveStudioEnvironment({ mode }: { mode: ThemeMode }) {
  const stageRef = useRef<THREE.Group | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);

  const particlePositions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic clean laminar tunnel distribution
      const t = i / count;
      arr[i * 3] = (t - 0.5) * 14;
      arr[i * 3 + 1] = Math.sin(i * 1.7) * 2.1;
      arr[i * 3 + 2] = -2.2 - ((i * 7) % 10) * 0.35;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const docHeight =
      typeof document !== "undefined"
        ? Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight
          )
        : 1;
    const progress =
      typeof window !== "undefined"
        ? Math.min(1, Math.max(0, window.scrollY / docHeight))
        : 0;

    if (stageRef.current) {
      const targetRotY = (progress - 0.5) * 0.25 + state.pointer.x * 0.06;
      const targetRotX = 0.14 + progress * 0.08 + state.pointer.y * 0.03;
      const targetY = -1.65 - progress * 0.4;

      stageRef.current.rotation.y = THREE.MathUtils.lerp(
        stageRef.current.rotation.y,
        targetRotY,
        0.04
      );
      stageRef.current.rotation.x = THREE.MathUtils.lerp(
        stageRef.current.rotation.x,
        targetRotX,
        0.04
      );
      stageRef.current.position.y = THREE.MathUtils.lerp(
        stageRef.current.position.y,
        targetY,
        0.04
      );
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.015;
    }
  });

  const isDark = mode === "dark";
  const gridMain = isDark ? "#233044" : "#d8dee8";
  const gridSub = isDark ? "#17202e" : "#eef2f7";
  const particleColor = isDark ? "#5c85b5" : "#8ba3be";

  return (
    <group>
      {/* Subtle architectural wind-tunnel studio floor grid */}
      <group ref={stageRef} position={[0, -1.65, -3.5]}>
        <gridHelper args={[22, 24, gridMain, gridSub]} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
          <planeGeometry args={[24, 24]} />
          <meshStandardMaterial
            color={
              mode === "dark"
                ? "#0c1017"
                : mode === "warm"
                  ? "#f7f4ed"
                  : "#ffffff"
            }
            metalness={0.2}
            roughness={0.9}
            transparent
            opacity={0.75}
          />
        </mesh>
      </group>

      {/* Ultra-subtle laminar studio dust / aerodynamic reference points */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color={particleColor}
          size={0.032}
          transparent
          opacity={isDark ? 0.38 : 0.45}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

function subscribeViewport(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}

function getCanvasEnabled() {
  if (typeof window === "undefined") return false;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return !reducedMotion && window.innerWidth >= 768;
}

export default function ContinuousAutomotiveCanvas() {
  const { theme } = useTheme();
  const enabled = useSyncExternalStore(
    subscribeViewport,
    getCanvasEnabled,
    () => false
  );

  if (!enabled) {
    return null;
  }

  const isDark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none opacity-80"
    >
      <Canvas
        dpr={[1, 1.35]}
        camera={{ position: [0, 0.4, 6.0], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={isDark ? 0.55 : 0.9} />
        <directionalLight
          position={[5, 8, 4]}
          intensity={isDark ? 1.1 : 1.0}
          color="#ffffff"
        />
        <AutomotiveStudioEnvironment mode={theme} />
      </Canvas>
    </div>
  );
}
