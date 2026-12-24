"use client";

import { useSyncExternalStore } from "react";
import type { PathSlug } from "@/data/paths";

export const QUIZ_RESULT_KEY = "nxthop-quiz-result";

export interface QuizResult {
  matchedPath: PathSlug;
  runnerUpPaths: PathSlug[];
  scores: Record<PathSlug, number>;
  answers: Record<string, string>;
  completedAt: string;
}

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined = undefined;
let cachedValue: QuizResult | null = null;

function emit() {
  listeners.forEach((listener) => listener());
}

function isPathSlug(value: unknown): value is PathSlug {
  return typeof value === "string" && value.length > 0;
}

function parseResult(raw: string | null): QuizResult | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const record = parsed as Partial<QuizResult>;
    if (!isPathSlug(record.matchedPath)) return null;
    if (!Array.isArray(record.runnerUpPaths)) return null;
    if (!record.scores || typeof record.scores !== "object") return null;
    if (!record.answers || typeof record.answers !== "object") return null;
    return {
      matchedPath: record.matchedPath,
      runnerUpPaths: record.runnerUpPaths.filter(isPathSlug),
      scores: record.scores as Record<PathSlug, number>,
      answers: record.answers as Record<string, string>,
      completedAt:
        typeof record.completedAt === "string"
          ? record.completedAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

function readResult(): QuizResult | null {
  if (typeof window === "undefined") return null;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(QUIZ_RESULT_KEY);
  } catch {
    return null;
  }
  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;
  cachedValue = parseResult(raw);
  return cachedValue;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === QUIZ_RESULT_KEY || event.key === null) {
      cachedRaw = undefined;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useQuizResult(): QuizResult | null {
  return useSyncExternalStore(subscribe, readResult, () => null);
}

export function saveQuizResult(result: QuizResult) {
  try {
    window.localStorage.setItem(QUIZ_RESULT_KEY, JSON.stringify(result));
  } catch {
    return;
  }
  cachedRaw = undefined;
  emit();
}

export function clearQuizResult() {
  try {
    window.localStorage.removeItem(QUIZ_RESULT_KEY);
  } catch {
    return;
  }
  cachedRaw = undefined;
  emit();
}

export async function persistQuizResult(result: QuizResult) {
  saveQuizResult(result);
  try {
    await fetch("/api/quiz-results", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(result),
    });
  } catch {
    // Local save is the source of truth. Remote storage is optional.
  }
}
