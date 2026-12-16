"use client";

import dynamic from "next/dynamic";
import React from "react";
import type { FeaturedProject, SkillSpecimen } from "@/data/portfolio";

const ViewportSkeleton = ({ label }: { label: string }) => (
  <div className="w-full h-full flex flex-col items-center justify-center rounded-2xl bg-[#0c111a] border border-slate-700/40 bg-blueprint-grid p-6">
    <div className="w-12 h-12 rounded-full border-2 border-dashed border-sky-400/50 animate-spin mb-3" />
    <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
      {label}
    </span>
  </div>
);

const SceneCanvas = dynamic(() => import("./SceneCanvas"), {
  ssr: false,
  loading: () => <ViewportSkeleton label="Initializing 3D Viewport" />,
});

const HeroAssembly3D = dynamic(() => import("./HeroAssembly3D"), { ssr: false });
const AboutExploded3D = dynamic(() => import("./AboutExploded3D"), { ssr: false });
const SkillWorkshop3D = dynamic(() => import("./SkillWorkshop3D"), { ssr: false });
const ProjectScene3D = dynamic(() => import("./ProjectScene3D"), { ssr: false });
const CricketStadium3D = dynamic(() => import("./CricketStadium3D"), { ssr: false });
const LeadershipStage3D = dynamic(
  () => import("./DomainScenes3D").then((m) => m.LeadershipStage3D),
  { ssr: false }
);
const CertificationsWall3D = dynamic(
  () => import("./DomainScenes3D").then((m) => m.CertificationsWall3D),
  { ssr: false }
);
const EducationBlueprint3D = dynamic(
  () => import("./DomainScenes3D").then((m) => m.EducationBlueprint3D),
  { ssr: false }
);
const ExperienceWorkstation3D = dynamic(
  () => import("./DomainScenes3D").then((m) => m.ExperienceWorkstation3D),
  { ssr: false }
);
const ContactGears3D = dynamic(
  () => import("./DomainScenes3D").then((m) => m.ContactGears3D),
  { ssr: false }
);

export function HeroViewport() {
  return (
    <SceneCanvas
      cameraPosition={[0, 0.3, 5.1]}
      fov={42}
      fallbackLabel="3D Gear & Turbine Assembly"
    >
      <HeroAssembly3D />
    </SceneCanvas>
  );
}

export function AboutViewport({ explosionFactor }: { explosionFactor: number }) {
  return (
    <SceneCanvas
      cameraPosition={[0, 0.4, 5.2]}
      fov={42}
      fallbackLabel="3D Exploded Mechanical Blueprint"
    >
      <AboutExploded3D explosionFactor={explosionFactor} />
    </SceneCanvas>
  );
}

export function SkillViewport({
  activeSkillId,
}: {
  activeSkillId: SkillSpecimen["id"];
}) {
  return (
    <SceneCanvas
      cameraPosition={[0, 0.8, 4.3]}
      fov={40}
      fallbackLabel="3D Engineering Workshop"
    >
      <SkillWorkshop3D activeSkillId={activeSkillId} />
    </SceneCanvas>
  );
}

export function ProjectViewport({
  projectId,
}: {
  projectId: FeaturedProject["id"];
}) {
  return (
    <SceneCanvas
      cameraPosition={[0, 0.9, 4.8]}
      fov={42}
      fallbackLabel="3D Engineering Project Showcase"
    >
      <ProjectScene3D projectId={projectId} />
    </SceneCanvas>
  );
}

export function CricketViewport({ lightsBoost }: { lightsBoost: number }) {
  return (
    <SceneCanvas
      cameraPosition={[0, 1.85, 5.2]}
      fov={42}
      accentColor="#fde047"
      fallbackLabel="3D Cricket Stadium"
    >
      <CricketStadium3D lightsBoost={lightsBoost} />
    </SceneCanvas>
  );
}

export function LeadershipViewport() {
  return (
    <SceneCanvas
      cameraPosition={[0, 1.1, 4.6]}
      fov={42}
      fallbackLabel="3D ISHRAE Conference Stage"
    >
      <LeadershipStage3D />
    </SceneCanvas>
  );
}

export function CertificationsViewport({
  activeIndex,
}: {
  activeIndex: number;
}) {
  return (
    <SceneCanvas
      cameraPosition={[0, 0.35, 4.5]}
      fov={42}
      fallbackLabel="3D Certificate Vault"
    >
      <CertificationsWall3D activeIndex={activeIndex} />
    </SceneCanvas>
  );
}

export function EducationViewport() {
  return (
    <SceneCanvas
      cameraPosition={[0, 0.8, 4.2]}
      fov={42}
      fallbackLabel="3D Blueprint Drafting Grid"
    >
      <EducationBlueprint3D />
    </SceneCanvas>
  );
}

export function ExperienceViewport() {
  return (
    <SceneCanvas
      cameraPosition={[0, 0.9, 4.3]}
      fov={42}
      fallbackLabel="3D Industrial CAD Workstation"
    >
      <ExperienceWorkstation3D />
    </SceneCanvas>
  );
}

export function ContactViewport() {
  return (
    <SceneCanvas
      cameraPosition={[0, 0.25, 4.8]}
      fov={42}
      fallbackLabel="3D Collaborative Gear Assembly"
    >
      <ContactGears3D />
    </SceneCanvas>
  );
}
