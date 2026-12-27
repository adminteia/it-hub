"use client";

import { useMemo, useState } from "react";
import { InterviewPrompt, PromptCategory } from "@/lib/types";

const CATEGORIES: (PromptCategory | "All")[] = [
  "All",
  "Behavioral",
  "Technical",
  "Networking",
  "Help Desk / Support",
  "System Admin",
];

const CARD_COLORS = ["var(--blue)", "var(--coral)", "var(--purple)", "var(--green)"];

export default function PromptBrowser({
  prompts,
}: {
  prompts: InterviewPrompt[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PromptCategory | "All">("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return prompts.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.prompt.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [prompts, query, category]);

  async function copyPrompt(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 1500);
    } catch {
      // clipboard API unavailable; user can select and copy manually
    }
  }

  return (
    <div>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search prompts..."
          className="doodle-input w-full px-3 py-2 text-sm font-medium outline-none sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`doodle-pill px-3 py-1.5 text-xs font-bold transition-transform hover:-translate-y-0.5${
                category === c ? " on-accent" : ""
              }`}
              style={{
                background: category === c ? "var(--yellow)" : "var(--surface)",
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-4 text-sm font-bold text-muted">
        {filtered.length} prompt{filtered.length === 1 ? "" : "s"}
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        {filtered.map((p, i) => (
          <div key={p.id} className="doodle-card flex flex-col justify-between p-5">
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span
                  className="doodle-pill on-accent px-2.5 py-1 text-xs font-bold"
                  style={{ background: CARD_COLORS[i % CARD_COLORS.length] }}
                >
                  {p.category}
                </span>
                <span className="text-xs font-bold text-muted">{p.tool}</span>
              </div>
              <h3 className="font-heading font-bold">{p.title}</h3>
              <p className="mt-2 text-sm font-medium text-muted">{p.prompt}</p>
            </div>
            <button
              onClick={() => copyPrompt(p.id, p.prompt)}
              className="doodle-btn mt-4 self-start bg-surface px-3 py-1.5 text-xs"
            >
              {copiedId === p.id ? "Copied!" : "Copy prompt"}
            </button>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm font-medium text-muted">No prompts match your search.</p>
        )}
      </div>
    </div>
  );
}
