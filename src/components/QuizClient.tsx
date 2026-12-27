"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import ArrowRelay from "@/components/ArrowRelay";
import {
  BACKGROUND_QUIZ_PREFILL,
  getHomeBackground,
  isHomeBackgroundId,
} from "@/data/homeRoutes";
import { getPathBySlug } from "@/data/paths";
import { QUIZ_QUESTIONS, scoreQuiz } from "@/data/quiz";
import { persistQuizResult, type QuizResult } from "@/lib/quizProgress";

export default function QuizClient({
  initialBackground = null,
}: {
  initialBackground?: string | null;
}) {
  const background =
    initialBackground && isHomeBackgroundId(initialBackground)
      ? getHomeBackground(initialBackground)
      : undefined;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(() =>
    background ? { ...BACKGROUND_QUIZ_PREFILL[background.id] } : {},
  );
  const [result, setResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    if (!background) return;
    try {
      window.localStorage.setItem("nxthop-home-background", background.id);
    } catch {
      // Quiz still works if storage is blocked.
    }
  }, [background]);

  const question = QUIZ_QUESTIONS[step];
  const progressLabel = `${Math.min(step + 1, QUIZ_QUESTIONS.length)} / ${QUIZ_QUESTIONS.length}`;

  const selected = question ? answers[question.id] : undefined;

  const ranked = useMemo(() => {
    if (!result) return [];
    return [result.matchedPath, ...result.runnerUpPaths]
      .map((slug) => getPathBySlug(slug))
      .filter((path) => path !== undefined);
  }, [result]);

  async function finish(nextAnswers: Record<string, string>) {
    const scored = scoreQuiz(nextAnswers);
    const nextResult: QuizResult = {
      ...scored,
      answers: background
        ? { ...nextAnswers, background: background.id }
        : nextAnswers,
      completedAt: new Date().toISOString(),
    };
    setResult(nextResult);
    await persistQuizResult(nextResult);
  }

  if (result) {
    const match = getPathBySlug(result.matchedPath);
    return (
      <div className="mx-auto max-w-2xl">
        <p className="text-sm font-bold text-coral">Your free match</p>
        <h1 className="mt-2 font-heading text-3xl font-bold">
          {match?.name ?? "Your path"}
        </h1>
        <p className="mt-2 text-sm font-medium text-muted">{match?.summary}</p>
        <div className="mt-6 grid gap-3">
          {ranked.map((path, index) => (
            <Link
              key={path.slug}
              href={`/roadmap/${path.slug}`}
              className="tile-card arrow-relay-host flex items-center justify-between p-4"
            >
              <span>
                <span className="block text-xs font-bold uppercase tracking-wide text-muted">
                  {index === 0 ? "Best fit" : `Runner-up ${index}`}
                </span>
                <span className="font-heading text-lg font-bold">{path.name}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-coral">
                Open
                <ArrowRelay />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-5 text-sm font-medium text-muted">
          Every path, quiz result, and roadmap on nxthop is free. Your result is
          saved in this browser, and the Home tile now opens your roadmap.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href={`/roadmap/${result.matchedPath}`}
            className="rounded-full bg-coral px-4 py-2 text-sm font-bold text-[#14151a]"
          >
            Open my roadmap
          </Link>
          <Link href="/" className="rounded-full bg-[var(--surface-muted)] px-4 py-2 text-sm font-bold">
            Back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <p className="text-sm font-bold text-coral">2-minute quiz · {progressLabel}</p>
      {background ? (
        <p className="mt-2 text-sm font-medium text-muted">
          Starting from {background.name}. Change any answer that does not fit.
        </p>
      ) : null}
      <h1 className="mt-2 font-heading text-3xl font-bold">{question.prompt}</h1>
      <p className="mt-2 text-sm font-medium text-muted">{question.helper}</p>
      <div className="mt-6 grid gap-3">
        {question.options.map((option) => {
          const active = selected === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() =>
                setAnswers((current) => ({ ...current, [question.id]: option.id }))
              }
              className="tile-card p-4 text-left text-sm font-bold"
              style={{
                borderColor: active ? "var(--coral)" : "var(--border)",
                background: active ? "color-mix(in srgb, var(--coral) 16%, var(--surface))" : "var(--surface)",
              }}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          className="text-sm font-bold text-muted"
          onClick={() => setStep((current) => Math.max(0, current - 1))}
          disabled={step === 0}
        >
          Back
        </button>
        <button
          type="button"
          disabled={!selected}
          className="rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-[#14151a] disabled:opacity-40"
          onClick={() => {
            if (!selected) return;
            if (step === QUIZ_QUESTIONS.length - 1) {
              void finish(answers);
              return;
            }
            setStep((current) => current + 1);
          }}
        >
          {step === QUIZ_QUESTIONS.length - 1 ? "See my match" : "Next"}
        </button>
      </div>
    </div>
  );
}
