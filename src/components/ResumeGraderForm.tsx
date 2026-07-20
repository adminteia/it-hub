"use client";

import { useState } from "react";
import { gradeResume, GradeResult } from "@/lib/resumeGrader";

const SAMPLE = `Jordan Smith
jordan.smith@email.com | (555) 123-4567 | linkedin.com/in/jordansmith

Education
CompTIA A+ Certified, 2026
Associate of Applied Science, Information Technology — City College

Experience
IT Help Desk Volunteer, City College — 2025-2026
- Resolved over 300 tickets covering password resets, printer setup, and network+ connectivity issues
- Documented recurring issues in a knowledge base, reducing repeat tickets by 20%
- Configured and deployed 40+ Windows workstations for the fall semester rollout
- Supported DNS and DHCP troubleshooting for lab network connectivity`;

export default function ResumeGraderForm() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<GradeResult | null>(null);

  function handleGrade() {
    setResult(gradeResume(text));
  }

  function loadSample() {
    setText(SAMPLE);
    setResult(null);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="resume" className="text-sm font-bold">
            Paste your resume text
          </label>
          <button
            onClick={loadSample}
            className="doodle-pill bg-surface px-3 py-1 text-xs font-bold"
          >
            Load sample
          </button>
        </div>
        <textarea
          id="resume"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={18}
          placeholder="Paste the full text of your resume here..."
          className="doodle-card w-full bg-surface p-3 text-sm font-medium outline-none"
          style={{ boxShadow: "3px 3px 0 0 var(--ink)" }}
        />
        <button
          onClick={handleGrade}
          disabled={!text.trim()}
          className="doodle-btn mt-4 px-4 py-2 text-sm disabled:opacity-40"
          style={{ background: "var(--purple)" }}
        >
          Grade my resume
        </button>
        <p className="mt-3 text-xs font-medium text-muted">
          This is a rule-based checklist (word count, keywords, structure) —
          not an AI reading comprehension of your resume. Use it as a first
          pass, not the final word.
        </p>
      </div>

      <div>
        {!result && (
          <div className="flex h-full items-center justify-center rounded-xl border-2 border-dashed border-border p-8 text-center text-sm font-medium text-muted">
            Your score and feedback will show up here.
          </div>
        )}
        {result && (
          <div>
            <div className="doodle-card mb-6 inline-flex items-end gap-3 px-5 py-3" style={{ background: "var(--yellow)" }}>
              <span className="font-heading text-5xl font-bold">{result.score}</span>
              <span className="mb-1 font-bold text-muted">/ {result.maxScore}</span>
            </div>
            <div className="space-y-3">
              {result.checks.map((check) => (
                <div key={check.id} className="doodle-card p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold">{check.label}</span>
                    <span
                      className="doodle-pill px-2.5 py-0.5 text-xs font-bold"
                      style={{
                        background: check.passed ? "var(--green)" : "var(--coral)",
                      }}
                    >
                      {check.passed ? "Pass" : "Needs work"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-muted">{check.feedback}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
