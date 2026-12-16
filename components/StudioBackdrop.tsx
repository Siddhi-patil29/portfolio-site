"use client";

import dynamic from "next/dynamic";

const AmbientStudioCanvas = dynamic(
  () => import("./three/AmbientStudioCanvas"),
  { ssr: false }
);

export default function StudioBackdrop() {
  return <AmbientStudioCanvas />;
}
