"use client";

import Link from "next/link";
import { getPathBySlug } from "@/data/paths";
import { getRoadmapBySlug } from "@/data/roadmaps";
import { useQuizResult } from "@/lib/quizProgress";
import { completedCount, useRoadmapProgress } from "@/lib/roadmapProgress";

export default function HomeHero() {
  const result = useQuizResult();
  const progress = useRoadmapProgress();

  if (!result) {
    return (
      <Link
        href="/quiz"
        className="flex items-center justify-between gap-4 rounded-[28px] bg-coral px-5 py-5 text-[#14151a] shadow-[var(--shadow)]"
      >
        <span>
          <span className="block font-heading text-[1.35rem] font-bold leading-tight sm:text-2xl">
            Take the 2-minute quiz
          </span>
          <span className="mt-1 block text-sm font-semibold opacity-80">
            Your path, certs, time and pay.
          </span>
        </span>
        <span
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
          style={{ background: "var(--hero-arrow-bg)", color: "var(--hero-arrow-fg)" }}
          aria-hidden="true"
        >
          →
        </span>
      </Link>
    );
  }

  const path = getPathBySlug(result.matchedPath);
  const roadmap = getRoadmapBySlug(result.matchedPath);
  if (!path || !roadmap) return null;

  const done = completedCount(path.slug, progress);
  const total = roadmap.steps.length;
  const nextStep =
    roadmap.steps.find((step) => !(progress[path.slug] ?? []).includes(step.id)) ??
    roadmap.steps[roadmap.steps.length - 1];

  return (
    <section className="rounded-[28px] bg-coral px-5 py-5 text-[#14151a] shadow-[var(--shadow)]">
      <p className="text-xs font-bold uppercase tracking-wide" style={{ color: "#2a1a16" }}>
        Your matched path
      </p>
      <h2 className="mt-1 font-heading text-2xl font-bold">{path.name}</h2>
      <p className="mt-1 text-sm font-semibold opacity-80">
        {done} of {total} milestones checked · Next: {nextStep.title}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link
          href={`/roadmap/${path.slug}`}
          className="rounded-full bg-[#14151a] px-4 py-2 text-sm font-bold text-white"
        >
          Open full roadmap
        </Link>
        <Link href="/quiz" className="text-sm font-bold underline underline-offset-4">
          Retake quiz
        </Link>
      </div>
    </section>
  );
}
