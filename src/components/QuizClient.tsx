"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PathCover } from "@/components/PathArt";
import { PATHS, getPathBySlug } from "@/data/paths";
import { getRoadmapBySlug } from "@/data/roadmaps";
import { QUIZ_QUESTIONS, scoreQuiz } from "@/data/quiz";
import { persistQuizResult, type QuizResult } from "@/lib/quizProgress";

const EASE = [0.22, 1, 0.36, 1] as const;

const slide = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 48 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -48 }),
};

/* A short "flipping through the paths" moment before the match shows. */
function Shuffle({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const tick = setInterval(() => setI((n) => n + 1), 140);
    const stop = setTimeout(onDone, 1300);
    return () => {
      clearInterval(tick);
      clearTimeout(stop);
    };
  }, [onDone]);
  const path = PATHS[i % PATHS.length];
  return (
    <div
      className="flex min-h-[60vh] flex-col items-center justify-center text-center"
      role="status"
    >
      <div className="relative w-[180px]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={i}
            initial={{ opacity: 0, rotateY: -70, scale: 0.9 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: 70, scale: 0.9 }}
            transition={{ duration: 0.13 }}
          >
            <PathCover path={path} />
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="mt-6 font-heading text-lg font-bold">
        Matching you to a path…
      </p>
    </div>
  );
}

function Reveal({ result }: { result: QuizResult }) {
  const match = getPathBySlug(result.matchedPath);
  const roadmap = getRoadmapBySlug(result.matchedPath);
  const runnersUp = useMemo(
    () =>
      result.runnerUpPaths
        .map((slug) => getPathBySlug(slug))
        .filter((p) => p !== undefined),
    [result],
  );
  if (!match) return null;

  const chips = [
    roadmap?.timeline && {
      label: "Time to first job",
      value: roadmap.timeline,
    },
    roadmap?.certifications[0] && {
      label: "First cert",
      value: roadmap.certifications[0].name,
    },
    match.firstJob && { label: "First job", value: match.firstJob },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <div className="mx-auto max-w-2xl">
      <div
        className="relative overflow-hidden rounded-[32px] p-5 sm:p-7"
        style={{
          background: `color-mix(in srgb, ${match.banner} 22%, var(--surface))`,
        }}
      >
        <motion.div
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl"
          style={{ background: match.banner }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.45, scale: 1 }}
          transition={{ duration: 1.2, ease: EASE }}
          aria-hidden="true"
        />
        <motion.div
          className="relative mx-auto w-[190px] sm:w-[220px]"
          initial={{ scale: 0.6, rotate: -12, opacity: 0 }}
          animate={{ scale: 1, rotate: -3, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
        >
          <PathCover
            path={match}
            className="shadow-[0_24px_48px_-16px_rgba(0,0,0,0.6)]"
          />
        </motion.div>
        <motion.div
          className="relative mt-6 text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5, ease: EASE }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-coral">
            Your best fit
          </p>
          <h1 className="mt-1 font-heading text-3xl font-bold sm:text-4xl">
            {match.name}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm font-medium text-muted">
            {match.summary}
          </p>
        </motion.div>
        {chips.length > 0 && (
          <motion.ul
            className="relative mt-5 grid gap-2 sm:grid-cols-3"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.08, delayChildren: 0.55 },
              },
            }}
          >
            {chips.map((chip) => (
              <motion.li
                key={chip.label}
                className="rounded-2xl bg-[var(--surface)] px-3 py-2.5"
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 },
                }}
              >
                <span className="block text-[10px] font-bold uppercase tracking-wide text-muted">
                  {chip.label}
                </span>
                <span className="block text-sm font-bold leading-snug">
                  {chip.value}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        )}
        <motion.div
          className="relative mt-5 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Link
            href={`/roadmap/${match.slug}`}
            className="rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-[#14151a]"
          >
            Open my roadmap
          </Link>
          <Link
            href="/"
            className="rounded-full bg-[var(--surface-muted)] px-5 py-2.5 text-sm font-bold"
          >
            Back home
          </Link>
        </motion.div>
      </div>

      {runnersUp.length > 0 && (
        <motion.section
          className="mt-7"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.5, ease: EASE }}
        >
          <h2 className="font-heading text-lg font-bold">Also a good fit</h2>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {runnersUp.map((path) => (
              <Link
                key={path.slug}
                href={`/roadmap/${path.slug}`}
                className="tile-card flex items-center gap-3 p-2.5"
              >
                <div className="w-14 shrink-0">
                  <PathCover path={path} showTitle={false} />
                </div>
                <span className="text-sm font-bold leading-tight">
                  {path.name}
                </span>
              </Link>
            ))}
          </div>
        </motion.section>
      )}

      <p className="mt-6 text-center text-xs font-medium text-muted">
        Every path and roadmap on nxthop is free. Your result is saved in this
        browser.
      </p>
    </div>
  );
}

