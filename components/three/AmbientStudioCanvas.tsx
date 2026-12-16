"use client";

import React, { useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "../ThemeProvider";

function SculptedStudioSurface({ isDark }: { isDark: boolean }) {
  const rigRef = useRef<THREE.Group | null>(null);
  const archPrimaryRef = useRef<THREE.Mesh | null>(null);
  const archSecondaryRef = useRef<THREE.Mesh | null>(null);
  const ribbonRef = useRef<THREE.Mesh | null>(null);

  const curveGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.2, -1.1, -1.2),
      new THREE.Vector3(-1.5, 0.9, -0.4),
      new THREE.Vector3(1.6, 0.25, 0.6),
      new THREE.Vector3(4.3, 1.4, -0.9),
    ]);
    return new THREE.TubeGeometry(curve, 96, 0.045, 16, false);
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

    if (rigRef.current) {
      const targetRotY = progress * 0.75 + state.pointer.x * 0.08 - 0.2;
      const targetRotX = progress * 0.28 + state.pointer.y * 0.05;
      const targetY = 0.2 - progress * 0.65;

      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetRotY,
        0.04
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetRotX,
        0.04
      );
      rigRef.current.position.y = THREE.MathUtils.lerp(
        rigRef.current.position.y,
        targetY,
        0.04
      );
    }

    if (archPrimaryRef.current) {
      archPrimaryRef.current.rotation.z += delta * 0.025;
    }
    if (archSecondaryRef.current) {
      archSecondaryRef.current.rotation.z -= delta * 0.018;
    }
    if (ribbonRef.current) {
      ribbonRef.current.rotation.z = Math.sin(progress * Math.PI) * 0.16;
    }
  });

  const surfaceColor = isDark ? "#232b38" : "#dce1e8";
  const accentTrimColor = isDark ? "#3b5675" : "#93a7be";
  const fineLineColor = isDark ? "#334155" : "#cbd5e1";

  return (
    <group ref={rigRef} position={[1.4, 0.1, -2.2]}>
      <mesh ref={archPrimaryRef} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[3.4, 0.032, 24, 120]} />
        <meshStandardMaterial
          color={surfaceColor}
          metalness={0.85}
          roughness={0.28}
          transparent
          opacity={isDark ? 0.55 : 0.65}
        />
      </mesh>

      <mesh
        ref={archSecondaryRef}
        position={[-0.9, -0.35, -0.8]}
        rotation={[Math.PI / 3.1, -0.35, 0.2]}
      >
        <torusGeometry args={[2.55, 0.018, 16, 100]} />
        <meshStandardMaterial
          color={accentTrimColor}
          metalness={0.75}
          roughness={0.35}
          transparent
          opacity={isDark ? 0.42 : 0.48}
        />
      </mesh>

      <mesh ref={ribbonRef} geometry={curveGeometry}>
        <meshStandardMaterial
          color={accentTrimColor}
          metalness={0.82}
          roughness={0.26}
          transparent
          opacity={isDark ? 0.45 : 0.52}
        />
      </mesh>

      <mesh position={[-2.4, 0.8, -1.8]}>
        <icosahedronGeometry args={[1.65, 2]} />
        <meshStandardMaterial
          color={fineLineColor}
          wireframe
          transparent
          opacity={isDark ? 0.08 : 0.12}
        />
      </mesh>
    </group>
  );
}

function subscribeViewport(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}

function getAmbientSnapshot() {
  if (typeof window === "undefined") return false;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return !reducedMotion && window.innerWidth >= 768;
}

export default function AmbientStudioCanvas() {
  const { theme } = useTheme();
  const enabled = useSyncExternalStore(
    subscribeViewport,
    getAmbientSnapshot,
    () => false
  );

  if (!enabled) {
    return null;
  }

  const isDark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none opacity-85"
    >
      <Canvas
        dpr={[1, 1.35]}
        camera={{ position: [0, 0, 6.2], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={isDark ? 0.5 : 0.85} />
        <directionalLight
          position={[6, 8, 5]}
          intensity={isDark ? 1.2 : 1.3}
          color={isDark ? "#cbd5e1" : "#ffffff"}
        />
        <directionalLight
          position={[-5, -4, -3]}
          intensity={0.55}
          color={isDark ? "#3a6b9e" : "#94a3b8"}
        />
        <SculptedStudioSurface isDark={isDark} />
      </Canvas>
    </div>
  );
}
