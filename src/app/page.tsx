import Link from "next/link";
import { Squiggle, StickyNote } from "@/components/Doodles";

const SECTIONS = [
  {
    href: "/prompts",
    title: "Interview Prompt Database",
    description:
      "ChatGPT and Claude prompts for running yourself through mock IT interviews — behavioral, technical, help desk, and networking.",
    cta: "Browse prompts",
    color: "var(--blue)",
  },
  {
    href: "/job-boards",
    title: "Job Board Directory",
    description:
      "Where to actually go apply — general boards, IT/tech-specific boards, and government & contractor sites.",
    cta: "See job boards",
    color: "var(--coral)",
  },
  {
    href: "/resume-grader",
    title: "Resume Grader",
    description:
      "Paste your resume and get an instant checklist-based score with concrete fixes before you send it out.",
    cta: "Grade my resume",
    color: "var(--purple)",
  },
  {
    href: "/lab-videos",
    title: "Lab Videos",
    description:
      "Walkthroughs of hands-on labs — networking, troubleshooting, and setup — to watch before you try them yourself.",
    cta: "Watch labs",
    color: "var(--green)",
  },
];

export default function Home() {
  return (
    <div>
      <div className="relative mb-14 max-w-2xl">
        <Squiggle
          color="var(--blue)"
          className="absolute -top-8 left-2 hidden h-8 w-28 sm:block"
        />
        <StickyNote
          color="var(--coral)"
          rotate={-10}
          className="absolute -top-2 right-0 hidden sm:block"
        />
        <div
          className="doodle-card inline-block px-6 py-4"
          style={{ background: "var(--yellow)" }}
        >
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            IT Launchpad
          </h1>
        </div>
        <p className="mt-4 text-lg font-medium text-muted">
          One place for entry-level IT folks to prep for interviews, find
          where to apply, check their resume, and watch lab walkthroughs.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {SECTIONS.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="doodle-card group flex flex-col justify-between p-6"
          >
            <div>
              <span
                className="doodle-pill inline-block px-3 py-1 text-xs font-bold uppercase tracking-wide"
                style={{ background: section.color }}
              >
                {section.title.split(" ")[0]}
              </span>
              <h2 className="font-heading mt-3 text-lg font-bold">
                {section.title}
              </h2>
              <p className="mt-2 text-sm font-medium text-muted">
                {section.description}
              </p>
            </div>
            <span className="mt-5 text-sm font-bold underline decoration-2 underline-offset-4">
              {section.cta} →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
