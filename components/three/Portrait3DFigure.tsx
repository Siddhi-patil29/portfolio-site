"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ProcessedPortrait {
  texture: THREE.CanvasTexture;
  eyelidTexture: THREE.CanvasTexture | null;
  aspect: number;
}

const LEFT_EYE_UV = { u: 0.427, vTop: 0.7145, vBottom: 0.691, width: 0.074 };
const RIGHT_EYE_UV = { u: 0.576, vTop: 0.7148, vBottom: 0.691, width: 0.074 };

function buildEyelidTexture(): THREE.CanvasTexture {
  const w = 96;
  const h = 48;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const lidGrad = ctx.createLinearGradient(0, 0, 0, h);
    lidGrad.addColorStop(0, "rgba(155, 103, 76, 0.0)");
    lidGrad.addColorStop(0.28, "rgba(143, 92, 66, 0.92)");
    lidGrad.addColorStop(0.84, "rgba(123, 77, 54, 0.96)");
    lidGrad.addColorStop(1, "rgba(46, 26, 20, 0.96)");
    ctx.fillStyle = lidGrad;

    ctx.beginPath();
    ctx.moveTo(w * 0.04, h * 0.92);
    ctx.quadraticCurveTo(w * 0.5, h * 0.04, w * 0.96, h * 0.92);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Loads Siddhi's portrait onto an offscreen canvas, cleans the white exterior
 * via flood-fill, and renders a sculpted 3D dimensional relief plane.
 */
function buildCutoutPortraitTexture(
  src: string,
  withNaturalBlink: boolean
): Promise<ProcessedPortrait> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const targetH = Math.min(820, img.naturalHeight || 820);
      const aspect = (img.naturalWidth || 540) / (img.naturalHeight || 960);
      const w = Math.max(128, Math.round(targetH * aspect));
      const h = Math.max(128, targetH);

      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("2D canvas unavailable"));
        return;
      }

      ctx.drawImage(img, 0, 0, w, h);
      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;
      const total = w * h;
      const bgMask = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      const isStudioWhite = (idx: number) => {
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        return maxC > 214 && minC > 206 && maxC - minC < 22;
      };

      const seedPixel = (x: number, y: number) => {
        const idx = y * w + x;
        if (bgMask[idx] === 0 && isStudioWhite(idx)) {
          bgMask[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < w; x++) {
        seedPixel(x, 0);
        if (x < w * 0.14 || x > w * 0.86) seedPixel(x, h - 1);
      }
      for (let y = 0; y < h; y++) {
        seedPixel(0, y);
        seedPixel(w - 1, y);
      }

      while (head < tail) {
        const curr = queue[head++];
        const cx = curr % w;
        const cy = (curr - cx) / w;

        if (cx > 0) {
          const n = curr - 1;
          if (bgMask[n] === 0 && isStudioWhite(n)) {
            bgMask[n] = 1;
            queue[tail++] = n;
          }
        }
        if (cx < w - 1) {
          const n = curr + 1;
          if (bgMask[n] === 0 && isStudioWhite(n)) {
            bgMask[n] = 1;
            queue[tail++] = n;
          }
        }
        if (cy > 0) {
          const n = curr - w;
          if (bgMask[n] === 0 && isStudioWhite(n)) {
            bgMask[n] = 1;
            queue[tail++] = n;
          }
        }
        if (cy < h - 1) {
          const n = curr + w;
          if (bgMask[n] === 0 && isStudioWhite(n)) {
            bgMask[n] = 1;
            queue[tail++] = n;
          }
        }
      }

      for (let i = 0; i < total; i++) {
        if (bgMask[i] === 1) {
          data[i * 4 + 3] = 0;
        }
      }

      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const idx = y * w + x;
          if (bgMask[idx] === 0) {
            let bgNeighbors = 0;
            if (bgMask[idx - 1]) bgNeighbors++;
            if (bgMask[idx + 1]) bgNeighbors++;
            if (bgMask[idx - w]) bgNeighbors++;
            if (bgMask[idx + w]) bgNeighbors++;
            if (bgNeighbors > 0) {
              const p = idx * 4;
              const alphaScale = Math.max(0.28, 1 - bgNeighbors * 0.22);
              data[p + 3] = Math.round(data[p + 3] * alphaScale);
              if (data[p] > 180 && data[p + 1] > 180 && data[p + 2] > 180) {
                data[p] = Math.round(data[p] * 0.85);
                data[p + 1] = Math.round(data[p + 1] * 0.85);
                data[p + 2] = Math.round(data[p + 2] * 0.88);
              }
            }
          }
        }
      }

      const fadeStartY = Math.floor(h * 0.92);
      for (let y = fadeStartY; y < h; y++) {
        const t = 1 - (y - fadeStartY) / Math.max(1, h - fadeStartY);
        for (let x = 0; x < w; x++) {
          const p = (y * w + x) * 4;
          data[p + 3] = Math.round(data[p + 3] * t);
        }
      }

      ctx.putImageData(imgData, 0, 0);
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.needsUpdate = true;

      resolve({
        texture: tex,
        eyelidTexture: withNaturalBlink ? buildEyelidTexture() : null,
        aspect,
      });
    };
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

