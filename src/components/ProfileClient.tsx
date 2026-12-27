"use client";

import Link from "next/link";
import ArrowRelay from "@/components/ArrowRelay";
import ThemeToggle from "@/components/ThemeToggle";
import { getPathBySlug } from "@/data/paths";
import { getRoadmapBySlug } from "@/data/roadmaps";
import { useCompletedLessons } from "@/lib/lessonProgress";
import { useQuizResult } from "@/lib/quizProgress";
import { completedCount, useRoadmapProgress } from "@/lib/roadmapProgress";
import { clearLocalSession, useLocalSession } from "@/lib/session";

export default function ProfileClient() {
  const session = useLocalSession();
  const result = useQuizResult();
  const progress = useRoadmapProgress();
  const completedLessons = useCompletedLessons();
  const path = result ? getPathBySlug(result.matchedPath) : undefined;
  const roadmap = result ? getRoadmapBySlug(result.matchedPath) : undefined;

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-heading text-3xl font-bold">Profile</h1>
      <p className="mt-2 text-sm font-medium text-muted">
        Every path, quiz result, and roadmap is free. Login is optional.
      </p>

      <section className="tile-card mt-6 p-5">
        <h2 className="font-heading text-lg font-bold">Account</h2>
        {session ? (
          <>
            <p className="mt-2 text-sm font-medium text-muted">
              Signed in on this device as {session.email}
            </p>
            <button
              type="button"
              onClick={() => clearLocalSession()}
              className="mt-3 text-sm font-bold text-coral"
            >
              Sign out
            </button>
          </>
        ) : (
          <>
            <p className="mt-2 text-sm font-medium text-muted">
              You can use nxthop without an account. Log in with email when you
              want a simple profile on this device.
            </p>
            <Link
              href="/login"
              className="mt-3 inline-flex rounded-full bg-coral px-4 py-2 text-sm font-bold text-[#14151a]"
            >
              Log in
            </Link>
          </>
        )}
      </section>

      <section className="tile-card mt-4 p-5">
        <h2 className="font-heading text-lg font-bold">Quiz match</h2>
        {path && roadmap ? (
          <>
            <p className="mt-2 text-sm font-medium text-muted">
              {path.name} · {completedCount(path.slug, progress)} of{" "}
              {roadmap.steps.length} milestones checked
            </p>
            <Link
              href={`/roadmap/${path.slug}`}
              className="pen-link arrow-relay-host mt-3 inline-flex items-center gap-1 text-sm font-bold text-coral"
            >
              Open roadmap
              <ArrowRelay />
            </Link>
          </>
        ) : (
          <p className="mt-2 text-sm font-medium text-muted">
            No quiz result yet.{" "}
            <Link href="/quiz" className="pen-link font-bold text-coral">
              Take the 2-minute quiz
            </Link>
          </p>
        )}
      </section>

      <section className="tile-card mt-4 p-5">
        <h2 className="font-heading text-lg font-bold">Completed lessons</h2>
        <p className="mt-2 text-sm font-medium text-muted">
          {completedLessons.length} lesson
          {completedLessons.length === 1 ? "" : "s"} marked complete in this
          browser.
        </p>
        <Link href="/learn" className="pen-link arrow-relay-host mt-3 inline-flex items-center gap-1 text-sm font-bold text-coral">
          Go to Learn
          <ArrowRelay />
        </Link>
      </section>

      <section className="tile-card mt-4 flex items-center justify-between p-5">
        <div>
          <h2 className="font-heading text-lg font-bold">Appearance</h2>
          <p className="mt-1 text-sm font-medium text-muted">
            Dark mode is the default. Your choice stays in this browser.
          </p>
        </div>
        <ThemeToggle />
      </section>

      <section className="tile-card mt-4 p-5">
        <h2 className="font-heading text-lg font-bold">Portfolio Builder</h2>
        <p className="mt-2 text-sm font-medium text-muted">
          Grade a first-job portfolio, download the site, or publish it on
          nxthop.
        </p>
        <Link
          href="/portfolio-builder"
          className="pen-link arrow-relay-host mt-3 inline-flex items-center gap-1 text-sm font-bold text-coral"
        >
          Open Portfolio Builder
          <ArrowRelay />
        </Link>
      </section>

      <section className="tile-card mt-4 p-5">
        <h2 className="font-heading text-lg font-bold">Coming soon</h2>
        <p className="mt-2 text-sm font-medium text-muted">
          Paid membership tools are not required for any path or roadmap.
        </p>
        <ul className="mt-3 grid gap-2 text-sm font-bold">
          <li className="rounded-2xl bg-[var(--surface-muted)] px-3 py-2">
            Tailored Resume · Coming soon
          </li>
          <li className="rounded-2xl bg-[var(--surface-muted)] px-3 py-2">
            Interview Prep · Coming soon
          </li>
        </ul>
      </section>
    </div>
  );
}
