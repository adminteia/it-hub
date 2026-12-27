import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FeedbackWidget from "@/components/FeedbackWidget";
import LessonCompleteToggle from "@/components/LessonCompleteToggle";
import {
  getLessonBySlug,
  getLessonNeighbors,
  lessons,
} from "@/data/lessons";

export const dynamicParams = false;

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  if (!lesson) {
    return { title: "Lesson not found" };
  }

  return {
    title: lesson.title,
    description: lesson.summary,
  };
}

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  if (!lesson) {
    notFound();
  }

  const { previous, next } = getLessonNeighbors(lesson.slug);

  return (
    <article>
      <p className="mb-4 text-sm font-bold">
        <Link
          href="/learn"
          className="underline decoration-2 underline-offset-4"
        >
          ← Learn
        </Link>
      </p>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span
          className="doodle-pill on-accent px-2.5 py-1 text-xs font-bold"
          style={{ background: "var(--yellow)" }}
        >
          {lesson.track}
        </span>
        <span className="text-xs font-bold text-muted">
          {lesson.readingMinutes} min read
        </span>
      </div>

      <div
        className="doodle-card on-accent mb-8 inline-block max-w-full px-5 py-3"
        style={{ background: "var(--yellow)" }}
      >
        <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
          {lesson.title}
        </h1>
      </div>
      <p className="mb-8 max-w-2xl font-medium text-muted">{lesson.summary}</p>

      <div className="grid gap-6">
        {lesson.sections.map((section) => (
          <section key={section.heading} className="doodle-card p-5 sm:p-6">
            <h2 className="font-heading text-xl font-bold">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-3 text-sm font-medium leading-6 text-muted"
              >
                {paragraph}
              </p>
            ))}
            {section.bullets ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm font-medium text-muted">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>

      <section className="doodle-card mt-6 p-5 sm:p-6" style={{ background: "var(--surface)" }}>
        <h2 className="font-heading text-xl font-bold">Practical takeaways</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm font-medium text-muted">
          {lesson.takeaways.map((takeaway) => (
            <li key={takeaway}>{takeaway}</li>
          ))}
        </ul>
      </section>

      <section className="doodle-card mt-6 p-5 sm:p-6">
        <h2 className="font-heading text-xl font-bold">Mini-checklist</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm font-medium text-muted">
          {lesson.checklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-5">
          <LessonCompleteToggle slug={lesson.slug} />
        </div>
      </section>

      <FeedbackWidget contentType="lesson" slug={lesson.slug} />

      <nav
        aria-label="Lesson pagination"
        className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between"
      >
        {previous ? (
          <Link
            href={`/lessons/${previous.slug}`}
            className="doodle-card p-4 text-sm font-bold"
          >
            ← Previous: {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/lessons/${next.slug}`}
            className="doodle-card p-4 text-sm font-bold sm:text-right"
          >
            Next: {next.title} →
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
