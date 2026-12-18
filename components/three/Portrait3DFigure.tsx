"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  loadSpeechEnvelope,
  sampleSpeechEnvelope,
  type DecodedEnvelope,
} from "@/lib/speechLipSync";

interface ProcessedPortrait {
  upperTexture: THREE.CanvasTexture;
  jawTexture: THREE.CanvasTexture | null;
  mouthInteriorTexture: THREE.CanvasTexture | null;
  eyelidTexture: THREE.CanvasTexture | null;
  aspect: number;
}

// Calibrated via MediaPipe FaceLandmarker on public/intro-avatar.jpg (864x1152)
// UV space: u left->right (0..1), v bottom->top (0..1)
const LIP_SEAM_UV: readonly [number, number][] = [
  [0.4341, 0.6042],
  [0.4395, 0.6035],
  [0.4492, 0.6025],
  [0.4584, 0.6015],
  [0.4708, 0.6008],
  [0.4854, 0.5994],
  [0.502, 0.5984],
  [0.5187, 0.599],
  [0.5332, 0.6002],
  [0.545, 0.6011],
  [0.5536, 0.6019],
  [0.5637, 0.6029],
  [0.5686, 0.6035],
];

const LEFT_EYE_UV = { u: 0.427, vTop: 0.7145, vBottom: 0.691, width: 0.074 };
const RIGHT_EYE_UV = { u: 0.576, vTop: 0.7148, vBottom: 0.691, width: 0.074 };
const MOUTH_CENTER_UV = { u: 0.5018, v: 0.593 };

function sampleLipSeamV(u: number): number {
  if (u <= LIP_SEAM_UV[0][0]) return LIP_SEAM_UV[0][1];
  const last = LIP_SEAM_UV[LIP_SEAM_UV.length - 1];
  if (u >= last[0]) return last[1];
  for (let i = 0; i < LIP_SEAM_UV.length - 1; i++) {
    const [u0, v0] = LIP_SEAM_UV[i];
    const [u1, v1] = LIP_SEAM_UV[i + 1];
    if (u >= u0 && u <= u1) {
      const t = (u - u0) / Math.max(1e-5, u1 - u0);
      return v0 + (v1 - v0) * t;
    }
  }
  return 0.599;
}

