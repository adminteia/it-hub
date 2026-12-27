"use client";

import { useSyncExternalStore } from "react";
import type { PathSlug } from "@/data/paths";

export const ROADMAP_PROGRESS_KEY = "nxthop-roadmap-progress";

type ProgressMap = Partial<Record<PathSlug, string[]>>;

const EMPTY: ProgressMap = {};
const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined = undefined;
let cachedValue: ProgressMap = EMPTY;

function emit() {
  listeners.forEach((listener) => listener());
}

function parseProgress(raw: string | null): ProgressMap {
  if (!raw) return EMPTY;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return EMPTY;
    }
    const next: ProgressMap = {};
    for (const [slug, steps] of Object.entries(parsed as Record<string, unknown>)) {
      if (!Array.isArray(steps)) continue;
      next[slug as PathSlug] = steps.filter(
        (item): item is string => typeof item === "string",
      );
    }
    return next;
  } catch {
    return EMPTY;
  }
}

function readProgress(): ProgressMap {
  if (typeof window === "undefined") return EMPTY;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(ROADMAP_PROGRESS_KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;
  cachedValue = parseProgress(raw);
  return cachedValue;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === ROADMAP_PROGRESS_KEY || event.key === null) {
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

export function useRoadmapProgress(): ProgressMap {
  return useSyncExternalStore(subscribe, readProgress, () => EMPTY);
}

export function setRoadmapStep(
  slug: PathSlug,
  stepId: string,
  complete: boolean,
) {
  const current = { ...readProgress() };
  const steps = new Set(current[slug] ?? []);
  if (complete) steps.add(stepId);
  else steps.delete(stepId);
  current[slug] = Array.from(steps);

  try {
    window.localStorage.setItem(ROADMAP_PROGRESS_KEY, JSON.stringify(current));
  } catch {
    return;
  }
  cachedRaw = undefined;
  emit();
}

export function completedCount(slug: PathSlug, progress: ProgressMap): number {
  return progress[slug]?.length ?? 0;
}
