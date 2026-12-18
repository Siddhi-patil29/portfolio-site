"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import {
  buildPrecisionSpurGearGeometry,
  buildPrecisionStatorRingGeometry,
  getWebGLSupported,
  WebGLErrorBoundary,
} from "../three/gearGeometry";

interface IntroSceneProps {
  elapsedRef: React.MutableRefObject<number>;
  isMobile: boolean;
}

const CHARCOAL_BG = new THREE.Color("#10151e");
const MIST_BG = new THREE.Color("#dde5ef");
const PURE_WHITE = new THREE.Color("#ffffff");

const PINION_ANGLES = [
  Math.PI * 0.18,
  Math.PI * 0.18 + (Math.PI * 2) / 3,
  Math.PI * 0.18 + (Math.PI * 4) / 3,
];

function AtmosphericMotes({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points | null>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic golden-angle cylindrical scatter
      const angle = i * 2.39996;
      const radius = 1.6 + ((i * 37) % 100) * 0.065;
      const y = (((i * 53) % 100) / 100 - 0.5) * 6.8;
      const z = (((i * 71) % 100) / 100 - 0.5) * 9.5;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = z;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.025;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#cbd5e1"
        size={0.036}
        sizeAttenuation
        transparent
        opacity={0.34}
        depthWrite={false}
      />
    </points>
  );
}