function buildMouthInteriorTexture(): THREE.CanvasTexture {
  const w = 160;
  const h = 96;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Deep organic oral cavity gradient
    const bg = ctx.createRadialGradient(
      w * 0.5,
      h * 0.48,
      w * 0.06,
      w * 0.5,
      h * 0.5,
      w * 0.48
    );
    bg.addColorStop(0, "rgba(32, 11, 14, 0.98)");
    bg.addColorStop(0.65, "rgba(48, 17, 21, 0.95)");
    bg.addColorStop(1, "rgba(48, 17, 21, 0)");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle soft upper teeth strip tucked high behind upper lip
    const teethGrad = ctx.createLinearGradient(0, h * 0.16, 0, h * 0.46);
    teethGrad.addColorStop(0, "rgba(232, 224, 216, 0.92)");
    teethGrad.addColorStop(0.75, "rgba(218, 206, 198, 0.85)");
    teethGrad.addColorStop(1, "rgba(180, 140, 134, 0)");
    ctx.fillStyle = teethGrad;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.28, w * 0.34, h * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Subtle warm tongue depth near bottom center
    const tongueGrad = ctx.createRadialGradient(
      w * 0.5,
      h * 0.78,
      w * 0.05,
      w * 0.5,
      h * 0.78,
      w * 0.32
    );
    tongueGrad.addColorStop(0, "rgba(148, 66, 68, 0.78)");
    tongueGrad.addColorStop(1, "rgba(92, 34, 38, 0)");
    ctx.fillStyle = tongueGrad;
    ctx.fillRect(0, h * 0.45, w, h * 0.55);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function buildEyelidTexture(): THREE.CanvasTexture {
  const w = 96;
  const h = 48;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Calibrated to intro-avatar skin tone (#7b4d36..#9b674c)
    const lidGrad = ctx.createLinearGradient(0, 0, 0, h);
    lidGrad.addColorStop(0, "rgba(155, 103, 76, 0.0)");
    lidGrad.addColorStop(0.28, "rgba(143, 92, 66, 0.94)");
    lidGrad.addColorStop(0.84, "rgba(123, 77, 54, 0.98)");
    lidGrad.addColorStop(1, "rgba(46, 26, 20, 0.98)");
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
 * Loads the portrait onto an offscreen canvas, removes the studio white exterior,
 * and (when talking rig is enabled) splits a feathered lower-lip & chin jaw texture
 * calibrated from MediaPipe facial landmarks so WebGL separates upper/lower lips cleanly.
 */
function buildCutoutPortraitTextures(
  src: string,
  withTalkingRig: boolean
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

      if (!withTalkingRig) {
        ctx.putImageData(imgData, 0, 0);
        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        resolve({
          upperTexture: tex,
          jawTexture: null,
          mouthInteriorTexture: null,
          eyelidTexture: null,
          aspect,
        });
        return;
      }

      // Build separated upper-face canvas (punches clean oval below lip seam behind chin)
      // + articulated lower-jaw canvas (lower lip + chin with smooth perimeter feathering).
      const upperData = new Uint8ClampedArray(data);
      const jawData = new Uint8ClampedArray(data.length);

      for (let y = 0; y < h; y++) {
        const v = 1 - y / h;
        for (let x = 0; x < w; x++) {
          const u = x / w;
          const p = (y * w + x) * 4;
          const origA = data[p + 3];
          if (origA === 0) continue;

          const seamV = sampleLipSeamV(u);

          // Oval distance around the lower-mouth & chin articulating block
          const jdu = (u - 0.502) / 0.088;
          const jdv = (v - 0.556) / 0.056;
          const jawRadial = Math.sqrt(jdu * jdu + jdv * jdv);

          // Tight oval mouth cutout directly under the upper lip so oral cavity shows cleanly
          const mdu = (u - 0.502) / 0.064;
          const mdv = (v - 0.584) / 0.025;
          const mouthRadial = Math.sqrt(mdu * mdu + mdv * mdv);

          // Keep pixel in jawTexture if inside jaw ellipse AND at or below the lip seam
          if (v <= seamV + 0.002 && jawRadial < 1.0) {
            const topFeather =
              v > seamV - 0.0025
                ? Math.max(0, Math.min(1, (seamV + 0.002 - v) / 0.0045))
                : 1;
            const sideFeather =
              jawRadial > 0.65
                ? Math.max(0, Math.min(1, (1 - jawRadial) / 0.35))
                : 1;
            const alphaMult = topFeather * sideFeather;

            jawData[p] = data[p];
            jawData[p + 1] = data[p + 1];
            jawData[p + 2] = data[p + 2];
            jawData[p + 3] = Math.round(origA * alphaMult);
          }

          // In upperData, fade out the inner oral opening below lip seam so interior teeth/cavity show
          if (v < seamV + 0.001 && mouthRadial < 1.0 && u >= 0.436 && u <= 0.566) {
            const seamFeather =
              v > seamV - 0.003
                ? Math.max(0, Math.min(1, (v - (seamV - 0.003)) / 0.004))
                : 0;
            const edgeFeather =
              mouthRadial > 0.68
                ? Math.max(0, Math.min(1, (mouthRadial - 0.68) / 0.32))
                : 0;
            const keepRatio = Math.max(seamFeather, edgeFeather);
            upperData[p + 3] = Math.round(origA * keepRatio);
          }
        }
      }

      const upperImgData = new ImageData(upperData, w, h);
      ctx.putImageData(upperImgData, 0, 0);
      const upperTexture = new THREE.CanvasTexture(canvas);
      upperTexture.colorSpace = THREE.SRGBColorSpace;
      upperTexture.minFilter = THREE.LinearFilter;
      upperTexture.magFilter = THREE.LinearFilter;
      upperTexture.needsUpdate = true;

      const jawCanvas = document.createElement("canvas");
      jawCanvas.width = w;
      jawCanvas.height = h;
      const jawCtx = jawCanvas.getContext("2d");
      if (jawCtx) {
        jawCtx.putImageData(new ImageData(jawData, w, h), 0, 0);
      }
      const jawTexture = new THREE.CanvasTexture(jawCanvas);
      jawTexture.colorSpace = THREE.SRGBColorSpace;
      jawTexture.minFilter = THREE.LinearFilter;
      jawTexture.magFilter = THREE.LinearFilter;
      jawTexture.needsUpdate = true;

      resolve({
        upperTexture,
        jawTexture,
        mouthInteriorTexture: buildMouthInteriorTexture(),
        eyelidTexture: buildEyelidTexture(),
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
  enableTalkingRig?: boolean;
  speechEnvelopeUrl?: string;
  speechTimeRef?: React.MutableRefObject<number>;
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
  enableTalkingRig = false,
  speechEnvelopeUrl,
  speechTimeRef,
}: Portrait3DFigureProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const jawGroupRef = useRef<THREE.Group | null>(null);
  const leftLidRef = useRef<THREE.Mesh | null>(null);
  const rightLidRef = useRef<THREE.Mesh | null>(null);

  const mainMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const jawMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const mouthMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const leftLidMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const rightLidMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const shadowMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const rimPlaneMatRef = useRef<THREE.MeshBasicMaterial | null>(null);

  const [portrait, setPortrait] = useState<ProcessedPortrait | null>(null);
  const envelopeRef = useRef<DecodedEnvelope | null>(null);

  useEffect(() => {
    let active = true;
    let built: ProcessedPortrait | null = null;

    buildCutoutPortraitTextures(src, enableTalkingRig)
      .then((res) => {
        if (!active) {
          res.upperTexture.dispose();
          res.jawTexture?.dispose();
          res.mouthInteriorTexture?.dispose();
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
      built?.upperTexture.dispose();
      built?.jawTexture?.dispose();
      built?.mouthInteriorTexture?.dispose();
      built?.eyelidTexture?.dispose();
    };
  }, [src, enableTalkingRig]);

  useEffect(() => {
    if (!enableTalkingRig || !speechEnvelopeUrl) {
      envelopeRef.current = null;
      return;
    }
    let active = true;
    loadSpeechEnvelope(speechEnvelopeUrl).then((env) => {
      if (active) envelopeRef.current = env;
    });
    return () => {
      active = false;
    };
  }, [enableTalkingRig, speechEnvelopeUrl]);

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
    if (jawMatRef.current) jawMatRef.current.opacity = op;
    if (shadowMatRef.current) shadowMatRef.current.opacity = shadowOpacity * op;
    if (rimPlaneMatRef.current) rimPlaneMatRef.current.opacity = 0.12 * op;

    // Sample synced speech lip-sync envelope (jaw aperture & mouth shaping)
    let jawOpen = 0;
    let mouthRound = 0;
    let mouthWide = 0;
    if (enableTalkingRig && speechTimeRef) {
      const env = envelopeRef.current;
      const speechT = speechTimeRef.current;
      if (env) {
        const sample = sampleSpeechEnvelope(env, speechT);
        jawOpen = sample.jawOpen;
        mouthRound = sample.mouthRound;
        mouthWide = sample.mouthWide;
      } else if (speechT >= 0 && speechT <= 3.5) {
        // Light syllable pulse only before audio buffer finishes decoding
        jawOpen = Math.max(0, Math.sin(speechT * 13.5) * 0.45 + 0.32);
      }
    }

    if (jawGroupRef.current && enableTalkingRig) {
      const dropY = -jawOpen * height * 0.024;
      const pushZ = jawOpen * 0.016;
      const squeezeX = 1 - mouthRound * 0.055 + mouthWide * 0.035;
      jawGroupRef.current.position.set(0, dropY, pushZ);
      jawGroupRef.current.scale.set(squeezeX, 1 + jawOpen * 0.018, 1);
      jawGroupRef.current.rotation.x = jawOpen * 0.045;
    }

    if (mouthMatRef.current && enableTalkingRig) {
      mouthMatRef.current.opacity = Math.min(1, jawOpen * 2.2) * op;
    }

    // Natural eye blinking every ~3.3s
    let blinkFactor = 0;
    if (enableTalkingRig && motionEnabled) {
      const cycle = t % 3.35;
      if (cycle > 3.18) {
        const phase = (cycle - 3.18) / 0.17;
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
      const speechNod = jawOpen * 0.032 + Math.sin(t * 2.1) * jawOpen * 0.022;
      const speechTilt = Math.sin(t * 1.4) * jawOpen * 0.035;
      grp.rotation.y =
        state.pointer.x * 0.13 * parallaxStrength +
        Math.sin(t * 0.55) * 0.032 +
        speechTilt;
      grp.rotation.x =
        -state.pointer.y * 0.075 * parallaxStrength +
        Math.cos(t * 0.45) * 0.015 +
        speechNod;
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

  const mouthPosX = (MOUTH_CENTER_UV.u - 0.5) * width;
  const mouthPosY = (MOUTH_CENTER_UV.v - 0.5) * height;

  const leftEyeX = (LEFT_EYE_UV.u - 0.5) * width;
  const leftEyeTopY = (LEFT_EYE_UV.vTop - 0.5) * height;
  const eyeH = (LEFT_EYE_UV.vTop - LEFT_EYE_UV.vBottom) * height;
  const eyeW = LEFT_EYE_UV.width * width;

  const rightEyeX = (RIGHT_EYE_UV.u - 0.5) * width;
  const rightEyeTopY = (RIGHT_EYE_UV.vTop - 0.5) * height;

  // Approximate relief forward Z offset at face center (~nx=0, ny=0.35..0.4 -> ~0.31)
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
          map={portrait.upperTexture}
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
          map={portrait.upperTexture}
          color="#7dd3fc"
          transparent
          alphaTest={0.1}
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Recessed Oral Cavity + Upper Teeth Interior (revealed cleanly during speech) */}
      {enableTalkingRig && portrait.mouthInteriorTexture && (
        <mesh position={[mouthPosX, mouthPosY, faceSurfaceZ - 0.018]}>
          <planeGeometry args={[width * 0.145, height * 0.052]} />
          <meshBasicMaterial
            ref={mouthMatRef}
            map={portrait.mouthInteriorTexture}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Primary Upper Head, Torso & Jacket Sculpted Relief Mesh */}
      <mesh geometry={reliefGeo} castShadow receiveShadow>
        <meshStandardMaterial
          ref={mainMatRef}
          map={portrait.upperTexture}
          transparent
          alphaTest={0.08}
          roughness={0.58}
          metalness={0.04}
          envMapIntensity={0.65}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Articulated Lower Lip & Chin Jaw Group */}
      {enableTalkingRig && portrait.jawTexture && (
        <group ref={jawGroupRef} position={[0, 0, 0.004]}>
          <mesh geometry={reliefGeo}>
            <meshStandardMaterial
              ref={jawMatRef}
              map={portrait.jawTexture}
              transparent
              alphaTest={0.06}
              roughness={0.58}
              metalness={0.04}
              envMapIntensity={0.65}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}

      {/* Natural Eyelid Blink Overlays */}
      {enableTalkingRig && portrait.eyelidTexture && (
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
