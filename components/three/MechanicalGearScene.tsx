"use client";

import React, { Component, useMemo, useRef, useSyncExternalStore } from "react";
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
  const tipRadius = pitchRadius + moduleVal * 0.88;
  const rootRadius = pitchRadius - moduleVal * 1.05;
  const step = (Math.PI * 2) / teeth;

  const shape = new THREE.Shape();

  for (let i = 0; i < teeth; i++) {
    const baseAngle = i * step;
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

  const borePath = new THREE.Path();
  borePath.absarc(0, 0, boreRadius, 0, Math.PI * 2, true);
  shape.holes.push(borePath);

  if (spokeCount > 0 && spokeOuterRadius > spokeInnerRadius + 0.15) {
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
    bevelThickness: 0.036,
    bevelSize: 0.026,
    bevelSegments: 4,
    curveSegments: 24,
  });

  extrude.center();
  extrude.computeVertexNormals();
  return extrude;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface GearTrainProps {
  mode: ThemeMode;
  motionEnabled: boolean;
  isMobile: boolean;
}

function InterlockingGearTrain({ mode, motionEnabled, isMobile }: GearTrainProps) {
  const assemblyRef = useRef<THREE.Group | null>(null);
  const centralGearRef = useRef<THREE.Group | null>(null);
  const pinionOneRef = useRef<THREE.Group | null>(null);
  const pinionTwoRef = useRef<THREE.Group | null>(null);
  const spinAngleRef = useRef(0);

  const boltAngles = useMemo(
    () => Array.from({ length: 6 }, (_, i) => (i * Math.PI * 2) / 6),
    []
  );

  // Uniform module m = 0.20 across all 3 interlocking gears so teeth mesh accurately:
  // Central Spur Gear: N1 = 20 -> R1 = 2.00
  // Pinion 1 (Lower-Left): N2 = 12 -> R2 = 1.20 (Center Distance = 3.20)
  // Pinion 2 (Upper-Left / Side): N3 = 10 -> R3 = 1.00 (Center Distance = 3.00)
  const centralGeo = useMemo(
    () =>
      buildPrecisionSpurGearGeometry({
        teeth: 20,
        pitchRadius: 2.0,
        thickness: 0.28,
        boreRadius: 0.34,
        spokeCount: 6,
        spokeInnerRadius: 0.72,
        spokeOuterRadius: 1.44,
      }),
    []
  );

  const pinionOneGeo = useMemo(
    () =>
      buildPrecisionSpurGearGeometry({
        teeth: 12,
        pitchRadius: 1.2,
        thickness: 0.24,
        boreRadius: 0.22,
        spokeCount: 4,
        spokeInnerRadius: 0.45,
        spokeOuterRadius: 0.82,
      }),
    []
  );

  const pinionTwoGeo = useMemo(
    () =>
      buildPrecisionSpurGearGeometry({
        teeth: 10,
        pitchRadius: 1.0,
        thickness: 0.24,
        boreRadius: 0.18,
        spokeCount: 0,
        spokeInnerRadius: 0,
        spokeOuterRadius: 0,
      }),
    []
  );

  const isDark = mode === "dark";
  const fogColor =
    mode === "dark" ? "#0c1017" : mode === "warm" ? "#f7f4ed" : "#ffffff";

  const steelColor = isDark
    ? "#8496ad"
    : mode === "warm"
      ? "#c3bbb0"
      : "#c6d0dc";
  const secondarySteel = isDark
    ? "#6d8099"
    : mode === "warm"
      ? "#b0a79b"
      : "#aebbc9";
  const hubColor = isDark
    ? "#3f5166"
    : mode === "warm"
      ? "#8e8679"
      : "#8593a6";
  const accentRim = isDark ? "#38bdf8" : "#0369a1";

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

    if (centralGearRef.current && pinionOneRef.current && pinionTwoRef.current) {
      if (motionEnabled) {
        spinAngleRef.current -= delta * 0.22;
      }
      const totalAngle = spinAngleRef.current - scrollProgress * 1.1;

      // Exact tooth-ratio counter-rotation across all 3 interlocking spur gears
      centralGearRef.current.rotation.z = totalAngle;
      pinionOneRef.current.rotation.z = -totalAngle * (20 / 12) + Math.PI / 12;
      pinionTwoRef.current.rotation.z = -totalAngle * (20 / 10) + Math.PI / 10;
    }

    if (assemblyRef.current) {
      const baseTiltX = (isMobile ? 0.26 : 0.34) + scrollProgress * 0.14;
      const baseTiltY = (isMobile ? -0.22 : -0.46) + scrollProgress * 0.26;
      const mouseX = motionEnabled && !isMobile ? state.pointer.y * 0.09 : 0;
      const mouseY = motionEnabled && !isMobile ? state.pointer.x * 0.11 : 0;

      const targetPosX = isMobile ? 0.65 : 2.55 - scrollProgress * 0.35;
      const targetPosY = isMobile ? -1.45 : 0.05 - scrollProgress * 0.45;

      assemblyRef.current.rotation.x = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.x,
        baseTiltX + mouseX,
        0.05
      );
      assemblyRef.current.rotation.y = THREE.MathUtils.lerp(
        assemblyRef.current.rotation.y,
        baseTiltY + mouseY,
        0.05
      );
      assemblyRef.current.position.x = THREE.MathUtils.lerp(
        assemblyRef.current.position.x,
        targetPosX,
        0.05
      );
      assemblyRef.current.position.y = THREE.MathUtils.lerp(
        assemblyRef.current.position.y,
        targetPosY,
        0.05
      );
    }
  });

  // Interlocking coordinates:
  // Pinion 1 (12T) meshed at lower-left (-128 deg), distance 3.20
  const p1Angle = -Math.PI * 0.71;
  const p1X = Math.cos(p1Angle) * 3.2;
  const p1Y = Math.sin(p1Angle) * 3.2;

  // Pinion 2 (10T) meshed at upper-left (+148 deg), distance 3.00
  const p2Angle = Math.PI * 0.82;
  const p2X = Math.cos(p2Angle) * 3.0;
  const p2Y = Math.sin(p2Angle) * 3.0;

  return (
    <>
      <fog attach="fog" args={[fogColor, 7.2, 18.0]} />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={isDark ? 2.2 : 3.2}
            position={[2, 4, 5]}
            scale={[9, 3.5, 1]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={isDark ? 1.6 : 2.2}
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

      <ambientLight intensity={isDark ? 0.35 : 0.85} />
      <directionalLight
        position={[6, 7, 6]}
        intensity={isDark ? 1.7 : 1.6}
        color="#ffffff"
      />
      <directionalLight
        position={[-5, -4, 3]}
        intensity={isDark ? 0.7 : 0.5}
        color={accentRim}
      />

      <group
        ref={assemblyRef}
        position={[isMobile ? 0.65 : 2.55, isMobile ? -1.45 : 0.05, -1.5]}
        scale={isMobile ? 0.56 : 0.84}
      >
        {/* 1. Large Central 20-Tooth Brushed Steel Spur Gear */}
        <group ref={centralGearRef}>
          <mesh geometry={centralGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color={steelColor}
              metalness={0.87}
              roughness={0.24}
              envMapIntensity={isDark ? 1.3 : 1.0}
            />
          </mesh>

          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.62, 0.62, 0.4, 48]} />
            <meshStandardMaterial
              color={hubColor}
              metalness={0.88}
              roughness={0.27}
            />
          </mesh>

          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.34, 0.34, 0.46, 32]} />
            <meshStandardMaterial
              color={isDark ? "#1e293b" : "#475569"}
              metalness={0.9}
              roughness={0.32}
            />
          </mesh>

          {boltAngles.map((a) => (
            <mesh
              key={a}
              position={[Math.cos(a) * 0.49, Math.sin(a) * 0.49, 0.2]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.045, 0.045, 0.05, 6]} />
              <meshStandardMaterial
                color={isDark ? "#cbd5e1" : "#334155"}
                metalness={0.92}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>

        {/* 2. First Interlocking 12-Tooth Steel Pinion Gear */}
        <group ref={pinionOneRef} position={[p1X, p1Y, -0.02]}>
          <mesh geometry={pinionOneGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color={secondarySteel}
              metalness={0.85}
              roughness={0.27}
              envMapIntensity={isDark ? 1.2 : 0.9}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 0.34, 36]} />
            <meshStandardMaterial
              color={hubColor}
              metalness={0.86}
              roughness={0.29}
            />
          </mesh>
        </group>

        {/* 3. Second Interlocking 10-Tooth Steel Drive Pinion */}
        <group ref={pinionTwoRef} position={[p2X, p2Y, -0.03]}>
          <mesh geometry={pinionTwoGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color={secondarySteel}
              metalness={0.85}
              roughness={0.28}
              envMapIntensity={isDark ? 1.15 : 0.88}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.32, 0.32, 0.34, 32]} />
            <meshStandardMaterial
              color={hubColor}
              metalness={0.88}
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

