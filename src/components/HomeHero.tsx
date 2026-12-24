"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { PathCover } from "@/components/PathArt";
import { CORE_PATHS, getPathBySlug } from "@/data/paths";
import { getRoadmapBySlug } from "@/data/roadmaps";
import { useQuizResult } from "@/lib/quizProgress";
import { completedCount, useRoadmapProgress } from "@/lib/roadmapProgress";

const MotionLink = motion.create(Link);

/* Three little path covers fanned out like a hand of cards. */
function CoverFan() {
  const reduce = useReducedMotion();
  const fan = [
    { path: CORE_PATHS[1], rotate: -14, x: -34, y: 8, delay: 0.25 },
    { path: CORE_PATHS[3], rotate: 12, x: 34, y: 10, delay: 0.35 },
    { path: CORE_PATHS[0], rotate: -2, x: 0, y: -4, delay: 0.45 },
  ];
  return (
    <div
      className="relative h-[112px] w-[120px] shrink-0 sm:h-[132px] sm:w-[150px]"
      aria-hidden="true"
    >
      {fan.map(({ path, rotate, x, y, delay }, i) => (
        <motion.div
          key={path.slug}
          className="absolute left-1/2 top-1/2 w-[70px] sm:w-[84px]"
          style={{ marginLeft: -35, marginTop: -40 }}
          initial={{ opacity: 0, rotate: 0, x: 0, y: 30, scale: 0.8 }}
          animate={
            reduce
              ? { opacity: 1, rotate, x, y, scale: 1 }
              : {
                  opacity: 1,
                  rotate: [rotate, rotate + (i % 2 ? 2 : -2), rotate],
                  x,
                  y: [y, y - 5, y],
                  scale: 1,
                }
          }
          transition={{
            opacity: { delay, duration: 0.4 },
            scale: { delay, type: "spring", stiffness: 260, damping: 18 },
            x: { delay, type: "spring", stiffness: 260, damping: 18 },
            rotate: reduce
              ? { delay, duration: 0.5 }
              : {
                  delay: delay + 0.6,
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
            y: reduce
              ? { delay, duration: 0.5 }
              : {
                  delay: delay + 0.6,
                  duration: 3.5 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
          }}
        >
          <PathCover
            path={path}
            showTitle={false}
            className="shadow-[0_12px_28px_-8px_rgba(0,0,0,0.55)] ring-2 ring-[#14151a]/10"
          />
        </motion.div>
      ))}
    </div>
  );
}

export default function HomeHero() {
  const result = useQuizResult();
  const progress = useRoadmapProgress();

  if (!result) {
    return (
      <MotionLink
        href="/quiz"
        className="relative flex items-center justify-between gap-3 overflow-hidden rounded-[28px] bg-coral py-5 pl-5 pr-3 text-[#14151a] shadow-[var(--shadow)]"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 26 }}
      >
        <span
          className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full opacity-40 blur-2xl"
          style={{
            background: "radial-gradient(circle, #ffd2c6 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />
        <span className="relative">
          <span className="block text-[11px] font-bold uppercase tracking-[0.16em] opacity-70">
            Start here
          </span>
          <span className="mt-1 block font-heading text-[1.45rem] font-bold leading-[1.1] sm:text-[1.9rem]">
            Take the
            <br />
            2-minute quiz
          </span>
          <span className="mt-2 block text-sm font-semibold opacity-80">
            Your path, certs, time and pay.
          </span>
          <span
            className="mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold"
            style={{
              background: "var(--hero-arrow-bg)",
              color: "var(--hero-arrow-fg)",
            }}
          >
            Let&apos;s go <span aria-hidden="true">→</span>
          </span>
        </span>
        <CoverFan />
      </MotionLink>
    );
  }

  const path = getPathBySlug(result.matchedPath);
  const roadmap = getRoadmapBySlug(result.matchedPath);
  if (!path || !roadmap) return null;

  const done = completedCount(path.slug, progress);
  const total = roadmap.steps.length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const nextStep =
    roadmap.steps.find(
      (step) => !(progress[path.slug] ?? []).includes(step.id),
    ) ?? roadmap.steps[roadmap.steps.length - 1];

  return (
    <section className="flex gap-4 overflow-hidden rounded-[28px] bg-coral p-4 text-[#14151a] shadow-[var(--shadow)] sm:p-5">
      <motion.div
        className="w-[92px] shrink-0 sm:w-[120px]"
        initial={{ rotate: -6, scale: 0.9, opacity: 0 }}
        animate={{ rotate: -3, scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 220,
          damping: 16,
          delay: 0.15,
        }}
      >
        <PathCover
          path={path}
          showTitle={false}
          className="shadow-[0_12px_28px_-8px_rgba(0,0,0,0.5)]"
        />
      </motion.div>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] opacity-70">
          Your path
        </p>
        <h2 className="mt-0.5 font-heading text-xl font-bold leading-tight sm:text-2xl">
          {path.name}
        </h2>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-[#14151a]/15"
          aria-hidden="true"
        >
          <motion.div
            className="h-full rounded-full bg-[#14151a]"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          />
        </div>
        <p className="mt-1.5 text-xs font-semibold opacity-80 sm:text-sm">
          {done} of {total} milestones · Next: {nextStep.title}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Link
            href={`/roadmap/${path.slug}`}
            className="rounded-full bg-[#14151a] px-4 py-2 text-sm font-bold text-white"
          >
            Open roadmap
          </Link>
          <Link
            href="/quiz"
            className="text-sm font-bold underline underline-offset-4"
          >
            Retake quiz
          </Link>
        </div>
      </div>
    </section>
  );
}
