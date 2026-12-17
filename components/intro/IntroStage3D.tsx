"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import {
  buildPrecisionSpurGearGeometry,
  getWebGLSupported,
  WebGLErrorBoundary,
} from "../three/gearGeometry";

function clamp01(val: number): number {
  return Math.min(1, Math.max(0, val));
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

interface IntroSceneProps {
  elapsedRef: React.MutableRefObject<number>;
  isMobile: boolean;
}

function PortraitPlaque({
  elapsedRef,
  isMobile,
}: {
  elapsedRef: React.MutableRefObject<number>;
  isMobile: boolean;
}) {
  const groupRef = useRef<THREE.Group | null>(null);
  const photoMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const frameMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(
      "/profile.jpg",
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        setTexture(tex);
      },
      undefined,
      () => {
        // Ignore load failure; metallic plate still renders safely
      }
    );
    return () => {
      active = false;
    };
  }, []);

  useFrame(() => {
    const t = elapsedRef.current;
    const grp = groupRef.current;
    if (!grp) return;

    // 2.0s - 5.0s: Portrait emerges from depth center stage;
    // 5.0s - 9.0s: Moves smoothly upward to frame the 3D name reveal below;
    // 9.0s - 10.0s: Pulls gently back during transition.
    const emerge = easeOutCubic((t - 1.9) / 1.4);
    const lift = easeInOutCubic((t - 4.8) / 1.1);
    const exit = easeInOutCubic((t - 8.9) / 1.1);

    const baseScale = isMobile ? 0.72 : 0.96;
    const activeScale =
      emerge * (1 - lift * 0.24) * (1 - exit * 0.3) * baseScale;

    grp.visible = t >= 1.85;
    grp.scale.setScalar(Math.max(0.001, activeScale));

    const targetY =
      (isMobile ? 0.55 : 0.32) + lift * (isMobile ? 0.95 : 1.08);
    const targetZ = THREE.MathUtils.lerp(-3.8, 0.65, emerge) - lift * 0.7 - exit * 2.2;
    grp.position.set(0, targetY, targetZ);

    const floatOsc = Math.sin(t * 1.4) * 0.04;
    grp.rotation.y =
      THREE.MathUtils.lerp(-0.75, 0.08, emerge) +
      Math.sin(t * 0.9) * 0.07 -
      lift * 0.06;
    grp.rotation.x = THREE.MathUtils.lerp(0.24, 0.04, emerge) + floatOsc * 0.4;

    const opacity = emerge * (1 - exit * 0.85);
    if (photoMatRef.current) {
      photoMatRef.current.opacity = opacity;
    }
    if (frameMatRef.current) {
      frameMatRef.current.opacity = opacity;
    }
  });

  return (
    <group ref={groupRef} visible={false}>
      {/* Machined brushed-steel outer housing */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.06, 2.06, 0.14]} />
        <meshStandardMaterial
          ref={frameMatRef}
          color="#94a3b8"
          metalness={0.88}
          roughness={0.25}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Dark anodized inner bezel */}
      <mesh position={[0, 0, 0.05]}>
        <boxGeometry args={[1.92, 1.92, 0.06]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.65}
          roughness={0.42}
          transparent
          opacity={0.95}
        />
      </mesh>

      {/* Actual Siddhi Patil Profile Photograph Plane */}
      <mesh position={[0, 0, 0.085]}>
        <planeGeometry args={[1.76, 1.76]} />
        <meshStandardMaterial
          ref={photoMatRef}
          map={texture}
          color={texture ? "#ffffff" : "#1e293b"}
          metalness={0.05}
          roughness={0.45}
          transparent
          opacity={0}
        />
      </mesh>
    </group>
  );
}

