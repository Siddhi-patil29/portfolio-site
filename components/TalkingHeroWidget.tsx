"use client";

import React, { useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Volume2, X } from "lucide-react";
import Portrait3DFigure from "./three/Portrait3DFigure";
import { getWebGLSupported, WebGLErrorBoundary } from "./three/gearGeometry";
import { useTheme } from "./ThemeProvider";

function TalkingAvatarWorld({
  speechTimeRef,
  motionEnabled,
}: {
  speechTimeRef: React.MutableRefObject<number>;
  motionEnabled: boolean;
}) {
  useFrame(() => {
    // Keep R3F loop ticking at 60fps while voice narration runs
  });

  return (
    <>
      <Environment resolution={128}>
        <group rotation={[-Math.PI / 5, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.6}
            position={[2, 4, 4]}
            scale={[8, 3, 1]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            position={[-4, 2, 3]}
            rotation={[0, Math.PI / 3, 0]}
            scale={[6, 2.5, 1]}
            color="#e0f2fe"
          />
        </group>
      </Environment>

      <ambientLight intensity={1.15} />
      <directionalLight position={[3, 4, 4]} intensity={1.3} color="#ffffff" />

      <Portrait3DFigure
        src="/intro-avatar.jpg"
        height={2.85}
        position={[0, -0.18, 0.25]}
        enableTalkingRig
        speechEnvelopeUrl="/audio/siddhi-welcome.mp3"
        speechTimeRef={speechTimeRef}
        motionEnabled={motionEnabled}
        parallaxStrength={0.7}
        shadowOpacity={0.22}
      />
    </>
  );
}

interface TalkingHeroWidgetProps {
  speechTimeRef: React.MutableRefObject<number>;
  onStop: () => void;
}

export default function TalkingHeroWidget({
  speechTimeRef,
  onStop,
}: TalkingHeroWidgetProps) {
  const { motionEnabled } = useTheme();
  const [webglSupported] = useState(() => getWebGLSupported());

  const fallbackView = useMemo(
    () => (
      <img
        src="/intro-avatar.jpg"
        alt="Siddhi Dattatray Patil — Voice Introduction"
        className="w-full h-full object-cover object-top"
      />
    ),
    []
  );

  return (
    <div
      role="region"
      aria-label="Interactive 3D voice introduction"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-[260px] sm:w-[290px] studio-card rounded-2xl overflow-hidden shadow-2xl border border-[var(--border-strong)]"
    >
      <div className="px-3.5 py-2.5 border-b border-[var(--border-hairline)] flex items-center justify-between bg-[var(--bg-muted)]/70">
        <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-heading)]">
          <Volume2 className="w-3.5 h-3.5 text-[var(--accent)] animate-pulse" />
          <span>Voice Introduction</span>
        </div>
        <button
          type="button"
          onClick={onStop}
          aria-label="Stop and close voice introduction"
          className="p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-[var(--bg-surface)] cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="relative h-[220px] sm:h-[240px] w-full bg-gradient-to-b from-[var(--bg-muted)] to-[var(--bg-surface)]">
        {webglSupported ? (
          <WebGLErrorBoundary fallback={fallbackView}>
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [0, 0.25, 3.6], fov: 36 }}
              gl={{ antialias: true, alpha: true }}
            >
              <TalkingAvatarWorld
                speechTimeRef={speechTimeRef}
                motionEnabled={motionEnabled}
              />
            </Canvas>
          </WebGLErrorBoundary>
        ) : (
          fallbackView
        )}
      </div>

      <div className="px-3.5 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
          &ldquo;Hello! I&apos;m Siddhi Dattatray Patil, a Mechanical Engineering
          student at KBTCOE...&rdquo;
        </p>
      </div>
    </div>
  );
}
