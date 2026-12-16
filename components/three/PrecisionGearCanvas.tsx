"use client";

import React, { useMemo, useRef, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { useTheme, type ThemeMode } from "../ThemeProvider";

interface SpurGearSpec {
  teeth: number;
  pitchRadius: number;
  thickness: number;
  boreRadius: number;
  spokeCount: number;
  spokeInnerRadius: number;
  spokeOuterRadius: number;
}

function buildPrecisionSpurGearGeometry(spec: SpurGearSpec): THREE.ExtrudeGeometry {
  const {
    teeth,
    pitchRadius,
    thickness,
    boreRadius,
    spokeCount,
    spokeInnerRadius,
    spokeOuterRadius,
  } = spec;

  const moduleVal = (2 * pitchRadius) / teeth;
  const tipRadius = pitchRadius + moduleVal * 0.85;
  const rootRadius = pitchRadius - moduleVal * 1.05;
  const step = (Math.PI * 2) / teeth;

  const shape = new THREE.Shape();

  for (let i = 0; i < teeth; i++) {
    const baseAngle = i * step;
    // Calibrated involute-inspired trapezoidal flank + root fillet curve
    const a0 = baseAngle - step * 0.36;
    const a1 = baseAngle - step * 0.25;
    const a2 = baseAngle - step * 0.14;
    const a3 = baseAngle + step * 0.14;
    const a4 = baseAngle + step * 0.25;
    const a5 = baseAngle + step * 0.36;
    const nextA0 = (i + 1) * step - step * 0.36;

    const p0x = Math.cos(a0) * rootRadius;
    const p0y = Math.sin(a0) * rootRadius;
    if (i === 0) {
      shape.moveTo(p0x, p0y);
    } else {
      shape.lineTo(p0x, p0y);
    }

    shape.quadraticCurveTo(
      Math.cos(a1) * (rootRadius + moduleVal * 0.32),
      Math.sin(a1) * (rootRadius + moduleVal * 0.32),
      Math.cos(a1) * pitchRadius,
      Math.sin(a1) * pitchRadius
    );
    shape.lineTo(Math.cos(a2) * tipRadius, Math.sin(a2) * tipRadius);
    shape.lineTo(Math.cos(a3) * tipRadius, Math.sin(a3) * tipRadius);
    shape.lineTo(Math.cos(a4) * pitchRadius, Math.sin(a4) * pitchRadius);
    shape.quadraticCurveTo(
      Math.cos(a4) * (rootRadius + moduleVal * 0.32),
      Math.sin(a4) * (rootRadius + moduleVal * 0.32),
      Math.cos(a5) * rootRadius,
      Math.sin(a5) * rootRadius
    );
    shape.absarc(0, 0, rootRadius, a5, nextA0, false);
  }
  shape.closePath();

  // Central shaft bore with subtle keyway notch
  const borePath = new THREE.Path();
  borePath.absarc(0, 0, boreRadius, 0, Math.PI * 2, true);
  shape.holes.push(borePath);

  // Machined weight-relief web pockets between spokes
  if (spokeCount > 0 && spokeOuterRadius > spokeInnerRadius + 0.18) {
    const pocketSpan = (Math.PI * 2) / spokeCount;
    const halfGap = pocketSpan * 0.32;
    const segments = 10;

    for (let s = 0; s < spokeCount; s++) {
      const centerAngle = s * pocketSpan;
      const startA = centerAngle - halfGap;
      const endA = centerAngle + halfGap;
      const hole = new THREE.Path();

      hole.moveTo(
        Math.cos(startA) * spokeInnerRadius,
        Math.sin(startA) * spokeInnerRadius
      );
      for (let k = 1; k <= segments; k++) {
        const a = startA + ((endA - startA) * k) / segments;
        hole.lineTo(
          Math.cos(a) * spokeInnerRadius,
          Math.sin(a) * spokeInnerRadius
        );
      }
      for (let k = segments; k >= 0; k--) {
        const a = startA + ((endA - startA) * k) / segments;
        hole.lineTo(
          Math.cos(a) * spokeOuterRadius,
          Math.sin(a) * spokeOuterRadius
        );
      }
      hole.closePath();
      shape.holes.push(hole);
    }
  }

  const extrude = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.032,
    bevelSize: 0.024,
    bevelSegments: 4,
    curveSegments: 24,
  });

  extrude.center();
  extrude.computeVertexNormals();
  return extrude;
}