function IntroMechanicalWorld({ elapsedRef, isMobile }: IntroSceneProps) {
  const { camera } = useThree();
  const gearAssemblyRef = useRef<THREE.Group | null>(null);
  const centralGearRef = useRef<THREE.Group | null>(null);
  const pinionOneRef = useRef<THREE.Group | null>(null);
  const pinionTwoRef = useRef<THREE.Group | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const rimLightRef = useRef<THREE.PointLight | null>(null);
  const spinRef = useRef(0);

  const boltAngles = useMemo(
    () => Array.from({ length: 6 }, (_, i) => (i * Math.PI * 2) / 6),
    []
  );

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

  useFrame((state, delta) => {
    const t = elapsedRef.current;

    // 0-2s emergence & lighting ramp; 2-9s steady mechanical rotation; 9-10s pullback
    const awaken = easeOutCubic(t / 2.0);
    const pullback = easeInOutCubic((t - 8.9) / 1.1);

    if (keyLightRef.current) {
      keyLightRef.current.intensity = 1.15 + awaken * 1.65;
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = 0.9 + awaken * 2.1;
    }

    if (centralGearRef.current && pinionOneRef.current && pinionTwoRef.current) {
      spinRef.current -= delta * (0.14 + awaken * 0.16);
      const angle = spinRef.current;
      centralGearRef.current.rotation.z = angle;
      pinionOneRef.current.rotation.z = -angle * (20 / 12) + Math.PI / 12;
      pinionTwoRef.current.rotation.z = -angle * (20 / 10) + Math.PI / 10;
    }

    if (gearAssemblyRef.current) {
      const targetScale = (isMobile ? 0.62 : 0.96) * (0.76 + awaken * 0.24);
      gearAssemblyRef.current.scale.setScalar(targetScale);
      gearAssemblyRef.current.position.set(
        isMobile ? 0.4 : THREE.MathUtils.lerp(0.2, 2.35, pullback),
        isMobile ? -0.35 : THREE.MathUtils.lerp(-0.15, 0.05, pullback),
        -2.2 - pullback * 1.4
      );
      gearAssemblyRef.current.rotation.x =
        0.22 + Math.sin(t * 0.35) * 0.05 + state.pointer.y * 0.04;
      gearAssemblyRef.current.rotation.y =
        -0.32 + awaken * 0.12 + state.pointer.x * 0.06;
    }

    // Cinematic camera sweep across 0-10s
    const camZ =
      THREE.MathUtils.lerp(9.2, 6.8, awaken) + pullback * 4.4;
    const camX =
      Math.sin(t * 0.45) * 0.28 + state.pointer.x * 0.22;
    const camY =
      THREE.MathUtils.lerp(0.4, 0.05, awaken) + state.pointer.y * 0.14;

    camera.position.set(camX, camY, camZ);
    camera.lookAt(0, 0, -0.6);
  });

  const p1X = Math.cos(-Math.PI * 0.71) * 3.2;
  const p1Y = Math.sin(-Math.PI * 0.71) * 3.2;
  const p2X = Math.cos(Math.PI * 0.82) * 3.0;
  const p2Y = Math.sin(Math.PI * 0.82) * 3.0;

  return (
    <>
      <color attach="background" args={["#06090f"]} />
      <fog attach="fog" args={["#06090f", 9.5, 24.0]} />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.8}
            position={[2, 5, 5]}
            scale={[10, 3.5, 1]}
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
            intensity={1.9}
            position={[6, -3, 3]}
            rotation={[0, -Math.PI / 2.2, 0]}
            scale={[7, 3, 1]}
            color="#cbd5e1"
          />
        </group>
      </Environment>

      <ambientLight intensity={0.62} />
      <directionalLight
        ref={keyLightRef}
        position={[5, 6, 6]}
        intensity={1.2}
        color="#ffffff"
        castShadow
      />
      <pointLight
        ref={rimLightRef}
        position={[-4, 2, 4]}
        intensity={0.95}
        color="#7dd3fc"
      />

      {/* 3-Gear Interlocking Mechanical Assembly */}
      <group ref={gearAssemblyRef} position={[0.2, -0.15, -2.2]}>
        <group ref={centralGearRef}>
          <mesh geometry={centralGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color="#b9c6d6"
              metalness={0.86}
              roughness={0.22}
              envMapIntensity={1.45}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.62, 0.62, 0.4, 48]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.9}
              roughness={0.28}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.34, 0.34, 0.46, 32]} />
            <meshStandardMaterial
              color="#1e293b"
              metalness={0.92}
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
                color="#e2e8f0"
                metalness={0.94}
                roughness={0.18}
              />
            </mesh>
          ))}
        </group>

        <group ref={pinionOneRef} position={[p1X, p1Y, -0.02]}>
          <mesh geometry={pinionOneGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color="#9aa8bc"
              metalness={0.85}
              roughness={0.24}
              envMapIntensity={1.35}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 0.34, 36]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.88}
              roughness={0.28}
            />
          </mesh>
        </group>

        <group ref={pinionTwoRef} position={[p2X, p2Y, -0.03]}>
          <mesh geometry={pinionTwoGeo} castShadow receiveShadow>
            <meshStandardMaterial
              color="#9aa8bc"
              metalness={0.85}
              roughness={0.25}
              envMapIntensity={1.3}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.32, 0.32, 0.34, 32]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.88}
              roughness={0.28}
            />
          </mesh>
        </group>
      </group>

      {/* Dimensional 3D Profile Photograph Plaque */}
      <PortraitPlaque elapsedRef={elapsedRef} isMobile={isMobile} />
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
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.4, 9.2], fov: 40 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <IntroMechanicalWorld elapsedRef={elapsedRef} isMobile={isMobile} />
      </Canvas>
    </WebGLErrorBoundary>
  );
}
