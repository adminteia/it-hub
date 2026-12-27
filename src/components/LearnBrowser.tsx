"use client";

import Link from "next/link";
import { useMemo } from "react";
import { HopPill, useHopBox } from "@/components/HopIndicator";
import PracticeQuestionCard from "@/components/PracticeQuestionCard";
import { lessons } from "@/data/lessons";
import {
  guidesForPath,
  questionsForPath,
  resourcesForPath,
} from "@/data/learn";
import { PATHS, isPathSlug, type PathSlug } from "@/data/paths";

export default function LearnBrowser({
  initialPath,
}: {
  initialPath: string | null;
}) {
  const selected: PathSlug | "all" =
    initialPath && isPathSlug(initialPath) ? initialPath : "all";
  const { rootRef, box } = useHopBox<HTMLDivElement>(selected);

  const filteredLessons = useMemo(() => {
    if (selected === "all") return lessons;
    return lessons.filter((lesson) => lesson.pathSlugs?.includes(selected));
  }, [selected]);

  const guides = guidesForPath(selected);
  const questions = questionsForPath(selected);
  const resources = resourcesForPath(selected);

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-heading text-3xl font-bold">Learn</h1>
      <p className="mt-2 text-sm font-medium text-muted">
        Bite-size lessons, cert study guides, practice questions, and a mix of
        free and sponsored training. Every path on nxthop is free.
      </p>

      <div
        ref={rootRef}
        className="hop-track hide-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1"
      >
        <HopPill box={box} />
        <Link
          href="/learn"
          data-hop="all"
          className="shrink-0 rounded-full px-3 py-1.5 text-xs font-bold"
          style={{
            background:
              selected === "all"
                ? box.ready
                  ? "transparent"
                  : "var(--coral)"
                : "var(--surface)",
            color: selected === "all" ? "#14151a" : "var(--foreground)",
          }}
        >
          All paths
        </Link>
        {PATHS.map((path) => {
          const active = selected === path.slug;
          return (
            <Link
              key={path.slug}
              href={`/learn?path=${path.slug}`}
              data-hop={path.slug}
              className="shrink-0 rounded-full px-3 py-1.5 text-xs font-bold"
              style={{
                background: active
                  ? box.ready
                    ? "transparent"
                    : "var(--coral)"
                  : "var(--surface)",
                color: active ? "#14151a" : "var(--foreground)",
              }}
            >
              {path.shortName}
            </Link>
          );
        })}
      </div>

      <section className="mt-8">
        <h2 className="font-heading text-xl font-bold">Bite-size lessons</h2>
        <div className="mt-3 grid gap-3">
          {filteredLessons.map((lesson) => (
            <Link
              key={lesson.slug}
              href={`/lessons/${lesson.slug}`}
              className="tile-card p-4"
            >
              <p className="text-xs font-bold text-muted">
                {lesson.readingMinutes} min · {lesson.track}
              </p>
              <h3 className="mt-1 font-heading font-bold">{lesson.title}</h3>
              <p className="mt-1 text-sm font-medium text-muted">{lesson.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-heading text-xl font-bold">Cert study guides</h2>
        <div className="mt-3 grid gap-3">
          {guides.map((guide) => (
            <article key={guide.id} className="tile-card p-4">
              <p className="text-xs font-bold text-muted">{guide.issuer}</p>
              <h3 className="mt-1 font-heading font-bold">{guide.name}</h3>
              <p className="mt-1 text-sm font-medium text-muted">{guide.summary}</p>
              <a
                href={guide.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="pen-link mt-3 inline-flex items-center gap-2 text-sm font-bold text-coral"
              >
                Official study guide
                <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 text-[10px] font-bold text-foreground">
                  Free
                </span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-heading text-xl font-bold">Practice questions</h2>
        <p className="mt-1 text-sm font-medium text-muted">
          Instant feedback and a short explanation after you answer.
        </p>
        <div className="mt-3 grid gap-3">
          {questions.map((question) => (
            <PracticeQuestionCard key={question.id} question={question} />
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-heading text-xl font-bold">Free and sponsored resources</h2>
        <p className="mt-1 text-sm font-medium text-muted">
          Free resources sit next to sponsored training. Sponsored links are
          labeled.
        </p>
        <div className="mt-3 grid gap-3">
          {resources.map((resource) => (
            <a
              key={resource.id}
              href={resource.url}
              target="_blank"
              rel="noreferrer"
              className="tile-card p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-heading font-bold">{resource.name}</h3>
                <span
                  className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold"
                  style={{
                    background:
                      resource.badge === "Free" ? "var(--green)" : "var(--yellow)",
                    color: "#14151a",
                  }}
                >
                  {resource.badge}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-muted">{resource.note}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
