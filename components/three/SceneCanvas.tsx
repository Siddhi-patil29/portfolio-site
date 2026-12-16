"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

interface SceneCanvasProps {
  children: React.ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  fov?: number;
  allowOrbit?: boolean;
  fallbackLabel?: string;
  accentColor?: string;
}

class WebGLErrorBoundary extends React.Component<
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

function EngineeringFallback({ label }: { label: string }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center rounded-2xl bg-[#0c111a] border border-slate-700/40 bg-blueprint-grid p-6 text-center">
      <div className="w-16 h-16 rounded-full border-2 border-dashed border-sky-400/50 flex items-center justify-center mb-3 animate-[spin_12s_linear_infinite]">
        <div className="w-8 h-8 rounded-full border border-slate-400/50" />
      </div>
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
        {label}
      </p>
    </div>
  );
}

export function StudioLighting({
  accentColor = "#38bdf8",
  intensity = 1,
}: {
  accentColor?: string;
  intensity?: number;
}) {
  return (
    <>
      <ambientLight intensity={0.45 * intensity} color="#cbd5e1" />
      <directionalLight
        position={[5, 7, 5]}
        intensity={2.2 * intensity}
        color="#f8fafc"
      />
      <directionalLight
        position={[-6, -3, -4]}
        intensity={1.1 * intensity}
        color="#3a6b9e"
      />
      <pointLight
        position={[0, 3.5, 4]}
        intensity={1.5 * intensity}
        color={accentColor}
        distance={14}
      />
      <hemisphereLight args={["#94a3b8", "#07090d", 0.55 * intensity]} />
    </>
  );
}

export default function SceneCanvas({
  children,
  className = "w-full h-full",
  cameraPosition = [0, 1.4, 5.2],
  fov = 42,
  allowOrbit = true,
  fallbackLabel = "Interactive 3D Engineering Viewport",
  accentColor = "#38bdf8",
}: SceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasMountedOnce, setHasMountedOnce] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setHasMountedOnce(true);
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsVisible(visible);
        if (visible) {
          setHasMountedOnce(true);
        }
      },
      { rootMargin: "280px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {hasMountedOnce ? (
        <WebGLErrorBoundary fallback={<EngineeringFallback label={fallbackLabel} />}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop={isVisible ? "always" : "never"}
            camera={{ position: cameraPosition, fov }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
          >
            <StudioLighting accentColor={accentColor} />
            {children}
            {allowOrbit && (
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableDamping
                dampingFactor={0.06}
                minPolarAngle={Math.PI / 5}
                maxPolarAngle={(Math.PI * 3) / 4}
              />
            )}
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <EngineeringFallback label={fallbackLabel} />
      )}
    </div>
  );
}
