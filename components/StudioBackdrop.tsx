"use client";

import dynamic from "next/dynamic";

const ContinuousAutomotiveCanvas = dynamic(
  () => import("./three/ContinuousAutomotiveCanvas"),
  { ssr: false }
);

export default function StudioBackdrop() {
  return <ContinuousAutomotiveCanvas />;
}
