"use client";

import { useState } from "react";
import type { PracticeQuestion } from "@/data/learn";

export default function PracticeQuestionCard({
  question,
}: {
  question: PracticeQuestion;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const answered = selected !== null;
  const correct = selected === question.answerId;

  return (
    <article className="tile-card p-4">
      <h3 className="font-heading text-base font-bold">{question.prompt}</h3>
      <div className="mt-3 grid gap-2">
        {question.choices.map((choice) => {
          const isSelected = selected === choice.id;
          const isAnswer = choice.id === question.answerId;
          let background = "var(--surface-muted)";
          if (answered && isAnswer) background = "color-mix(in srgb, var(--green) 35%, var(--surface))";
          if (answered && isSelected && !correct) {
            background = "color-mix(in srgb, var(--coral) 28%, var(--surface))";
          }
          return (
            <button
              key={choice.id}
              type="button"
              disabled={answered}
              onClick={() => setSelected(choice.id)}
              className="rounded-2xl px-3 py-2 text-left text-sm font-semibold"
              style={{ background }}
            >
              {choice.label}
            </button>
          );
        })}
      </div>
      {answered ? (
        <p className="mt-3 text-sm font-medium text-muted">
          {correct ? "Correct. " : "Not quite. "}
          {question.explanation}
        </p>
      ) : null}
    </article>
  );
}
