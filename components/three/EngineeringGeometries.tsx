"use client";

import React, { useMemo } from "react";
import * as THREE from "three";

interface SpurGearProps {
  teeth?: number;
  outerRadius?: number;
  innerRadius?: number;
  depth?: number;
  color?: string;
  metalness?: number;
  roughness?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  wireframe?: boolean;
}

/**
 * Procedural extruded spur gear geometry for mechanical & automotive assemblies.
 */
export function SpurGear({
  teeth = 16,
  outerRadius = 1.2,
  innerRadius = 0.35,
  depth = 0.28,
  color = "#94a3b8",
  metalness = 0.88,
  roughness = 0.24,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  wireframe = false,
}: SpurGearProps) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    const rootRadius = outerRadius * 0.84;
    const step = (Math.PI * 2) / teeth;

    for (let i = 0; i < teeth; i++) {
      const base = i * step;
      const a0 = base;
      const a1 = base + step * 0.2;
      const a2 = base + step * 0.32;
      const a3 = base + step * 0.56;
      const a4 = base + step * 0.68;

      const p0x = Math.cos(a0) * rootRadius;
      const p0y = Math.sin(a0) * rootRadius;
      if (i === 0) shape.moveTo(p0x, p0y);
      else shape.lineTo(p0x, p0y);

      shape.lineTo(Math.cos(a1) * rootRadius, Math.sin(a1) * rootRadius);
      shape.lineTo(Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius);
      shape.lineTo(Math.cos(a3) * outerRadius, Math.sin(a3) * outerRadius);
      shape.lineTo(Math.cos(a4) * rootRadius, Math.sin(a4) * rootRadius);
    }
    shape.closePath();

    const hole = new THREE.Path();
    hole.absarc(0, 0, innerRadius, 0, Math.PI * 2, true);
    shape.holes.push(hole);

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    geom.center();
    return geom;
  }, [teeth, outerRadius, innerRadius, depth]);

  return (
    <mesh geometry={geometry} position={position} rotation={rotation}>
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
        wireframe={wireframe}
      />
    </mesh>
  );
}