interface GearStageProps {
  mode: ThemeMode;
  motionEnabled: boolean;
}

function PrecisionGearAssembly({ mode, motionEnabled }: GearStageProps) {
  const assemblyRef = useRef<THREE.Group | null>(null);
  const mainGearRef = useRef<THREE.Group | null>(null);
  const pinionGearRef = useRef<THREE.Group | null>(null);
  const boltAngles = useMemo(
    () => Array.from({ length: 6 }, (_, i) => (i * Math.PI * 2) / 6),
    []
  );

  // Module m = 0.215 -> Main 20 teeth (R_p = 2.15), Pinion 12 teeth (R_p = 1.29)
  // Exact center distance = 2.15 + 1.29 = 3.44
  const mainGeo = useMemo(
    () =>
      buildPrecisionSpurGearGeometry({
        teeth: 20,
        pitchRadius: 2.15,
        thickness: 0.26,
        boreRadius: 0.36,
        spokeCount: 6,
        spokeInnerRadius: 0.78,
        spokeOuterRadius: 1.56,
      }),
    []
  );

  const pinionGeo = useMemo(
    () =>
      buildPrecisionSpurGearGeometry({
        teeth: 12,
        pitchRadius: 1.29,
        thickness: 0.24,
        boreRadius: 0.24,
        spokeCount: 4,
        spokeInnerRadius: 0.5,
        spokeOuterRadius: 0.88,
      }),
    []
  );

  const isDark = mode === "dark";
  const fogColor =
    mode === "dark" ? "#0c1017" : mode === "warm" ? "#f7f4ed" : "#ffffff";

  // Theme-adapted realistic brushed alloy steel materials
  const steelColor = isDark
    ? "#7b8ca3"
    : mode === "warm"
      ? "#c9c2b5"
      : "#cfd8e3";
  const hubColor = isDark
    ? "#425368"
    : mode === "warm"
      ? "#9e9688"
      : "#9aa6b8";
  const accentRimColor = isDark ? "#38bdf8" : "#0284c7";

  useFrame((state, delta) => {
    const docHeight =
      typeof document !== "undefined"
        ? Math.max(
            1,
            document.documentElement.scrollHeight - window.innerHeight
          )
        : 1;
    const scrollProgress =
      typeof window !== "undefined"
        ? Math.min(1, Math.max(0, window.scrollY / docHeight))
        : 0;

    if (mainGearRef.current && pinionGearRef.current) {
      if (motionEnabled) {
        mainGearRef.current.rotation.z -= delta * 0.14;
      }
      const totalMainAngle =
        mainGearRef.current.rotation.z - scrollProgress * 0.9;
      pinionGearRef.current.rotation.z =
        -totalMainAngle * (20 / 12) + Math.PI / 12;
    }

    if (assemblyRef.current) {
      const baseTiltX = 0.34 + scrollProgress * 0.16;
      const baseTiltY = -0.48 + scrollProgress * 0.28;
      const mouseX = motionEnabled ? state.pointer.y * 0.08 : 0;
      const mouseY = motionEnabled ? state.pointer.x * 0.1 : 0;

      const targetX = baseTiltX + mouseX;
      const targetY = baseTiltY + mouseY;
      const targetPosY = 0.08 - scrollProgress * 0.5;

      assemblyRef.current.rotation.x = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.x,
        targetX,
        0.045
      );
      assemblyRef.current.rotation.y = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.y,
        targetY,
        0.045
      );
      assemblyRef.current.position.y = THREE.MathUtils.lerp(
        assemblyRef.current.position.y,
        targetPosY,
        0.045
      );
    }
  });

  // Pinion placed neatly down-left from main gear at center distance 3.44
  const centerDist = 3.44;
  const pinionAngle = -Math.PI * 0.72;
  const pinionX = Math.cos(pinionAngle) * centerDist;
  const pinionY = Math.sin(pinionAngle) * centerDist;

  return (
    <>
      <fog attach="fog" args={[fogColor, 7.0, 17.5]} />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={isDark ? 2.1 : 3.2}
            position={[2, 4, 5]}
            scale={[9, 3.5, 1]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={isDark ? 1.5 : 2.1}
            position={[-5, 2, 4]}
            rotation={[0, Math.PI / 3, 0]}
            scale={[8, 3, 1]}
            color={isDark ? "#93c5fd" : "#f8fafc"}
          />
          <Lightformer
            form="rect"
            intensity={isDark ? 1.8 : 1.5}
            position={[6, -3, 3]}
            rotation={[0, -Math.PI / 2.2, 0]}
            scale={[7, 3, 1]}
            color={isDark ? "#38bdf8" : "#e0f2fe"}
          />
        </group>
      </Environment>

      <ambientLight intensity={isDark ? 0.32 : 0.85} />
      <directionalLight
        position={[6, 7, 6]}
        intensity={isDark ? 1.65 : 1.55}
        color="#ffffff"
      />
      <directionalLight
        position={[-5, -4, 3]}
        intensity={isDark ? 0.7 : 0.5}
        color={accentRimColor}
      />

      <group ref={assemblyRef} position={[2.65, 0.08, -1.7]} scale={0.86}>
        {/* Primary 20-tooth Machined Steel Spur Gear */}
        <group ref={mainGearRef}>
          <mesh geometry={mainGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color={steelColor}
              metalness={0.86}
              roughness={0.25}
              envMapIntensity={isDark ? 1.25 : 0.95}
            />
          </mesh>

          {/* Stepped Machined Shaft Hub */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.66, 0.66, 0.38, 48]} />
            <meshStandardMaterial
              color={hubColor}
              metalness={0.88}
              roughness={0.28}
              envMapIntensity={1.0}
            />
          </mesh>

          {/* Inner Precision Shaft Collar */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.36, 0.36, 0.44, 32]} />
            <meshStandardMaterial
              color={isDark ? "#1e293b" : "#475569"}
              metalness={0.9}
              roughness={0.34}
            />
          </mesh>

          {/* 6 Recessed Hex-Socket Flange Bolts */}
          {boltAngles.map((a) => (
            <mesh
              key={a}
              position={[Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0.19]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.048, 0.048, 0.05, 6]} />
              <meshStandardMaterial
                color={isDark ? "#cbd5e1" : "#334155"}
                metalness={0.92}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>

        {/* Secondary Meshing 12-tooth Pinion Gear */}
        <group ref={pinionGearRef} position={[pinionX, pinionY, -0.02]}>
          <mesh geometry={pinionGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color={steelColor}
              metalness={0.84}
              roughness={0.28}
              envMapIntensity={isDark ? 1.15 : 0.85}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.42, 0.42, 0.34, 36]} />
            <meshStandardMaterial
              color={hubColor}
              metalness={0.86}
              roughness={0.3}
            />
          </mesh>
        </group>
      </group>
    </>
  );
}

