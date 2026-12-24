"use client";

import { useSyncExternalStore } from "react";

export const LESSON_PROGRESS_KEY = "nxthop-completed-lessons";

const EMPTY: string[] = [];
const listeners = new Set<() => void>();

let cachedRaw: string | null | undefined = undefined;
let cachedValue: string[] = EMPTY;

function emit() {
  listeners.forEach((listener) => listener());
}

function parseCompleted(raw: string | null): string[] {
  if (!raw) return EMPTY;

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY;
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return EMPTY;
  }
}

function readCompleted(): string[] {
  if (typeof window === "undefined") return EMPTY;

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(LESSON_PROGRESS_KEY);
  } catch {
    return EMPTY;
  }

  if (raw === cachedRaw) return cachedValue;

  cachedRaw = raw;
  cachedValue = parseCompleted(raw);
  return cachedValue;
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key === LESSON_PROGRESS_KEY || event.key === null) {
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

function getServerSnapshot() {
  return EMPTY;
}

export function useCompletedLessons(): string[] {
  return useSyncExternalStore(subscribe, readCompleted, getServerSnapshot);
}

export function setLessonComplete(slug: string, complete: boolean) {
  const current = new Set(readCompleted());
  if (complete) {
    current.add(slug);
  } else {
    current.delete(slug);
  }

  const next = Array.from(current);

  try {
    window.localStorage.setItem(LESSON_PROGRESS_KEY, JSON.stringify(next));
  } catch {
    return;
  }

  cachedRaw = undefined;
  emit();
}
