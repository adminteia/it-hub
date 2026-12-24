"use client";

import type { PathSlug } from "@/data/paths";
import type { RoadmapStep } from "@/data/roadmaps";
import { setRoadmapStep, useRoadmapProgress } from "@/lib/roadmapProgress";

export default function RoadmapChecklist({
  slug,
  steps,
}: {
  slug: PathSlug;
  steps: RoadmapStep[];
}) {
  const progress = useRoadmapProgress();
  const done = new Set(progress[slug] ?? []);

  return (
    <ol className="grid gap-3">
      {steps.map((step, index) => {
        const checked = done.has(step.id);
        return (
          <li key={step.id} className="tile-card p-4">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 accent-[var(--coral)]"
                checked={checked}
                onChange={(event) =>
                  setRoadmapStep(slug, step.id, event.target.checked)
                }
              />
              <span>
                <span className="block text-xs font-bold uppercase tracking-wide text-muted">
                  Step {index + 1}
                </span>
                <span className="font-heading text-base font-bold">{step.title}</span>
                <span className="mt-1 block text-sm font-medium text-muted">
                  {step.detail}
                </span>
              </span>
            </label>
          </li>
        );
      })}
    </ol>
  );
}
