"use client";

import dynamic from "next/dynamic";

const MechanicalGearScene = dynamic(
  () => import("./three/MechanicalGearScene"),
  { ssr: false }
);

export default function StudioBackdrop() {
  return <MechanicalGearScene />;
}
