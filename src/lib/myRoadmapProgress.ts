"use client";

import { useSyncExternalStore } from "react";
import type { PathPageSlug } from "@/data/pathPages";

export const MY_ROADMAP_PROGRESS_KEY = "nxthop-my-roadmap-progress";
export const HOME_BACKGROUND_KEY = "nxthop-home-background";

export interface MyRoadmapProgress {
  pathSlug: PathPageSlug;
  checkedTaskIds: string[];
  hoursPerWeek: number;
}

const EMPTY: MyRoadmapProgress | null = null;
const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined = undefined;
let cachedValue: MyRoadmapProgress | null = EMPTY;

function emit() {
  listeners.forEach((listener) => listener());
}

function parseProgress(raw: string | null): MyRoadmapProgress | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    const record = parsed as Partial<MyRoadmapProgress>;
    if (typeof record.pathSlug !== "string") return null;
    if (!Array.isArray(record.checkedTaskIds)) return null;
    return {
      pathSlug: record.pathSlug as PathPageSlug,
      checkedTaskIds: record.checkedTaskIds.filter(
        (item): item is string => typeof item === "string",
      ),
      hoursPerWeek:
        typeof record.hoursPerWeek === "number" && record.hoursPerWeek > 0
          ? record.hoursPerWeek
          : 5,
    };
  } catch {
    return null;
  }
}

function readProgress(): MyRoadmapProgress | null {
  if (typeof window === "undefined") return EMPTY;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(MY_ROADMAP_PROGRESS_KEY);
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
    if (event.key === MY_ROADMAP_PROGRESS_KEY || event.key === null) {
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

export function useMyRoadmapProgress(): MyRoadmapProgress | null {
  return useSyncExternalStore(subscribe, readProgress, () => EMPTY);
}

export function saveMyRoadmapProgress(progress: MyRoadmapProgress) {
  try {
    window.localStorage.setItem(
      MY_ROADMAP_PROGRESS_KEY,
      JSON.stringify(progress),
    );
  } catch {
    return;
  }
  cachedRaw = undefined;
  emit();
}

export function readHomeBackground(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(HOME_BACKGROUND_KEY);
  } catch {
    return null;
  }
}
