import Link from "next/link";
import { Squiggle, StickyNote } from "@/components/Doodles";
import WaitlistForm from "@/components/WaitlistForm";
import { showLabVideos } from "@/lib/features";

const PATHS = [
  {
    title: "Coming from healthcare",
    description:
      "You already know how to stay calm under pressure, document clearly, and follow a process. Those habits transfer to support, operations, and security work.",
    color: "var(--coral)",
  },
  {
    title: "Coming from education",
    description:
      "Explaining hard ideas, coaching people, and building a plan are everyday teaching skills — and they show up in IT, product, and customer-facing tech roles.",
    color: "var(--blue)",
  },
  {
    title: "Coming from retail or ops",
    description:
      "You have handled tickets, inventory, schedules, and unhappy customers. Tech teams need people who can troubleshoot in public and keep work moving.",
    color: "var(--green)",
  },
  {
    title: "Coming from anywhere else",
    description:
      "Finance, trades, hospitality, the military, caregiving — nxthop is for career changers who want a practical path into tech, not a lecture about starting over.",
    color: "var(--purple)",
  },
];

const TOOLS: {
  href: string;
  title: string;
  description: string;
  cta: string;
  color: string;
  requiresLabVideos?: boolean;
}[] = [
  {
    href: "/lessons",
    title: "Beginner Skill Lessons",
    description:
      "Plain-English starter lessons on IT roles, translating your experience, troubleshooting, networking, cloud, and study habits.",
    cta: "Start a lesson",
    color: "var(--yellow)",
  },
  {
    href: "/certifications",
    title: "Entry-Level Certifications",
    description:
      "Compare A+, Network+, Security+, Google IT Support, AWS Cloud Practitioner, and AZ-900, with costs, study time, and free resources.",
    cta: "Compare certifications",
    color: "var(--green)",
  },
  {
    href: "/prompts",
    title: "Interview Prompt Database",
    description:
      "ChatGPT and Claude prompts for mock interviews — behavioral, technical, help desk, and networking.",
    cta: "Browse prompts",
    color: "var(--blue)",
  },
  {
    href: "/job-boards",
    title: "Job Board Directory",
    description:
      "Where to actually apply — general boards, tech-specific boards, and government and contractor sites.",
    cta: "See job boards",
    color: "var(--coral)",
  },
  {
    href: "/resume-grader",
    title: "Resume Grader",
    description:
      "Paste your resume and get a checklist-based score with concrete fixes before you send it out.",
    cta: "Grade my resume",
    color: "var(--purple)",
  },
  {
    href: "/portfolio-builder",
    title: "Portfolio Builder",
    description:
      "Grade a career-changer portfolio for first-job readiness, then download a standalone site or publish it on nxthop.",
    cta: "Build a portfolio",
    color: "var(--pink)",
  },
  {
    href: "/lab-videos",
    title: "Lab Videos",
    description:
      "Walkthroughs of hands-on labs — networking, troubleshooting, and setup — to watch before you try them yourself.",
    cta: "Watch labs",
    color: "var(--green)",
    requiresLabVideos: true,
  },
];

export default function Home() {
  const tools = TOOLS.filter(
    (tool) => !tool.requiresLabVideos || showLabVideos,
  );

  return (
    <div>
      <section className="relative mb-16 max-w-3xl">
        <Squiggle
          color="var(--blue)"
          className="absolute -top-8 left-2 hidden h-8 w-28 sm:block"
        />
        <StickyNote
          color="var(--coral)"
          rotate={-10}
          className="absolute -top-2 right-0 hidden sm:block"
        />
        <p className="mb-4 text-sm font-bold uppercase tracking-wide text-muted">
          Career changers welcome
        </p>
        <div
          className="doodle-card inline-block px-6 py-4"
          style={{ background: "var(--yellow)" }}
        >
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
            nxthop
          </h1>
        </div>
        <p className="mt-5 max-w-2xl text-lg font-medium text-muted">
          A practical guide for people moving from any industry into tech.
          Learn the basics, compare starter certifications, practice interviews,
          find where to apply, tighten your resume, build a first-job portfolio,
          and join the waitlist for the full launch.
        </p>
      </section>

      <section
        aria-labelledby="waitlist-heading"
        className="doodle-card mb-16 p-6 sm:p-8"
        style={{ background: "var(--surface)" }}
      >
        <span
          className="doodle-pill inline-block px-3 py-1 text-xs font-bold uppercase tracking-wide"
          style={{ background: "var(--pink)" }}
        >
          Waitlist
        </span>
        <h2
          id="waitlist-heading"
          className="font-heading mt-3 text-2xl font-bold tracking-tight"
        >
          Be first in line
        </h2>
        <p className="mt-2 max-w-2xl text-sm font-medium text-muted">
          Leave your email and we&apos;ll tell you when nxthop opens. No spam —
          just a note when there is something useful for your move into tech.
        </p>
        <div className="mt-6 max-w-xl">
          <WaitlistForm />
        </div>
      </section>

      <section aria-labelledby="paths-heading" className="mb-16">
        <h2
          id="paths-heading"
          className="font-heading text-2xl font-bold tracking-tight"
        >
          Built for the jump, not a blank slate
        </h2>
        <p className="mt-2 max-w-2xl font-medium text-muted">
          You do not need a computer science degree to start. nxthop helps you
          translate the work you already do into a tech job search.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {PATHS.map((path) => (
            <article key={path.title} className="doodle-card p-5">
              <span
                className="doodle-pill inline-block px-3 py-1 text-xs font-bold uppercase tracking-wide"
                style={{ background: path.color }}
              >
                Path
              </span>
              <h3 className="font-heading mt-3 text-lg font-bold">{path.title}</h3>
              <p className="mt-2 text-sm font-medium text-muted">
                {path.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="tools-heading">
        <h2
          id="tools-heading"
          className="font-heading text-2xl font-bold tracking-tight"
        >
          Tools you can use today
        </h2>
        <p className="mt-2 max-w-2xl font-medium text-muted">
          Start with beginner lessons and certification guidance, then use
          interview practice, job boards, a resume check, and the portfolio
          builder while the rest of nxthop comes online.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {tools.map((section) => (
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
                <h3 className="font-heading mt-3 text-lg font-bold">
                  {section.title}
                </h3>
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
      </section>
    </div>
  );
}
