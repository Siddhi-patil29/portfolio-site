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
import Portrait3DFigure from "../three/Portrait3DFigure";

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
      const angle = i * 2.39996;
      const radius = 1.8 + ((i * 37) % 100) * 0.065;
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
      pointsRef.current.rotation.y += delta * 0.024;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#cbd5e1"
        size={0.036}
        sizeAttenuation
        transparent
        opacity={0.32}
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

  const portraitOpacityRef = useRef(0);
  const portraitScaleRef = useRef(0.76);
  const speechTimeRef = useRef(-1);

  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.PointLight | null>(null);
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);

  const spinRef = useRef(0);

  const animState = useMemo(
    () => ({
      camX: 4.5,
      camY: -1.45,
      camZ: 5.6,
      lookX: 0.1,
      lookY: -0.1,
      lookZ: -0.3,
      rootX: 0,
      rootY: 0,
      rootZ: -0.8,
      rootScale: 0.88,
      rootRotX: 0.22,
      rootRotY: -0.38,
      centralZ: -2.2,
      centralScale: 0.78,
      axleZ: 4.4,
      statorZ: -4.8,
      statorScale: 1.24,
      pinionProgress: 0,
      portraitOpacity: 0,
      portraitScale: 0.82,
      lightRamp: 0,
      whiteDissolve: 0,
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
      { pos: [-4.2, 1.9, -2.4] as [number, number, number], scale: 0.4, speed: 0.42 },
      { pos: [4.2, -1.5, -1.9] as [number, number, number], scale: 0.34, speed: -0.38 },
      { pos: [-3.5, -2.1, 1.1] as [number, number, number], scale: 0.3, speed: 0.48 },
      { pos: [4.0, 2.2, 0.8] as [number, number, number], scale: 0.28, speed: -0.45 },
      { pos: [0.3, 2.9, -3.5] as [number, number, number], scale: 0.32, speed: 0.35 },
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

    // Stage 1 (0 -> 2.7s): Charcoal mechanical emergence & low oblique fly-in
    tl.to(
      animState,
      {
        camX: 2.1,
        camY: 1.05,
        camZ: 6.2,
        lookX: 0.2,
        lookY: 0.05,
        lookZ: 0.0,
        rootRotX: 0.14,
        rootRotY: -0.18,
        rootScale: 0.94,
        centralZ: 0,
        centralScale: 1,
        lightRamp: 1,
        duration: 2.6,
        ease: "power3.inOut",
      },
      0
    );

    tl.to(
      animState,
      {
        axleZ: 0.06,
        duration: 2.6,
        ease: "power3.out",
      },
      0.5
    );

    tl.to(
      animState,
      {
        statorZ: -0.22,
        statorScale: 1.0,
        duration: 2.7,
        ease: "expo.out",
      },
      0.9
    );

    // Stage 2 (1.6 -> 4.3s): Planetary pinions lock into mesh while drivetrain glides smoothly right
    tl.to(
      animState,
      {
        pinionProgress: 1,
        duration: 2.6,
        ease: "power3.inOut",
      },
      1.6
    );

    tl.to(
      animState,
      {
        camX: -0.55,
        camY: 0.15,
        camZ: 6.9,
        lookX: isMobile ? 0 : 0.25,
        lookY: -0.05,
        lookZ: 0.2,
        rootX: isMobile ? 0.15 : 1.55,
        rootY: isMobile ? 0.55 : 0.08,
        rootZ: -1.45,
        rootScale: isMobile ? 0.78 : 0.88,
        rootRotX: 0.16,
        rootRotY: -0.28,
        duration: 2.6,
        ease: "power2.inOut",
      },
      2.6
    );

    // Stage 3 (2.8 -> 4.8s): Layered 3D Studio Portrait Cutout rises cleanly in front of drivetrain
    tl.to(
      animState,
      {
        portraitOpacity: 1,
        portraitScale: 1,
        duration: 1.6,
        ease: "power3.out",
      },
      2.85
    );

    // Stage 4 (5.2 -> 8.2s): Gentle hero camera drift beside dimensional portrait & rotating assembly
    tl.to(
      animState,
      {
        camX: 0.15,
        camY: 0.08,
        camZ: 6.65,
        rootRotY: -0.14,
        duration: 3.0,
        ease: "sine.inOut",
      },
      5.2
    );

    // Stage 5 (8.2 -> 10.0s): Continuous pull-back & studio transition into Pure White homepage
    tl.to(
      animState,
      {
        camX: 1.35,
        camY: 0.15,
        camZ: 9.6,
        rootX: isMobile ? 0.8 : 2.35,
        rootZ: -2.2,
        rootScale: 0.76,
        portraitOpacity: 0,
        portraitScale: 1.06,
        whiteDissolve: 1,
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

    portraitOpacityRef.current = animState.portraitOpacity;
    portraitScaleRef.current = animState.portraitScale;
    speechTimeRef.current = t >= 4.2 && t <= 7.8 ? t - 4.25 : -1;

    const spinRate =
      0.18 + animState.lightRamp * 0.14 - animState.whiteDissolve * 0.06;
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
      pinion.rotation.z = -angle * (24 / 12) + Math.PI / 12 + idx * 0.12;
    });

    if (worldRootRef.current) {
      const mobileScale = isMobile ? 0.58 : 0.88;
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

    if (keyLightRef.current) {
      keyLightRef.current.intensity =
        1.45 + animState.lightRamp * 1.25 + animState.whiteDissolve * 1.1;
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity =
        (1.0 + animState.lightRamp * 1.45) * (1 - animState.whiteDissolve * 0.7);
    }
    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = 0.68 + animState.whiteDissolve * 1.2;
    }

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
      mat.opacity = 0.62 * (1 - d);
    }

    camera.position.set(
      animState.camX + state.pointer.x * 0.16,
      animState.camY + state.pointer.y * 0.1,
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
            intensity={2.9}
            position={[2, 5.5, 5]}
            scale={[11, 3.6, 1]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={2.1}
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
        </group>
      </Environment>

      <ambientLight ref={ambientLightRef} intensity={0.68} />
      <directionalLight
        ref={keyLightRef}
        position={[5.5, 7, 6]}
        intensity={1.45}
        color="#ffffff"
        castShadow
      />
      <pointLight
        ref={rimLightRef}
        position={[-4.5, 2.5, 4.5]}
        intensity={1.0}
        color="#7dd3fc"
      />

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
          opacity={0.62}
        />
      </mesh>

      <AtmosphericMotes count={isMobile ? 50 : 88} />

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

      {/* Background Integrated Mechanical Drivetrain */}
      <group ref={worldRootRef}>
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

        <group ref={axleGroupRef} position={[0, 0, 4.4]}>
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

        <group ref={statorRingRef} position={[0, 0, -4.8]}>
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

      {/* Seamless Cutout Volumetric 3D Illustrated Portrait with Lip-Sync & Eye Blink Rig */}
      <Portrait3DFigure
        src="/intro-avatar.jpg"
        height={isMobile ? 2.55 : 3.6}
        position={isMobile ? [0.15, 0.52, 1.05] : [1.75, -0.22, 1.15]}
        opacityRef={portraitOpacityRef}
        scaleRef={portraitScaleRef}
        enableTalkingRig
        speechEnvelopeUrl="/audio/intro-voiceover.mp3"
        speechTimeRef={speechTimeRef}
        parallaxStrength={1.15}
        shadowColor="#020617"
        shadowOpacity={0.36}
      />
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
        camera={{ position: [4.5, -1.45, 5.6], fov: 40 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <IntroMechanicalWorld elapsedRef={elapsedRef} isMobile={isMobile} />
      </Canvas>
    </WebGLErrorBoundary>
  );
}
