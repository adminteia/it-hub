import PageHeader from "@/components/PageHeader";
import { jobBoards } from "@/data/jobBoards";

export const metadata = {
  title: "Job Boards",
};

const CARD_COLORS = ["var(--coral)", "var(--blue)", "var(--purple)", "var(--green)"];

export default function JobBoardsPage() {
  return (
    <div>
      <PageHeader
        title="Job Board Directory"
        description="Where to actually go apply. Opens in a new tab so you don't lose your place here."
        accent="var(--coral)"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        {jobBoards.map((board, i) => (
          <a
            key={board.id}
            href={board.url}
            target="_blank"
            rel="noopener noreferrer"
            className="doodle-card group flex flex-col justify-between p-5"
          >
            <div>
              <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                <h3 className="min-w-0 font-heading font-bold">{board.name}</h3>
                <span
                  className="doodle-pill on-accent max-w-full px-2.5 py-1 text-xs font-bold"
                  style={{ background: CARD_COLORS[i % CARD_COLORS.length] }}
                >
                  {board.bestFor}
                </span>
              </div>
              <p className="text-sm font-medium text-muted">{board.description}</p>
            </div>
            <span className="mt-4 text-sm font-bold underline decoration-2 underline-offset-4">
              Visit site →
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
