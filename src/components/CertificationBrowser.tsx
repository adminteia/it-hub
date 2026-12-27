"use client";

import { useMemo, useState } from "react";
import FeedbackWidget from "@/components/FeedbackWidget";
import { CERTIFICATION_TRACKS, certifications } from "@/data/certifications";
import { CertificationTrack } from "@/lib/types";

const TRACK_COLORS: Record<CertificationTrack, string> = {
  "IT Support": "var(--blue)",
  Networking: "var(--coral)",
  Security: "var(--purple)",
  Cloud: "var(--green)",
};

export default function CertificationBrowser() {
  const [track, setTrack] = useState<CertificationTrack | "All">("All");

  const filtered = useMemo(() => {
    if (track === "All") return certifications;
    return certifications.filter((cert) => cert.track === track);
  }, [track]);

  return (
    <div>
      <div
        className="mb-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter certifications by track"
      >
        {(["All", ...CERTIFICATION_TRACKS] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setTrack(option)}
            className={`doodle-pill px-3 py-1.5 text-xs font-bold transition-transform hover:-translate-y-0.5${
              track === option ? " on-accent" : ""
            }`}
            style={{
              background: track === option ? "var(--yellow)" : "var(--surface)",
            }}
            aria-pressed={track === option}
          >
            {option}
          </button>
        ))}
      </div>

      <p className="mb-4 text-sm font-bold text-muted">
        {filtered.length} certification{filtered.length === 1 ? "" : "s"}
      </p>

      <div className="grid gap-6">
        {filtered.map((cert) => (
          <article key={cert.id} className="doodle-card p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-muted">
                  {cert.issuer}
                </p>
                <h2 className="font-heading mt-1 text-xl font-bold">
                  {cert.name}
                </h2>
              </div>
              <span
                className="doodle-pill on-accent px-2.5 py-1 text-xs font-bold"
                style={{ background: TRACK_COLORS[cert.track] }}
              >
                {cert.track}
              </span>
            </div>

            <p className="mt-3 text-sm font-medium text-muted">{cert.summary}</p>

            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-muted">
                  Best for
                </dt>
                <dd className="mt-1 text-sm font-medium">{cert.bestFor}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-muted">
                  Exam cost
                </dt>
                <dd className="mt-1 text-sm font-medium">{cert.examCost}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-muted">
                  Typical study time
                </dt>
                <dd className="mt-1 text-sm font-medium">{cert.studyTime}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wide text-muted">
                  Difficulty
                </dt>
                <dd className="mt-1 text-sm font-medium">{cert.difficulty}</dd>
              </div>
            </dl>

            <div className="mt-5 rounded-xl border-2 border-border bg-surface-muted p-4">
              <h3 className="text-sm font-bold">Where this fits for career changers</h3>
              <p className="mt-1 text-sm font-medium text-muted">
                {cert.startingOrder}
              </p>
            </div>

            <div className="mt-5">
              <h3 className="text-sm font-bold">Free study resources</h3>
              <ul className="mt-3 grid gap-3">
                {cert.resources.map((resource) => (
                  <li key={resource.url}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline decoration-2 underline-offset-4"
                    >
                      {resource.name}
                    </a>
                    <p className="mt-1 text-sm font-medium text-muted">
                      {resource.note}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <FeedbackWidget
              contentType="certification"
              slug={cert.id}
              heading={`Was this ${cert.name} guide helpful?`}
            />
          </article>
        ))}
      </div>
    </div>
  );
}
