"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_NAME } from "@/lib/brand";
import { showLabVideos } from "@/lib/features";

const LINKS: {
  href: string;
  label: string;
  color: string;
  requiresLabVideos?: boolean;
}[] = [
  { href: "/lessons", label: "Lessons", color: "var(--yellow)" },
  { href: "/certifications", label: "Certifications", color: "var(--green)" },
  { href: "/prompts", label: "Interview Prompts", color: "var(--blue)" },
  { href: "/job-boards", label: "Job Boards", color: "var(--coral)" },
  { href: "/resume-grader", label: "Resume Grader", color: "var(--purple)" },
  { href: "/portfolio-builder", label: "Portfolio Builder", color: "var(--pink)" },
  {
    href: "/lab-videos",
    label: "Lab Videos",
    color: "var(--green)",
    requiresLabVideos: true,
  },
];

export default function NavBar() {
  const pathname = usePathname();
  const links = LINKS.filter(
    (link) => !link.requiresLabVideos || showLabVideos,
  );

  return (
    <header className="sticky top-0 z-40 border-b-2 border-border bg-background">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4"
      >
        <Link
          href="/"
          className="font-heading text-lg font-bold tracking-tight"
        >
          {SITE_NAME}
        </Link>
        <ul className="flex flex-wrap items-center gap-2 text-sm">
          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`doodle-pill inline-block px-3 py-1.5 transition-transform hover:-translate-y-0.5${
                    active ? " on-accent" : ""
                  }`}
                  style={{
                    background: active ? link.color : "var(--surface)",
                  }}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
