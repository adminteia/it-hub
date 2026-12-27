"use client";

import Link from "next/link";
import { PATHS, getPathBySlug } from "@/data/paths";
import { getRoadmapBySlug } from "@/data/roadmaps";
import { useQuizResult } from "@/lib/quizProgress";
import { completedCount, useRoadmapProgress } from "@/lib/roadmapProgress";

export default function MyRoadmapClient() {
  const result = useQuizResult();
  const progress = useRoadmapProgress();
  const matched = result ? getPathBySlug(result.matchedPath) : undefined;
  const matchedRoadmap = result ? getRoadmapBySlug(result.matchedPath) : undefined;

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-heading text-3xl font-bold">My Roadmap</h1>
      <p className="mt-2 text-sm font-medium text-muted">
        Every path is free. Take the quiz, or pick any of the nine roadmaps.
      </p>

      {matched && matchedRoadmap ? (
        <section className="mt-6 rounded-[28px] bg-coral p-5 text-[#14151a]">
          <p className="text-xs font-bold uppercase tracking-wide" style={{ color: "#2a1a16" }}>
            Quiz match
          </p>
          <h2 className="mt-1 font-heading text-2xl font-bold">{matched.name}</h2>
          <p className="mt-1 text-sm font-semibold opacity-80">
            {completedCount(matched.slug, progress)} of {matchedRoadmap.steps.length}{" "}
            milestones checked
          </p>
          <Link
            href={`/roadmap/${matched.slug}`}
            className="mt-4 inline-flex rounded-full bg-[#14151a] px-4 py-2 text-sm font-bold text-white"
          >
            Open {matched.name} roadmap
          </Link>
        </section>
      ) : (
        <section className="tile-card mt-6 p-5">
          <h2 className="font-heading text-xl font-bold">No quiz match yet</h2>
          <p className="mt-2 text-sm font-medium text-muted">
            Take the 2-minute quiz for a free recommendation, or open any path
            below.
          </p>
          <Link
            href="/quiz"
            className="mt-4 inline-flex rounded-full bg-coral px-4 py-2 text-sm font-bold text-[#14151a]"
          >
            Take the quiz
          </Link>
        </section>
      )}

      <section className="mt-8">
        <h2 className="font-heading text-xl font-bold">All 9 free roadmaps</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {PATHS.map((path) => (
            <Link key={path.slug} href={`/roadmap/${path.slug}`} className="tile-card p-4">
              <h3 className="font-heading font-bold">{path.name}</h3>
              <p className="mt-1 text-sm font-medium text-muted">{path.tagline}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