function buildReliefPlaneGeometry(
  width: number,
  height: number
): THREE.PlaneGeometry {
  const segX = 40;
  const segY = 56;
  const geo = new THREE.PlaneGeometry(width, height, segX, segY);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const nx = x / (width * 0.5);
    const ny = y / (height * 0.5);

    const headDome =
      Math.exp(-(nx * nx * 3.8 + Math.pow(ny - 0.34, 2) * 4.5)) * 0.24;
    const torsoCurve =
      Math.exp(-(nx * nx * 1.9 + Math.pow(ny + 0.32, 2) * 1.6)) * 0.16;
    const globalArc = (1 - Math.min(1, nx * nx * 0.65)) * 0.08;

    pos.setZ(i, headDome + torsoCurve + globalArc);
  }

  geo.computeVertexNormals();
  return geo;
}

export interface Portrait3DFigureProps {
  src?: string;
  height?: number;
  position?: [number, number, number];
  opacityRef?: React.MutableRefObject<number>;
  scaleRef?: React.MutableRefObject<number>;
  motionEnabled?: boolean;
  parallaxStrength?: number;
  shadowColor?: string;
  shadowOpacity?: number;
  enableNaturalBlink?: boolean;
}

export default function Portrait3DFigure({
  src = "/intro-avatar.jpg",
  height = 3.25,
  position = [0, 0, 0],
  opacityRef,
  scaleRef,
  motionEnabled = true,
  parallaxStrength = 1,
  shadowColor = "#0f172a",
  shadowOpacity = 0.24,
  enableNaturalBlink = false,
}: Portrait3DFigureProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const leftLidRef = useRef<THREE.Mesh | null>(null);
  const rightLidRef = useRef<THREE.Mesh | null>(null);

  const mainMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const leftLidMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const rightLidMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const shadowMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const rimPlaneMatRef = useRef<THREE.MeshBasicMaterial | null>(null);

  const [portrait, setPortrait] = useState<ProcessedPortrait | null>(null);

  useEffect(() => {
    let active = true;
    let built: ProcessedPortrait | null = null;

    buildCutoutPortraitTexture(src, enableNaturalBlink)
      .then((res) => {
        if (!active) {
          res.texture.dispose();
          res.eyelidTexture?.dispose();
          return;
        }
        built = res;
        setPortrait(res);
      })
      .catch(() => {
        // Ignore load failure gracefully
      });

    return () => {
      active = false;
      built?.texture.dispose();
      built?.eyelidTexture?.dispose();
    };
  }, [src, enableNaturalBlink]);

  const width = portrait ? height * portrait.aspect : height * 0.75;

  const reliefGeo = useMemo(
    () => buildReliefPlaneGeometry(width, height),
    [width, height]
  );

  useEffect(() => {
    return () => {
      reliefGeo.dispose();
    };
  }, [reliefGeo]);

  useFrame((state) => {
    const grp = groupRef.current;
    if (!grp) return;

    const t = state.clock.elapsedTime;
    const op = opacityRef ? opacityRef.current : 1;
    const sc = scaleRef ? scaleRef.current : 1;
    grp.visible = op > 0.01;
    grp.scale.setScalar(Math.max(0.001, sc));

    if (mainMatRef.current) mainMatRef.current.opacity = op;
    if (shadowMatRef.current) shadowMatRef.current.opacity = shadowOpacity * op;
    if (rimPlaneMatRef.current) rimPlaneMatRef.current.opacity = 0.12 * op;

    // Gentle, natural eyelid blinking without deforming facial anatomy
    let blinkFactor = 0;
    if (enableNaturalBlink && motionEnabled) {
      const cycle = t % 3.4;
      if (cycle > 3.24) {
        const phase = (cycle - 3.24) / 0.16;
        blinkFactor = Math.sin(phase * Math.PI);
      }
    }

    const lidScaleY = 0.06 + blinkFactor * 1.05;
    if (leftLidRef.current && leftLidMatRef.current) {
      leftLidRef.current.scale.y = lidScaleY;
      leftLidMatRef.current.opacity = Math.min(1, blinkFactor * 1.35) * op;
    }
    if (rightLidRef.current && rightLidMatRef.current) {
      rightLidRef.current.scale.y = lidScaleY;
      rightLidMatRef.current.opacity = Math.min(1, blinkFactor * 1.35) * op;
    }

    if (motionEnabled) {
      grp.rotation.y =
        state.pointer.x * 0.13 * parallaxStrength + Math.sin(t * 0.55) * 0.032;
      grp.rotation.x =
        -state.pointer.y * 0.075 * parallaxStrength + Math.cos(t * 0.45) * 0.015;
      grp.position.set(
        position[0] + state.pointer.x * 0.075 * parallaxStrength,
        position[1] + Math.sin(t * 0.9) * 0.03,
        position[2]
      );
    } else {
      grp.rotation.set(0, 0, 0);
      grp.position.set(position[0], position[1], position[2]);
    }
  });

  if (!portrait) return null;

  const leftEyeX = (LEFT_EYE_UV.u - 0.5) * width;
  const leftEyeTopY = (LEFT_EYE_UV.vTop - 0.5) * height;
  const eyeH = (LEFT_EYE_UV.vTop - LEFT_EYE_UV.vBottom) * height;
  const eyeW = LEFT_EYE_UV.width * width;

  const rightEyeX = (RIGHT_EYE_UV.u - 0.5) * width;
  const rightEyeTopY = (RIGHT_EYE_UV.vTop - 0.5) * height;

  const faceSurfaceZ = 0.305;

  return (
    <group ref={groupRef} position={position}>
      {/* Soft Depth-Separated Cast Shadow Silhouette */}
      <mesh
        geometry={reliefGeo}
        position={[0.14, -0.1, -0.26]}
        scale={[1.01, 1.01, 0.25]}
      >
        <meshBasicMaterial
          ref={shadowMatRef}
          map={portrait.texture}
          color={shadowColor}
          transparent
          alphaTest={0.08}
          opacity={shadowOpacity}
          depthWrite={false}
        />
      </mesh>

      {/* Subtle Back-Rim Halo */}
      <mesh
        geometry={reliefGeo}
        position={[-0.04, 0.02, -0.1]}
        scale={[1.015, 1.015, 0.5]}
      >
        <meshBasicMaterial
          ref={rimPlaneMatRef}
          map={portrait.texture}
          color="#7dd3fc"
          transparent
          alphaTest={0.1}
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Clean Sculpted 3D Relief Portrait (Natural Expression Preserved) */}
      <mesh geometry={reliefGeo} castShadow receiveShadow>
        <meshStandardMaterial
          ref={mainMatRef}
          map={portrait.texture}
          transparent
          alphaTest={0.08}
          roughness={0.58}
          metalness={0.04}
          envMapIntensity={0.65}
          side={THREE.DoubleSide}
        />
      </mesh>

      {enableNaturalBlink && portrait.eyelidTexture && (
        <>
          <mesh
            ref={leftLidRef}
            position={[leftEyeX, leftEyeTopY - eyeH * 0.45, faceSurfaceZ - 0.012]}
          >
            <planeGeometry args={[eyeW, eyeH]} />
            <meshBasicMaterial
              ref={leftLidMatRef}
              map={portrait.eyelidTexture}
              transparent
              opacity={0}
              depthWrite={false}
            />
          </mesh>

          <mesh
            ref={rightLidRef}
            position={[rightEyeX, rightEyeTopY - eyeH * 0.45, faceSurfaceZ - 0.012]}
          >
            <planeGeometry args={[eyeW, eyeH]} />
            <meshBasicMaterial
              ref={rightLidMatRef}
              map={portrait.eyelidTexture}
              transparent
              opacity={0}
              depthWrite={false}
            />
          </mesh>
        </>
      )}
    </group>
  );
}
