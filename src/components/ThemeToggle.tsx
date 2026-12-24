"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { applyTheme, readStoredTheme, type ThemeName } from "@/lib/theme";

function subscribe(listener: () => void) {
  window.addEventListener("nxthop-theme-change", listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener("nxthop-theme-change", listener);
    window.removeEventListener("storage", listener);
  };
}

function getThemeSnapshot(): ThemeName {
  return readStoredTheme();
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, () => "dark");

  useLayoutEffect(() => {
    applyTheme(readStoredTheme());
  }, []);

  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => applyTheme(nextTheme)}
      className="flex h-10 w-10 items-center justify-center rounded-full"
      style={{ background: "var(--toggle-bg)", color: "var(--foreground)" }}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "dark" ? (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            d="M15.5 14.5A6.5 6.5 0 0 1 9.5 4.2 7.5 7.5 0 1 0 19.8 14a6.4 6.4 0 0 1-4.3.5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
}
