"use client";

import React, { Component } from "react";
import * as THREE from "three";

export interface SpurGearSpec {
  teeth: number;
  pitchRadius: number;
  thickness: number;
  boreRadius: number;
  spokeCount: number;
  spokeInnerRadius: number;
  spokeOuterRadius: number;
}

/**
 * Generates an extruded, bevelled spur gear geometry with optional spoked weight-relief pockets.
 */
export function buildPrecisionSpurGearGeometry(
  spec: SpurGearSpec
): THREE.ExtrudeGeometry {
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

/**
 * Generates an outer precision bearing flange / architectural stator ring with radially pierced weight-reduction slots.
 */
export function buildPrecisionStatorRingGeometry(options: {
  outerRadius: number;
  innerRadius: number;
  thickness: number;
  slotCount?: number;
}): THREE.ExtrudeGeometry {
  const { outerRadius, innerRadius, thickness, slotCount = 12 } = options;

  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerRadius, 0, Math.PI * 2, false);

  const innerHole = new THREE.Path();
  innerHole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
  shape.holes.push(innerHole);

  const midInner = innerRadius + (outerRadius - innerRadius) * 0.28;
  const midOuter = outerRadius - (outerRadius - innerRadius) * 0.24;

  if (slotCount > 0 && midOuter > midInner + 0.08) {
    const slotSpan = (Math.PI * 2) / slotCount;
    const halfArc = slotSpan * 0.26;
    const segs = 6;

    for (let i = 0; i < slotCount; i++) {
      const center = i * slotSpan;
      const startA = center - halfArc;
      const endA = center + halfArc;
      const hole = new THREE.Path();

      hole.moveTo(Math.cos(startA) * midInner, Math.sin(startA) * midInner);
      for (let s = 1; s <= segs; s++) {
        const a = startA + ((endA - startA) * s) / segs;
        hole.lineTo(Math.cos(a) * midInner, Math.sin(a) * midInner);
      }
      for (let s = segs; s >= 0; s--) {
        const a = startA + ((endA - startA) * s) / segs;
        hole.lineTo(Math.cos(a) * midOuter, Math.sin(a) * midOuter);
      }
      hole.closePath();
      shape.holes.push(hole);
    }
  }

  const extrude = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.02,
    bevelSegments: 3,
    curveSegments: 36,
  });

  extrude.center();
  extrude.computeVertexNormals();
  return extrude;
}

export class WebGLErrorBoundary extends Component<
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

export function getWebGLSupported(): boolean {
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
