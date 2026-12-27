"use client";

import { setLessonComplete, useCompletedLessons } from "@/lib/lessonProgress";

export default function LessonCompleteToggle({ slug }: { slug: string }) {
  const completed = useCompletedLessons();
  const isComplete = completed.includes(slug);

  return (
    <button
      type="button"
      onClick={() => setLessonComplete(slug, !isComplete)}
      className="doodle-btn px-4 py-2 text-sm"
      style={{
        background: isComplete ? "var(--green)" : "var(--yellow)",
        color: "#14151a",
      }}
      aria-pressed={isComplete}
    >
      {isComplete ? "Lesson complete" : "Mark lesson complete"}
    </button>
  );
}