function IntroMechanicalWorld({ elapsedRef, isMobile }: IntroSceneProps) {
  const { camera, scene } = useThree();

  const worldRootRef = useRef<THREE.Group | null>(null);
  const centralGearRef = useRef<THREE.Group | null>(null);
  const axleGroupRef = useRef<THREE.Group | null>(null);
  const statorRingRef = useRef<THREE.Group | null>(null);
  const pinionRefs = useRef<(THREE.Group | null)[]>([null, null, null]);
  const floatGroupRef = useRef<THREE.Group | null>(null);
  const floorRef = useRef<THREE.Mesh | null>(null);

  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.PointLight | null>(null);
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);

  const spinRef = useRef(0);

  // GSAP-choreographed motion state (mutated smoothly without React re-renders)
  const animState = useMemo(
    () => ({
      camX: 4.8,
      camY: -1.65,
      camZ: 5.5,
      lookX: 0.2,
      lookY: -0.15,
      lookZ: -0.4,
      rootX: 0,
      rootY: 0,
      rootZ: -0.6,
      rootScale: 0.88,
      rootRotX: 0.24,
      rootRotY: -0.42,
      centralZ: -2.4,
      centralScale: 0.78,
      axleZ: 4.6,
      axleSpinBoost: 0,
      statorZ: -5.0,
      statorScale: 1.24,
      pinionProgress: 0, // 0 = dispersed outer guides, 1 = meshed at pitch radius
      lightRamp: 0,
      whiteDissolve: 0,
      floatOpacity: 0.85,
    }),
    []
  );

  const boltAngles = useMemo(
    () => Array.from({ length: 6 }, (_, i) => (i * Math.PI * 2) / 6),
    []
  );
  const dowelAngles = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i * Math.PI * 2) / 12),
    []
  );
  const floatingElements = useMemo(
    () => [
      { pos: [-4.2, 1.9, -2.4] as [number, number, number], scale: 0.42, speed: 0.45 },
      { pos: [4.1, -1.6, -1.9] as [number, number, number], scale: 0.36, speed: -0.38 },
      { pos: [-3.6, -2.0, 1.2] as [number, number, number], scale: 0.32, speed: 0.52 },
      { pos: [3.9, 2.2, 0.9] as [number, number, number], scale: 0.28, speed: -0.48 },
      { pos: [0.4, 2.9, -3.5] as [number, number, number], scale: 0.34, speed: 0.35 },
      { pos: [-2.1, 2.7, 1.9] as [number, number, number], scale: 0.24, speed: -0.4 },
    ],
    []
  );

  const centralGeo = useMemo(
    () =>
      buildPrecisionSpurGearGeometry({
        teeth: 24,
        pitchRadius: 2.05,
        thickness: 0.32,
        boreRadius: 0.42,
        spokeCount: 6,
        spokeInnerRadius: 0.82,
        spokeOuterRadius: 1.48,
      }),
    []
  );

  const pinionGeo = useMemo(
    () =>
      buildPrecisionSpurGearGeometry({
        teeth: 12,
        pitchRadius: 1.05,
        thickness: 0.26,
        boreRadius: 0.22,
        spokeCount: 4,
        spokeInnerRadius: 0.4,
        spokeOuterRadius: 0.72,
      }),
    []
  );

  const statorGeo = useMemo(
    () =>
      buildPrecisionStatorRingGeometry({
        outerRadius: 3.72,
        innerRadius: 3.08,
        thickness: 0.22,
        slotCount: 12,
      }),
    []
  );

  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const tl = gsap.timeline({ paused: true });

    // Stage 1 (0.0 -> 2.8s): Emerge from charcoal depth, camera sweep from low oblique profile
    tl.to(
      animState,
      {
        camX: 2.2,
        camY: 1.15,
        camZ: 6.2,
        lookX: 0.0,
        lookY: 0.05,
        lookZ: 0.0,
        rootRotX: 0.14,
        rootRotY: -0.18,
        rootScale: 0.96,
        centralZ: 0,
        centralScale: 1,
        lightRamp: 1,
        duration: 2.7,
        ease: "power3.inOut",
      },
      0
    );

    // Machined turbine drive shaft slides cleanly into bore (0.5 -> 3.3s)
    tl.to(
      animState,
      {
        axleZ: 0.06,
        axleSpinBoost: 1,
        duration: 2.7,
        ease: "power3.out",
      },
      0.55
    );

    // Precision stator bearing ring advances and locks around assembly (0.9 -> 3.7s)
    tl.to(
      animState,
      {
        statorZ: -0.22,
        statorScale: 1.0,
        duration: 2.8,
        ease: "expo.out",
      },
      0.95
    );

    // Stage 2 (1.8 -> 4.8s): 3 Planetary Pinions converge radially/axially into synchronized mesh
    tl.to(
      animState,
      {
        pinionProgress: 1,
        duration: 2.9,
        ease: "power3.inOut",
      },
      1.8
    );

    // Stage 3 (2.7 -> 5.6s): Orbit into commanding architectural front-three-quarter frame
    // Lift mechanical assembly slightly upward so coordinated identity typography sits crisply below
    tl.to(
      animState,
      {
        camX: -0.75,
        camY: 0.2,
        camZ: 7.1,
        lookX: 0.0,
        lookY: -0.15,
        lookZ: 0.0,
        rootX: 0.15,
        rootY: isMobile ? 0.65 : 0.42,
        rootRotX: 0.2,
        rootRotY: -0.24,
        duration: 2.9,
        ease: "power2.inOut",
      },
      2.7
    );

    // Stage 4 (5.6 -> 8.2s): Controlled steady orbit during full identity presence
    tl.to(
      animState,
      {
        camX: 0.15,
        camY: 0.08,
        camZ: 6.75,
        lookY: -0.22,
        rootRotY: -0.1,
        duration: 2.6,
        ease: "sine.inOut",
      },
      5.6
    );

    // Stage 5 (8.2 -> 10.0s): Continuous transition into Pure White Hero studio
    // Assembly glides smoothly right/back as studio atmosphere turns clean white
    tl.to(
      animState,
      {
        camX: 1.4,
        camY: 0.15,
        camZ: 9.8,
        rootX: isMobile ? 0.9 : 2.35,
        rootY: 0.05,
        rootZ: -2.0,
        rootScale: 0.78,
        whiteDissolve: 1,
        floatOpacity: 0,
        duration: 1.8,
        ease: "power2.inOut",
      },
      8.2
    );

    timelineRef.current = tl;
    return () => {
      tl.kill();
      timelineRef.current = null;
    };
  }, [animState, isMobile]);

  useEffect(() => {
    return () => {
      centralGeo.dispose();
      pinionGeo.dispose();
      statorGeo.dispose();
    };
  }, [centralGeo, pinionGeo, statorGeo]);

  useFrame((state, delta) => {
    const t = Math.min(10.0, Math.max(0, elapsedRef.current));
    if (timelineRef.current) {
      timelineRef.current.time(t, false);
    }

    // Continuous coordinated gear train rotation
    const spinRate = 0.18 + animState.lightRamp * 0.14 - animState.whiteDissolve * 0.06;
    spinRef.current -= delta * spinRate;
    const angle = spinRef.current;

    if (centralGearRef.current) {
      centralGearRef.current.rotation.z = angle;
      centralGearRef.current.position.z = animState.centralZ;
      centralGearRef.current.scale.setScalar(animState.centralScale);
    }

    if (axleGroupRef.current) {
      axleGroupRef.current.position.z = animState.axleZ;
      axleGroupRef.current.rotation.z = angle * 1.5;
    }

    if (statorRingRef.current) {
      statorRingRef.current.position.z = animState.statorZ;
      statorRingRef.current.scale.setScalar(animState.statorScale);
      statorRingRef.current.rotation.z = -angle * 0.25;
    }

    pinionRefs.current.forEach((pinion, idx) => {
      if (!pinion) return;
      const baseAngle = PINION_ANGLES[idx];
      const p = animState.pinionProgress;
      const radius = THREE.MathUtils.lerp(4.75, 3.1, p);
      const zOffset = THREE.MathUtils.lerp(2.4 + idx * 0.45, 0.04, p);
      pinion.position.set(
        Math.cos(baseAngle) * radius,
        Math.sin(baseAngle) * radius,
        zOffset
      );
      pinion.scale.setScalar(THREE.MathUtils.lerp(0.65, 1.0, p));
      // Inverse 24:12 gear mesh ratio (-2x) with alternating tooth phase
      pinion.rotation.z = -angle * (24 / 12) + Math.PI / 12 + idx * 0.12;
    });

    if (worldRootRef.current) {
      const mobileScale = isMobile ? 0.62 : 0.9;
      worldRootRef.current.position.set(
        animState.rootX,
        animState.rootY,
        animState.rootZ
      );
      worldRootRef.current.scale.setScalar(animState.rootScale * mobileScale);
      worldRootRef.current.rotation.x =
        animState.rootRotX + state.pointer.y * 0.04;
      worldRootRef.current.rotation.y =
        animState.rootRotY + state.pointer.x * 0.05;
    }

    if (floatGroupRef.current) {
      floatGroupRef.current.children.forEach((child, idx) => {
        const meta = floatingElements[idx];
        if (!meta) return;
        child.rotation.x += delta * meta.speed * 0.4;
        child.rotation.y += delta * meta.speed * 0.6;
        child.position.y =
          meta.pos[1] + Math.sin(t * 0.9 + idx * 1.3) * 0.16;
      });
    }

    // Dynamic lighting & continuous charcoal -> pure white studio dissolve
    if (keyLightRef.current) {
      keyLightRef.current.intensity = 1.4 + animState.lightRamp * 1.4 + animState.whiteDissolve * 1.1;
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity =
        (1.0 + animState.lightRamp * 1.6) * (1 - animState.whiteDissolve * 0.7);
    }
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = 0.58 + animState.whiteDissolve * 1.25;
    }

    // Interpolate background & fog continuously at end of timeline
    const d = animState.whiteDissolve;
    const activeColor = CHARCOAL_BG.clone();
    if (d <= 0.45) {
      activeColor.lerp(MIST_BG, d / 0.45);
    } else {
      activeColor.copy(MIST_BG).lerp(PURE_WHITE, (d - 0.45) / 0.55);
    }
    if (scene.background instanceof THREE.Color) {
      scene.background.copy(activeColor);
    }
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(activeColor);
    }

    if (floorRef.current) {
      const mat = floorRef.current.material as THREE.MeshStandardMaterial;
      mat.opacity = 0.65 * (1 - d);
    }

    // Camera flight + subtle pointer parallax
    camera.position.set(
      animState.camX + state.pointer.x * 0.18,
      animState.camY + state.pointer.y * 0.12,
      animState.camZ
    );
    camera.lookAt(animState.lookX, animState.lookY, animState.lookZ);
  });

  return (
    <>
      <color attach="background" args={["#10151e"]} />
      <fog attach="fog" args={["#10151e", 10.5, 25.0]} />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 5, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={3.0}
            position={[2, 5.5, 5]}
            scale={[11, 3.6, 1]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            position={[-6, 2, 4]}
            rotation={[0, Math.PI / 3, 0]}
            scale={[8, 3, 1]}
            color="#93c5fd"
          />
          <Lightformer
            form="rect"
            intensity={1.35}
            position={[6, -2.5, 3.5]}
            rotation={[0, -Math.PI / 2.2, 0]}
            scale={[7, 2.5, 1]}
            color="#fde68a"
          />
          <Lightformer
            form="ring"
            intensity={1.1}
            position={[0, -5, 2]}
            rotation={[-Math.PI / 2, 0, 0]}
            scale={[6, 6, 1]}
            color="#475569"
          />
        </group>
      </Environment>

      <ambientLight ref={ambientLightRef} intensity={0.58} />
      <directionalLight
        ref={keyLightRef}
        position={[5.5, 7, 6]}
        intensity={1.4}
        color="#ffffff"
        castShadow
      />
      <pointLight
        ref={rimLightRef}
        position={[-4.5, 2.5, 4.5]}
        intensity={1.0}
        color="#7dd3fc"
      />

      {/* Subtle architectural floor plane for shadow depth */}
      <mesh
        ref={floorRef}
        position={[0, -3.7, -1]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <circleGeometry args={[12, 64]} />
        <meshStandardMaterial
          color="#161d29"
          metalness={0.55}
          roughness={0.72}
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* Atmospheric Floating Precision Dust Motes */}
      <AtmosphericMotes count={isMobile ? 55 : 95} />

      {/* Floating Peripheral Precision Collars & Fasteners */}
      <group ref={floatGroupRef}>
        {floatingElements.map((item, idx) => (
          <group key={idx} position={item.pos} scale={item.scale}>
            <mesh castShadow>
              <torusGeometry args={[0.75, 0.16, 16, 32]} />
              <meshStandardMaterial
                color="#94a3b8"
                metalness={0.9}
                roughness={0.22}
                envMapIntensity={1.4}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.32, 0.32, 0.42, 6]} />
              <meshStandardMaterial
                color="#334155"
                metalness={0.88}
                roughness={0.26}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Core Assembling Mechanical Drivetrain */}
      <group ref={worldRootRef}>
        {/* 1. Central Bull Spur Gear (24T) */}
        <group ref={centralGearRef}>
          <mesh geometry={centralGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color="#c4d0df"
              metalness={0.88}
              roughness={0.2}
              envMapIntensity={1.5}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.72, 0.72, 0.44, 48]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.9}
              roughness={0.26}
            />
          </mesh>
          {boltAngles.map((a) => (
            <mesh
              key={a}
              position={[Math.cos(a) * 0.56, Math.sin(a) * 0.56, 0.23]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.055, 0.055, 0.06, 6]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.95}
                roughness={0.16}
              />
            </mesh>
          ))}
        </group>

        {/* 2. Axial Splined Drive Shaft & Precision Rotor Hub */}
        <group ref={axleGroupRef} position={[0, 0, 4.6]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.38, 0.38, 1.35, 36]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.93}
              roughness={0.17}
              envMapIntensity={1.5}
            />
          </mesh>
          <mesh position={[0, 0, 0.42]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.52, 0.52, 0.22, 12]} />
            <meshStandardMaterial
              color="#1e293b"
              metalness={0.9}
              roughness={0.28}
            />
          </mesh>
          <mesh position={[0, 0, 0.72]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.18, 0.34, 0.24, 32]} />
            <meshStandardMaterial
              color="#e2e8f0"
              metalness={0.94}
              roughness={0.15}
            />
          </mesh>
        </group>

        {/* 3. Outer Precision Stator Bearing Ring */}
        <group ref={statorRingRef} position={[0, 0, -5.0]}>
          <mesh geometry={statorGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color="#64748b"
              metalness={0.86}
              roughness={0.28}
              envMapIntensity={1.35}
            />
          </mesh>
          {dowelAngles.map((a) => (
            <mesh
              key={a}
              position={[Math.cos(a) * 3.4, Math.sin(a) * 3.4, 0.14]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <cylinderGeometry args={[0.06, 0.06, 0.12, 16]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.94}
                roughness={0.18}
              />
            </mesh>
          ))}
        </group>

        {/* 4. Three Planetary Pinion Gears (12T each) Converging into Mesh */}
        {PINION_ANGLES.map((_, idx) => (
          <group
            key={idx}
            ref={(el) => {
              pinionRefs.current[idx] = el;
            }}
          >
            <mesh geometry={pinionGeo} castShadow receiveShadow>
              <meshStandardMaterial
                color="#a5b4c7"
                metalness={0.88}
                roughness={0.22}
                envMapIntensity={1.45}
              />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.36, 0.36, 0.36, 32]} />
              <meshStandardMaterial
                color="#334155"
                metalness={0.9}
                roughness={0.25}
              />
            </mesh>
            <mesh position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.16, 0.16, 0.08, 6]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.95}
                roughness={0.15}
              />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
}

export default function IntroStage3D({
  elapsedRef,
  isMobile,
  fallback,
}: {
  elapsedRef: React.MutableRefObject<number>;
  isMobile: boolean;
  fallback: React.ReactNode;
}) {
  const [supported] = useState(() => getWebGLSupported());

  if (!supported) {
    return <>{fallback}</>;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.25] : [1, 1.6]}
        camera={{ position: [4.8, -1.65, 5.5], fov: 40 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <IntroMechanicalWorld elapsedRef={elapsedRef} isMobile={isMobile} />
      </Canvas>
    </WebGLErrorBoundary>
  );
}
