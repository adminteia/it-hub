"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionConfig, motion } from "motion/react";
import ThemeToggle from "@/components/ThemeToggle";
import { useLocalSession } from "@/lib/session";

const TABS = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/roadmap", label: "My Roadmap", icon: "roadmap" },
  { href: "/learn", label: "Learn", icon: "learn" },
  { href: "/profile", label: "Profile", icon: "profile" },
] as const;

function TabIcon({
  name,
  active,
}: {
  name: (typeof TABS)[number]["icon"];
  active: boolean;
}) {
  const color = active ? "var(--coral)" : "var(--muted)";
  const common = {
    fill: "none",
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (name === "home") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path d="M4 11.5 12 5l8 6.5V20H4Z" {...common} />
      </svg>
    );
  }
  if (name === "roadmap") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <circle cx="6" cy="6" r="2" {...common} />
        <circle cx="18" cy="12" r="2" {...common} />
        <circle cx="8" cy="18" r="2" {...common} />
        <path d="M8 7.5 16 11M16.5 13.5 10 16.5" {...common} />
      </svg>
    );
  }
  if (name === "learn") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          d="M5 6.5A3.5 3.5 0 0 1 8.5 4H19v14H8.5A3.5 3.5 0 0 0 5 21.5Z"
          {...common}
        />
        <path d="M5 6.5V21" {...common} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <circle cx="12" cy="8" r="3" {...common} />
      <path d="M5 19c1.5-3 4-4.5 7-4.5S17.5 16 19 19" {...common} />
    </svg>
  );
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/roadmap") {
    return pathname === "/roadmap" || pathname.startsWith("/roadmap/");
  }
  if (href === "/learn") {
    return (
      pathname === "/learn" ||
      pathname.startsWith("/lessons") ||
      pathname.startsWith("/certifications")
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const session = useLocalSession();
  const hostedPortfolio = pathname.startsWith("/p/");

  if (hostedPortfolio) {
    return (
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6">
        {children}
      </main>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="font-heading text-[1.45rem] font-extrabold tracking-tight"
          >
            nxthop<span className="text-coral">.</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href={session ? "/profile" : "/login"}
              className="rounded-full px-4 py-2 text-sm font-bold"
              style={{
                background: "var(--login-bg)",
                color: "var(--login-fg)",
              }}
            >
              {session ? "Account" : "Log in"}
            </Link>
          </div>
        </div>
      </header>

      <main className="safe-bottom mx-auto w-full max-w-5xl flex-1 px-4 py-5 sm:px-6 sm:py-8">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </main>

      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur"
      >
        <ul className="isolate mx-auto grid max-w-5xl grid-cols-4 px-2 pb-[env(safe-area-inset-bottom)] pt-2">
          {TABS.map((tab) => {
            const active = isActive(pathname, tab.href);
            return (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  className="relative flex flex-col items-center gap-1 px-1 py-1.5 text-[11px] font-bold"
                  style={{ color: active ? "var(--coral)" : "var(--muted)" }}
                  aria-current={active ? "page" : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-x-2 inset-y-0 -z-10 rounded-2xl"
                      style={{
                        background:
                          "color-mix(in srgb, var(--coral) 14%, transparent)",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 36,
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <motion.span
                    animate={{ scale: active ? 1.12 : 1, y: active ? -1 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 26 }}
                  >
                    <TabIcon name={tab.icon} active={active} />
                  </motion.span>
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </MotionConfig>
  );
}