export default function QuizClient() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [revealed, setRevealed] = useState(false);
  const advancing = useRef(false);

  const total = QUIZ_QUESTIONS.length;
  const question = QUIZ_QUESTIONS[step];
  const selected = question ? answers[question.id] : undefined;

  async function finish(nextAnswers: Record<string, string>) {
    const scored = scoreQuiz(nextAnswers);
    const nextResult: QuizResult = {
      ...scored,
      answers: nextAnswers,
      completedAt: new Date().toISOString(),
    };
    setResult(nextResult);
    await persistQuizResult(nextResult);
  }

  function choose(optionId: string) {
    if (advancing.current) return;
    const next = { ...answers, [question.id]: optionId };
    setAnswers(next);
    advancing.current = true;
    setTimeout(() => {
      advancing.current = false;
      if (step === total - 1) {
        void finish(next);
      } else {
        setDir(1);
        setStep((s) => s + 1);
      }
    }, 320);
  }

  if (result && !revealed) return <Shuffle onDone={() => setRevealed(true)} />;
  if (result) return <Reveal result={result} />;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {QUIZ_QUESTIONS.map((q, i) => (
          <div
            key={q.id}
            className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--surface-muted)]"
          >
            <motion.div
              className="h-full bg-coral"
              initial={false}
              animate={{
                width: i < step || (i === step && selected) ? "100%" : "0%",
              }}
              transition={{ duration: 0.35, ease: EASE }}
            />
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-baseline justify-between">
        <p
          className="font-heading text-sm tabular-nums"
          aria-label={`Question ${step + 1} of ${total}`}
        >
          <span className="text-coral">
            {String(step + 1).padStart(2, "0")}
          </span>
          <span className="text-muted">
            {" "}
            / {String(total).padStart(2, "0")}
          </span>
        </p>
        <button
          type="button"
          className="text-sm font-semibold text-muted underline-offset-4 hover:underline disabled:invisible"
          onClick={() => {
            setDir(-1);
            setStep((s) => Math.max(0, s - 1));
          }}
          disabled={step === 0}
        >
          Back
        </button>
      </div>

      <AnimatePresence mode="wait" custom={dir} initial={false}>
        <motion.div
          key={question.id}
          custom={dir}
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.3, ease: EASE }}
        >
          <h1 className="mt-3 font-heading text-[1.85rem] leading-[1.08] sm:text-[2.6rem]">
            {question.prompt}
          </h1>
          <p className="mt-3 font-accent text-lg text-muted sm:text-xl">
            {question.helper}
          </p>

          <motion.ul
            className="mt-7 border-t border-[var(--border)]"
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: { staggerChildren: 0.05, delayChildren: 0.08 },
              },
            }}
          >
            {question.options.map((option) => {
              const active = selected === option.id;
              return (
                <motion.li
                  key={option.id}
                  className="border-b border-[var(--border)]"
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    show: { opacity: 1, y: 0 },
                  }}
                >
                  <button
                    type="button"
                    onClick={() => choose(option.id)}
                    aria-pressed={active}
                    className="group relative flex w-full items-center justify-between gap-4 overflow-hidden py-4 text-left sm:py-5"
                  >
                    {active && (
                      <motion.span
                        layoutId="quiz-pick"
                        className="absolute inset-0 -mx-3 rounded-2xl bg-coral sm:-mx-4"
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 38,
                        }}
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`relative text-[1.05rem] font-semibold leading-snug transition-colors sm:text-lg ${
                        active ? "text-[#14151a]" : ""
                      }`}
                    >
                      {option.label}
                    </span>
                    <span
                      className={`relative shrink-0 text-lg transition-all duration-300 ${
                        active
                          ? "translate-x-0 text-[#14151a] opacity-100"
                          : "-translate-x-2 text-coral opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </motion.ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
