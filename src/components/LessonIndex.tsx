"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import ArrowRelay from "@/components/ArrowRelay";
import { LESSON_TRACKS, lessons } from "@/data/lessons";
import { useCompletedLessons } from "@/lib/lessonProgress";
import { LessonTrack } from "@/lib/types";

const TRACK_COLORS: Record<LessonTrack, string> = {
  Foundations: "var(--yellow)",
  "IT Support": "var(--blue)",
  Networking: "var(--coral)",
  "Cloud & Security": "var(--purple)",
  "Hidden Gems": "var(--pink)",
};

export default function LessonIndex() {
  const [track, setTrack] = useState<LessonTrack | "All">("All");
  const completed = useCompletedLessons();
  const completedSet = useMemo(() => new Set(completed), [completed]);

  const filtered = useMemo(() => {
    if (track === "All") return lessons;
    return lessons.filter((lesson) => lesson.track === track);
  }, [track]);

  const completedCount = lessons.filter((lesson) =>
    completedSet.has(lesson.slug),
  ).length;
  const progressPercent =
    lessons.length === 0
      ? 0
      : Math.round((completedCount / lessons.length) * 100);

  return (
    <div>
      <section
        aria-labelledby="lesson-progress-heading"
        className="doodle-card mb-8 p-5"
        style={{ background: "var(--surface)" }}
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="lesson-progress-heading"
              className="font-heading text-lg font-bold"
            >
              Your lesson progress
            </h2>
            <p className="mt-1 text-sm font-medium text-muted">
              {completedCount} of {lessons.length} lessons marked complete.
              Progress stays in this browser.
            </p>
          </div>
          <span
            className="doodle-pill on-accent px-3 py-1 text-xs font-bold"
            style={{ background: "var(--green)" }}
          >
            {progressPercent}%
          </span>
        </div>
        <div
          className="mt-4 h-3 overflow-hidden rounded-full border-2 border-border bg-surface-muted"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
          aria-label="Lesson completion"
        >
          <div
            className="h-full bg-green"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </section>

      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter lessons by track">
        {(["All", ...LESSON_TRACKS] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setTrack(option)}
            className={`doodle-pill px-3 py-1.5 text-xs font-bold transition-transform hover:-translate-y-0.5${
              track === option ? " on-accent" : ""
            }`}
            style={{
              background: track === option ? "var(--yellow)" : "var(--surface)",
            }}
            aria-pressed={track === option}
          >
            {option}
          </button>
        ))}
      </div>

      <p className="mb-4 text-sm font-bold text-muted">
        {filtered.length} lesson{filtered.length === 1 ? "" : "s"}
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        {filtered.map((lesson) => {
          const isComplete = completedSet.has(lesson.slug);
          return (
            <Link
              key={lesson.slug}
              href={`/lessons/${lesson.slug}`}
              className="doodle-card arrow-relay-host group flex flex-col justify-between p-5"
            >
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="doodle-pill on-accent px-2.5 py-1 text-xs font-bold"
                    style={{ background: TRACK_COLORS[lesson.track] }}
                  >
                    {lesson.track}
                  </span>
                  <span className="text-xs font-bold text-muted">
                    {lesson.readingMinutes} min read
                  </span>
                </div>
                <h3 className="font-heading font-bold">{lesson.title}</h3>
                <p className="mt-2 text-sm font-medium text-muted">
                  {lesson.summary}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span
                  className={`doodle-pill px-2.5 py-1 text-xs font-bold${
                    isComplete ? " on-accent" : ""
                  }`}
                  style={{
                    background: isComplete ? "var(--green)" : "var(--surface-muted)",
                  }}
                >
                  {isComplete ? "Complete" : "Not started"}
                </span>
                <span className="pen-link inline-flex items-center gap-1 text-sm font-bold">
                  Open lesson
                  <ArrowRelay />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
