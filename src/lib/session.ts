"use client";

import { useSyncExternalStore } from "react";

export const SESSION_STORAGE_KEY = "nxthop-session";

export interface LocalSession {
  email: string;
  signedInAt: string;
}

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined = undefined;
let cachedValue: LocalSession | null = null;

function emit() {
  listeners.forEach((listener) => listener());
}

function parseSession(raw: string | null): LocalSession | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const record = parsed as { email?: unknown; signedInAt?: unknown };
    if (typeof record.email !== "string" || !record.email.trim()) return null;
    return {
      email: record.email.trim().toLowerCase(),
      signedInAt:
        typeof record.signedInAt === "string"
          ? record.signedInAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

function readSession(): LocalSession | null {
  if (typeof window === "undefined") return null;

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
  } catch {
    return null;
  }

  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;
  cachedValue = parseSession(raw);
  return cachedValue;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === SESSION_STORAGE_KEY || event.key === null) {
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

export function useLocalSession(): LocalSession | null {
  return useSyncExternalStore(subscribe, readSession, () => null);
}

export function saveLocalSession(email: string) {
  const session: LocalSession = {
    email: email.trim().toLowerCase(),
    signedInAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    return;
  }
  cachedRaw = undefined;
  emit();
}

export function clearLocalSession() {
  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    return;
  }
  cachedRaw = undefined;
  emit();
}
