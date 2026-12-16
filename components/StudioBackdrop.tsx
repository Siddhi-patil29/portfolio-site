"use client";

import dynamic from "next/dynamic";

const PrecisionGearCanvas = dynamic(
  () => import("./three/PrecisionGearCanvas"),
  { ssr: false }
);

export default function StudioBackdrop() {
  return <PrecisionGearCanvas />;
}