function subscribeViewport(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}

function getWebGLCapableViewport() {
  if (typeof window === "undefined") return false;
  return window.innerWidth >= 768;
}

export default function PrecisionGearCanvas() {
  const { theme, motionEnabled } = useTheme();
  const desktopCapable = useSyncExternalStore(
    subscribeViewport,
    getWebGLCapableViewport,
    () => false
  );

  const isDark = theme === "dark";

  // Lightweight static architectural gear watermark fallback for mobile / reduced-motion
  if (!desktopCapable) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none overflow-hidden flex items-center justify-end pr-[-4rem]"
      >
        <svg
          viewBox="0 0 200 200"
          className={`w-[360px] h-[360px] translate-x-24 -translate-y-16 ${
            isDark ? "text-slate-400/10" : "text-[#0f2744]/[0.06]"
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <circle cx="100" cy="100" r="74" strokeDasharray="8 6" />
          <circle cx="100" cy="100" r="56" />
          <circle cx="100" cy="100" r="24" />
          <circle cx="100" cy="100" r="10" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 -z-10 pointer-events-none transition-opacity duration-500 ${
        isDark ? "opacity-60" : "opacity-45"
      }`}
      style={{
        maskImage:
          "radial-gradient(ellipse 68% 82% at 78% 46%, black 30%, rgba(0,0,0,0.3) 68%, transparent 98%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 68% 82% at 78% 46%, black 30%, rgba(0,0,0,0.3) 68%, transparent 98%)",
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.4], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <PrecisionGearAssembly mode={theme} motionEnabled={motionEnabled} />
      </Canvas>
    </div>
  );
}
