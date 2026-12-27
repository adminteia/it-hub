import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowRelay from "@/components/ArrowRelay";
import RoadmapChecklist from "@/components/RoadmapChecklist";
import { getPathBySlug, isPathSlug, PATHS } from "@/data/paths";
import { getRoadmapBySlug } from "@/data/roadmaps";
import { getLessonBySlug } from "@/data/lessons";

export const dynamicParams = false;

export function generateStaticParams() {
  return PATHS.map((path) => ({ slug: path.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const path = getPathBySlug(slug);
  if (!path) return { title: "Roadmap not found" };
  return {
    title: `${path.name} roadmap`,
    description: path.summary,
  };
}

export default async function RoadmapDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isPathSlug(slug)) notFound();

  const path = getPathBySlug(slug);
  const roadmap = getRoadmapBySlug(slug);
  if (!path || !roadmap) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <p className="text-sm font-bold text-coral">Free roadmap</p>
      <h1 className="mt-2 font-heading text-3xl font-bold">{path.name}</h1>
      <p className="mt-2 text-sm font-medium text-muted">{roadmap.overview}</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="tile-card p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">Timeline</p>
          <p className="mt-1 text-sm font-bold">{roadmap.timeline}</p>
        </div>
        <div className="tile-card p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">
            Entry pay range
          </p>
          <p className="mt-1 text-sm font-bold">{roadmap.payRange}</p>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="font-heading text-xl font-bold">Milestones</h2>
        <p className="mt-1 text-sm font-medium text-muted">
          Checkboxes save in this browser. No login required.
        </p>
        <div className="mt-4">
          <RoadmapChecklist slug={path.slug} steps={roadmap.steps} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-heading text-xl font-bold">Starter certifications</h2>
        <div className="mt-3 grid gap-3">
          {roadmap.certifications.map((cert) => (
            <div key={cert.name} className="tile-card p-4">
              <h3 className="font-heading font-bold">{cert.name}</h3>
              <p className="mt-1 text-sm font-medium text-muted">{cert.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-heading text-xl font-bold">Learn for this path</h2>
        <div className="mt-3 grid gap-3">
          {roadmap.lessonSlugs.map((lessonSlug) => {
            const lesson = getLessonBySlug(lessonSlug);
            if (!lesson) return null;
            return (
              <Link
                key={lesson.slug}
                href={`/lessons/${lesson.slug}`}
                className="tile-card p-4"
              >
                <h3 className="font-heading font-bold">{lesson.title}</h3>
                <p className="mt-1 text-sm font-medium text-muted">{lesson.summary}</p>
              </Link>
            );
          })}
        </div>
        <Link
          href={`/learn?path=${path.slug}`}
          className="pen-link arrow-relay-host mt-4 inline-flex items-center gap-1 text-sm font-bold text-coral"
        >
          More {path.name} lessons, practice, and resources
          <ArrowRelay />
        </Link>
      </section>
    </div>
  );
}
