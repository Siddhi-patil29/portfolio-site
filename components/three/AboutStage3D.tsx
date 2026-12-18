"use client";

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { useTheme, type ThemeMode } from "../ThemeProvider";
import {
  buildPrecisionSpurGearGeometry,
  getWebGLSupported,
  WebGLErrorBoundary,
} from "./gearGeometry";
import Portrait3DFigure from "./Portrait3DFigure";

function subscribeNothing() {
  return () => {};
}

function AboutMechanicalScene({
  mode,
  motionEnabled,
  sectionVisible,
}: {
  mode: ThemeMode;
  motionEnabled: boolean;
  sectionVisible: boolean;
}) {
  const gearTrainRef = useRef<THREE.Group | null>(null);
  const bullGearRef = useRef<THREE.Group | null>(null);
  const pinionOneRef = useRef<THREE.Group | null>(null);
  const pinionTwoRef = useRef<THREE.Group | null>(null);
  const spinRef = useRef(0);
  const entranceRef = useRef(0);

  const boltAngles = useMemo(
    () => Array.from({ length: 6 }, (_, i) => (i * Math.PI * 2) / 6),
    []
  );

  // Module m = 0.16 across all 3 interlocking gears in About stage
  const bullGeo = useMemo(
    () =>
      buildPrecisionSpurGearGeometry({
        teeth: 20,
        pitchRadius: 1.6,
        thickness: 0.24,
        boreRadius: 0.28,
        spokeCount: 6,
        spokeInnerRadius: 0.58,
        spokeOuterRadius: 1.16,
      }),
    []
  );

  const pinionOneGeo = useMemo(
    () =>
      buildPrecisionSpurGearGeometry({
        teeth: 12,
        pitchRadius: 0.96,
        thickness: 0.2,
        boreRadius: 0.18,
        spokeCount: 4,
        spokeInnerRadius: 0.36,
        spokeOuterRadius: 0.66,
      }),
    []
  );

  const pinionTwoGeo = useMemo(
    () =>
      buildPrecisionSpurGearGeometry({
        teeth: 10,
        pitchRadius: 0.8,
        thickness: 0.2,
        boreRadius: 0.15,
        spokeCount: 0,
        spokeInnerRadius: 0,
        spokeOuterRadius: 0,
      }),
    []
  );

  useEffect(() => {
    return () => {
      bullGeo.dispose();
      pinionOneGeo.dispose();
      pinionTwoGeo.dispose();
    };
  }, [bullGeo, pinionOneGeo, pinionTwoGeo]);

  const isDark = mode === "dark";
  const steelPrimary = isDark
    ? "#8fa3bc"
    : mode === "warm"
      ? "#c5bdb1"
      : "#c7d2df";
  const steelSecondary = isDark
    ? "#6d8099"
    : mode === "warm"
      ? "#b0a79a"
      : "#aebbc9";
  const hubSteel = isDark ? "#3b4c63" : mode === "warm" ? "#8b8377" : "#7e8ea2";
  const shadowColor = isDark ? "#020617" : "#0f2744";

  useFrame((state, delta) => {
    const targetEntrance = sectionVisible ? 1 : 0.25;
    entranceRef.current = THREE.MathUtils.lerp(
      entranceRef.current,
      targetEntrance,
      0.06
    );

    const scrollRatio =
      typeof window !== "undefined"
        ? Math.min(
            1,
            Math.max(
              0,
              window.scrollY /
                Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
            )
          )
        : 0;

    if (bullGearRef.current && pinionOneRef.current && pinionTwoRef.current) {
      if (motionEnabled) {
        spinRef.current -= delta * 0.22;
      }
      const angle = spinRef.current - scrollRatio * 1.4;
      bullGearRef.current.rotation.z = angle;
      pinionOneRef.current.rotation.z = -angle * (20 / 12) + Math.PI / 12;
      pinionTwoRef.current.rotation.z = -angle * (20 / 10) + Math.PI / 10;
    }

    if (gearTrainRef.current) {
      const mx = motionEnabled ? state.pointer.y * 0.08 : 0;
      const my = motionEnabled ? state.pointer.x * 0.1 : 0;
      gearTrainRef.current.rotation.x = THREE.MathUtils.lerp(
        gearTrainRef.current.rotation.x,
        0.18 + mx,
        0.06
      );
      gearTrainRef.current.rotation.y = THREE.MathUtils.lerp(
        gearTrainRef.current.rotation.y,
        -0.28 + my,
        0.06
      );
      gearTrainRef.current.scale.setScalar(
        0.84 + entranceRef.current * 0.16
      );
    }

    if (motionEnabled) {
      const nextCamX = THREE.MathUtils.lerp(
        state.camera.position.x,
        state.pointer.x * 0.26,
        0.06
      );
      const nextCamY = THREE.MathUtils.lerp(
        state.camera.position.y,
        0.1 + state.pointer.y * 0.18,
        0.06
      );
      state.camera.position.set(nextCamX, nextCamY, 6.1);
      state.camera.lookAt(0, -0.05, 0);
    }
  });

  // Exact pitch center distances: 1.60 + 0.96 = 2.56, and 1.60 + 0.80 = 2.40
  const p1X = Math.cos(-Math.PI * 0.72) * 2.56;
  const p1Y = Math.sin(-Math.PI * 0.72) * 2.56;
  const p2X = Math.cos(Math.PI * 0.78) * 2.4;
  const p2Y = Math.sin(Math.PI * 0.78) * 2.4;

  return (
    <>
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={isDark ? 2.4 : 3.1}
            position={[2, 5, 5]}
            scale={[10, 3.5, 1]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={isDark ? 1.8 : 2.1}
            position={[-6, 1, 4]}
            rotation={[0, Math.PI / 3, 0]}
            scale={[8, 3, 1]}
            color={isDark ? "#7dd3fc" : "#bfdbfe"}
          />
          <Lightformer
            form="rect"
            intensity={1.3}
            position={[5, -3, 3]}
            rotation={[0, -Math.PI / 2.2, 0]}
            scale={[7, 3, 1]}
            color="#e2e8f0"
          />
        </group>
      </Environment>

      <ambientLight intensity={isDark ? 0.65 : 1.05} />
      <directionalLight
        position={[4.5, 5.5, 6]}
        intensity={isDark ? 2.0 : 1.75}
        color="#ffffff"
        castShadow
      />
      <pointLight
        position={[-4, 1.8, 3.5]}
        intensity={isDark ? 1.6 : 0.9}
        color="#38bdf8"
      />

      {/* Background Integrated 3D Interlocking Gears */}
      <group ref={gearTrainRef} position={[0.45, 0.25, -1.65]}>
        <group ref={bullGearRef}>
          <mesh geometry={bullGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color={steelPrimary}
              metalness={isDark ? 0.88 : 0.78}
              roughness={isDark ? 0.22 : 0.28}
              envMapIntensity={1.25}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.5, 0.5, 0.34, 42]} />
            <meshStandardMaterial
              color={hubSteel}
              metalness={0.86}
              roughness={0.28}
            />
          </mesh>
          {boltAngles.map((a) => (
            <mesh
              key={a}
              position={[Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0.17]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.04, 0.04, 0.05, 6]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.92}
                roughness={0.18}
              />
            </mesh>
          ))}
        </group>

        <group ref={pinionOneRef} position={[p1X, p1Y, -0.02]}>
          <mesh geometry={pinionOneGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color={steelSecondary}
              metalness={isDark ? 0.85 : 0.76}
              roughness={0.28}
              envMapIntensity={1.15}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 0.28, 32]} />
            <meshStandardMaterial
              color={hubSteel}
              metalness={0.85}
              roughness={0.3}
            />
          </mesh>
        </group>

        <group ref={pinionTwoRef} position={[p2X, p2Y, -0.03]}>
          <mesh geometry={pinionTwoGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color={steelSecondary}
              metalness={isDark ? 0.85 : 0.76}
              roughness={0.28}
              envMapIntensity={1.15}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.25, 0.25, 0.28, 28]} />
            <meshStandardMaterial
              color={hubSteel}
              metalness={0.86}
              roughness={0.3}
            />
          </mesh>
        </group>
      </group>

      {/* Foreground Layered 3D Relief Cutout of Real Siddhi Portrait */}
      <Portrait3DFigure
        src="/profile-kbtcoe.jpg"
        height={3.65}
        position={[-0.1, -0.18, 0.45]}
        motionEnabled={motionEnabled}
        parallaxStrength={1.25}
        shadowColor={shadowColor}
        shadowOpacity={isDark ? 0.38 : 0.2}
      />
    </>
  );
}

function StaticPortraitFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative w-64 h-80">
        <Image
          src="/profile-kbtcoe.jpg"
          alt="Siddhi Dattatray Patil"
          fill
          sizes="256px"
          className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(15,39,68,0.22)]"
        />
      </div>
    </div>
  );
}

export default function AboutStage3D({
  sectionVisible,
}: {
  sectionVisible: boolean;
}) {
  const { theme, mounted, motionEnabled } = useTheme();
  const clientMounted = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false
  );
  const [webglSupported] = useState(() => getWebGLSupported());

  if (!mounted || !clientMounted || !webglSupported) {
    return <StaticPortraitFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticPortraitFallback />}>
      <div
        className="relative w-full h-[380px] sm:h-[430px]"
        style={{
          maskImage:
            "radial-gradient(ellipse 92% 94% at 50% 48%, black 62%, transparent 99%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 92% 94% at 50% 48%, black 62%, transparent 99%)",
        }}
      >
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.1, 6.1], fov: 39 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <AboutMechanicalScene
            mode={theme}
            motionEnabled={motionEnabled}
            sectionVisible={sectionVisible}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
