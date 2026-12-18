import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolio } from "@/data/portfolio";
import ProjectDetailClient from "@/components/ProjectDetailClient";

export function generateStaticParams() {
  return portfolio.projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolio.projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.subtitle,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = portfolio.projects.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = portfolio.projects[idx];
  const prev = idx > 0 ? portfolio.projects[idx - 1] : undefined;
  const next =
    idx < portfolio.projects.length - 1
      ? portfolio.projects[idx + 1]
      : undefined;

  return (
    <ProjectDetailClient
      project={project}
      prevProject={prev ? { slug: prev.slug, title: prev.title } : undefined}
      nextProject={next ? { slug: next.slug, title: next.title } : undefined}
    />
  );
}
