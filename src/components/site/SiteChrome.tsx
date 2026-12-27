"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import LetterRoll from "@/components/site/LetterRoll";
import { useLocalSession } from "@/lib/session";
import { applyTheme, readStoredTheme, type ThemeName } from "@/lib/theme";
import "@/app/site.css";

function subscribeTheme(listener: () => void) {
  window.addEventListener("nxthop-theme-change", listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener("nxthop-theme-change", listener);
    window.removeEventListener("storage", listener);
  };
}

function useSiteTheme(): ThemeName {
  return useSyncExternalStore(subscribeTheme, readStoredTheme, () => "dark");
}

function MoonIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

export default function SiteChrome({
  children,
  current,
}: {
  children: React.ReactNode;
  current?: "home" | "roadmap" | "learn";
}) {
  const pathname = usePathname();
  const session = useLocalSession();
  const theme = useSiteTheme();
  const light = theme === "light";
  const active =
    current ??
    (pathname === "/"
      ? "home"
      : pathname.startsWith("/roadmap")
        ? "roadmap"
        : pathname.startsWith("/learn")
          ? "learn"
          : undefined);

  return (
    <div className="nx-site">
      <header className="nx-header">
        <Link href="/" className="nx-logo">
          nxthop<span>.</span>
        </Link>
        <nav className="nx-desktop-nav" aria-label="Main">
          <Link href="/" aria-label="Home" aria-current={active === "home" ? "page" : undefined}>
            <LetterRoll text="Home" />
          </Link>
          <Link
            href="/roadmap"
            aria-label="My roadmap"
            aria-current={active === "roadmap" ? "page" : undefined}
          >
            <LetterRoll text="My roadmap" />
          </Link>
          <Link href="/learn" aria-label="Learn" aria-current={active === "learn" ? "page" : undefined}>
            <LetterRoll text="Learn" />
          </Link>
        </nav>
        <div className="nx-header-actions">
          <button
            type="button"
            className="nx-theme"
            aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
            onClick={() => applyTheme(light ? "dark" : "light")}
          >
            <MoonIcon />
          </button>
          <Link href={session ? "/profile" : "/login"} className="nx-login">
            {session ? "Account" : "Log in"}
          </Link>
        </div>
      </header>
      {children}
      <nav className="nx-phone-tabs" aria-label="Main">
        <Link href="/" aria-current={active === "home" ? "page" : undefined}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 11l8-7 8 7v9H4Z" />
          </svg>
          Home
        </Link>
        <Link href="/roadmap" aria-current={active === "roadmap" ? "page" : undefined}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="5" cy="6" r="2.5" />
            <circle cx="19" cy="12" r="2.5" />
            <circle cx="5" cy="18" r="2.5" />
            <path d="M7.5 7l9 4M7.5 17l9-4" />
          </svg>
          Roadmap
        </Link>
        <Link href="/learn" aria-current={active === "learn" ? "page" : undefined}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 4h14v16H7a2 2 0 0 1-2-2ZM5 17h14" />
          </svg>
          Learn
        </Link>
        <Link href="/profile">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M5 20c1-4 4-6 7-6s6 2 7 6" />
          </svg>
          Profile
        </Link>
      </nav>
    </div>
  );
}