function getIsMobile(): boolean {
  if (typeof window === "undefined") return false;
  return window.innerWidth < 768;
}

function getWebGLSupported(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function StaticGearFallback({ isDark }: { isDark: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden flex items-center justify-end pr-[-3rem]"
    >
      <svg
        viewBox="0 0 240 240"
        className={`w-[360px] h-[360px] translate-x-16 ${
          isDark ? "text-slate-400/12" : "text-[#0f2744]/[0.07]"
        }`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <circle cx="135" cy="115" r="72" strokeDasharray="8 6" />
        <circle cx="135" cy="115" r="54" />
        <circle cx="135" cy="115" r="22" />
        <circle cx="52" cy="175" r="38" strokeDasharray="6 5" />
        <circle cx="52" cy="175" r="14" />
      </svg>
    </div>
  );
}

export default function MechanicalGearScene() {
  const { theme, mounted, motionEnabled } = useTheme();
  const isMobile = useSyncExternalStore(
    subscribeViewport,
    getIsMobile,
    () => false
  );
  const webglSupported = useSyncExternalStore(
    subscribeViewport,
    getWebGLSupported,
    () => false
  );

  const isDark = theme === "dark";

  if (!mounted || !webglSupported) {
    return <StaticGearFallback isDark={isDark} />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticGearFallback isDark={isDark} />}>
      <div
        aria-hidden="true"
        className={`fixed inset-0 -z-10 pointer-events-none transition-opacity duration-500 ${
          isDark ? "opacity-65" : "opacity-52"
        }`}
        style={{
          maskImage: isMobile
            ? "radial-gradient(ellipse 90% 60% at 62% 78%, black 25%, rgba(0,0,0,0.3) 65%, transparent 98%)"
            : "radial-gradient(ellipse 72% 84% at 75% 46%, black 34%, rgba(0,0,0,0.32) 72%, transparent 98%)",
          WebkitMaskImage: isMobile
            ? "radial-gradient(ellipse 90% 60% at 62% 78%, black 25%, rgba(0,0,0,0.3) 65%, transparent 98%)"
            : "radial-gradient(ellipse 72% 84% at 75% 46%, black 34%, rgba(0,0,0,0.32) 72%, transparent 98%)",
        }}
      >
        <Canvas
          dpr={[1, 1.4]}
          camera={{ position: [0, 0, 7.6], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <InterlockingGearTrain
            mode={theme}
            motionEnabled={motionEnabled}
            isMobile={isMobile}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
