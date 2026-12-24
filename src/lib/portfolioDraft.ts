"use client";

import { useSyncExternalStore } from "react";
import {
  emptyPortfolio,
  parsePortfolioDraft,
  type PortfolioData,
} from "@/lib/portfolio";

export const PORTFOLIO_DRAFT_KEY = "nxthop-portfolio-draft";
export const PORTFOLIO_SLUG_KEY = "nxthop-portfolio-slug";

const EMPTY = emptyPortfolio();
const listeners = new Set<() => void>();

let cachedRaw: string | null | undefined = undefined;
let cachedValue: PortfolioData = EMPTY;
let cachedSlugRaw: string | null | undefined = undefined;
let cachedSlug = "";

function emit() {
  listeners.forEach((listener) => listener());
}

function readDraft(): PortfolioData {
  if (typeof window === "undefined") return EMPTY;

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(PORTFOLIO_DRAFT_KEY);
  } catch {
    return EMPTY;
  }

  if (raw === cachedRaw) return cachedValue;

  cachedRaw = raw;
  if (!raw) {
    cachedValue = EMPTY;
    return cachedValue;
  }

  try {
    cachedValue = parsePortfolioDraft(JSON.parse(raw) as unknown);
  } catch {
    cachedValue = EMPTY;
  }
  return cachedValue;
}

function readSlug(): string {
  if (typeof window === "undefined") return "";

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(PORTFOLIO_SLUG_KEY);
  } catch {
    return "";
  }

  if (raw === cachedSlugRaw) return cachedSlug;
  cachedSlugRaw = raw;
  cachedSlug = raw ?? "";
  return cachedSlug;
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (
      event.key === PORTFOLIO_DRAFT_KEY ||
      event.key === PORTFOLIO_SLUG_KEY ||
      event.key === null
    ) {
      cachedRaw = undefined;
      cachedSlugRaw = undefined;
      listener();
    }
  };

  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerDraft() {
  return EMPTY;
}

function getServerSlug() {
  return "";
}

export function usePortfolioDraft(): PortfolioData {
  return useSyncExternalStore(subscribe, readDraft, getServerDraft);
}

export function usePortfolioSlugDraft(): string {
  return useSyncExternalStore(subscribe, readSlug, getServerSlug);
}

export function setPortfolioDraft(next: PortfolioData) {
  try {
    window.localStorage.setItem(PORTFOLIO_DRAFT_KEY, JSON.stringify(next));
  } catch {
    return;
  }

  cachedRaw = undefined;
  emit();
}

export function setPortfolioSlugDraft(slug: string) {
  try {
    window.localStorage.setItem(PORTFOLIO_SLUG_KEY, slug);
  } catch {
    return;
  }

  cachedSlugRaw = undefined;
  emit();
}
