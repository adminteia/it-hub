"use client";

import Link from "next/link";
import ArrowRelay from "@/components/ArrowRelay";
import { getPathBySlug } from "@/data/paths";
import { getRoadmapBySlug } from "@/data/roadmaps";
import { useQuizResult } from "@/lib/quizProgress";
import { completedCount, useRoadmapProgress } from "@/lib/roadmapProgress";

export default function HomeHero() {
  const result = useQuizResult();
  const progress = useRoadmapProgress();

  if (!result) {
    return (
      <Link href="/quiz" className="hero-cta arrow-relay-host">
        <span>
          <span className="block font-heading text-[1.35rem] font-bold leading-tight sm:text-2xl">
            Take the 2-minute quiz
          </span>
          <span className="mt-1 block text-sm font-semibold opacity-80">
            We will match your background to a path, certs, time, and pay.
          </span>
        </span>
        <span className="hero-arrow">
          <ArrowRelay />
        </span>
      </Link>
    );
  }

  const path = getPathBySlug(result.matchedPath);
  const roadmap = getRoadmapBySlug(result.matchedPath);
  if (!path || !roadmap) return null;

  const done = completedCount(path.slug, progress);
  const total = roadmap.steps.length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  const nextStep =
    roadmap.steps.find((step) => !(progress[path.slug] ?? []).includes(step.id)) ??
    roadmap.steps[roadmap.steps.length - 1];

  return (
    <section className="hero-cta hero-cta-static">
      <p className="text-xs font-bold uppercase tracking-wide" style={{ color: "#2a1a16" }}>
        Your matched path
      </p>
      <h2 className="mt-1 font-heading text-2xl font-bold">{path.name}</h2>
      <div className="hero-progress-block mt-3">
        <div className="flex items-center justify-between gap-3 text-xs font-bold">
          <span>
            {done} of {total} milestones checked
          </span>
          <span>{percent}%</span>
        </div>
        <div
          className="hero-progress mt-2"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={done}
          aria-label={`${path.name} roadmap progress`}
        >
          <span style={{ width: `${percent}%` }} />
        </div>
        <p className="mt-2 text-sm font-semibold opacity-80">Next: {nextStep.title}</p>
      </div>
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
