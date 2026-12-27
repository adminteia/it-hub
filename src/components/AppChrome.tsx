"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useHopBox } from "@/components/HopIndicator";
import ThemeToggle from "@/components/ThemeToggle";
import { isPathPageSlug } from "@/data/pathPages";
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
  const color = active ? "var(--coral-text)" : "var(--muted)";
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
        <path d="M5 6.5A3.5 3.5 0 0 1 8.5 4H19v14H8.5A3.5 3.5 0 0 0 5 21.5Z" {...common} />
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
  const activeTab =
    TABS.find((tab) => isActive(pathname, tab.href))?.href ?? "/";
  const { rootRef, box } = useHopBox<HTMLUListElement>(activeTab, pathname);

  if (hostedPortfolio) {
    return (
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6">
        {children}
      </main>
    );
  }

  const designPage =
    pathname === "/" ||
    pathname === "/roadmap" ||
    pathname === "/learn" ||
    isPathPageSlug(pathname.slice(1)) ||
    pathname === "/medical-billing-and-coding" ||
    pathname === "/data-center-tech" ||
    pathname === "/telecom-and-voip";

  if (designPage) {
    return <>{children}</>;
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="font-heading text-[1.35rem] font-bold tracking-tight">
            nxthop<span className="text-coral">.</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href={session ? "/profile" : "/login"}
              className="rounded-full px-4 py-2 text-sm font-bold"
              style={{ background: "var(--login-bg)", color: "var(--login-fg)" }}
            >
              {session ? "Account" : "Log in"}
            </Link>
          </div>
        </div>
      </header>

      <main className="safe-bottom mx-auto w-full max-w-5xl flex-1 px-4 py-5 sm:px-6 sm:py-8">
        {children}
      </main>

      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur"
      >
        <ul
          ref={rootRef}
          className="relative mx-auto grid max-w-5xl grid-cols-4 px-2 pb-[env(safe-area-inset-bottom)] pt-2"
        >
          <span
            className={`tab-hop${box.ready ? " is-ready" : ""}`}
            style={{
              width: Math.max(28, box.w * 0.38),
              transform: `translateX(${box.x + box.w / 2 - Math.max(28, box.w * 0.38) / 2}px)`,
            }}
            aria-hidden="true"
          />
          {TABS.map((tab) => {
            const active = isActive(pathname, tab.href);
            return (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  data-hop={tab.href}
                  className="flex flex-col items-center gap-1 px-1 py-1 text-[11px] font-bold"
                  style={{ color: active ? "var(--coral-text)" : "var(--muted)" }}
                  aria-current={active ? "page" : undefined}
                >
                  <TabIcon name={tab.icon} active={active} />
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
