"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import PortfolioSite from "@/components/PortfolioSite";
import {
  emptyProject,
  emptyPortfolio,
  joinList,
  normalizeHttpUrl,
  parsePortfolioData,
  parsePortfolioPublishResponse,
  PORTFOLIO_LIMITS,
  PORTFOLIO_THEME_LABELS,
  PORTFOLIO_THEMES,
  slugifyName,
  slugValidationError,
  splitList,
  type PortfolioData,
  type PortfolioProject,
  type PortfolioTheme,
} from "@/lib/portfolio";
import {
  setPortfolioDraft,
  setPortfolioSlugDraft,
  usePortfolioDraft,
  usePortfolioSlugDraft,
} from "@/lib/portfolioDraft";
import { gradePortfolio } from "@/lib/portfolioGrader";
import {
  generatePortfolioHtml,
  portfolioDownloadFilename,
} from "@/lib/portfolioHtml";
import { SAMPLE_PORTFOLIO } from "@/lib/portfolioSample";

type PublishStatus = "idle" | "loading" | "success" | "error";

function CommaListField({
  id,
  values,
  onChange,
}: {
  id: string;
  values: string[];
  onChange: (values: string[]) => void;
}) {
  const joined = joinList(values);
  const [text, setText] = useState(joined);
  const lastCommitted = useRef(joined);

  useEffect(() => {
    if (joined !== lastCommitted.current) {
      setText(joined);
      lastCommitted.current = joined;
    }
  }, [joined]);

  return (
    <input
      id={id}
      className="doodle-input w-full px-3 py-2 text-sm font-medium"
      value={text}
      onChange={(event) => {
        const nextText = event.target.value;
        const nextValues = splitList(nextText);
        setText(nextText);
        lastCommitted.current = joinList(nextValues);
        onChange(nextValues.slice(0, PORTFOLIO_LIMITS.skillsCount));
      }}
    />
  );
}

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold">
        {label}
      </label>
      {hint ? <p className="mt-1 text-xs font-medium text-muted">{hint}</p> : null}
      <div className="mt-2">{children}</div>
    </div>
  );
}

export default function PortfolioBuilderForm() {
  const draft = usePortfolioDraft();
  const slugDraft = usePortfolioSlugDraft();
  const [publishStatus, setPublishStatus] = useState<PublishStatus>("idle");
  const [publishMessage, setPublishMessage] = useState("");
  const [publishedUrl, setPublishedUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const grade = useMemo(() => gradePortfolio(draft), [draft]);
  const previewSlug = slugDraft.trim() || slugifyName(draft.fullName || "career-changer");
  const slugError = slugDraft.trim() ? slugValidationError(slugDraft) : null;

  function update(patch: Partial<PortfolioData>) {
    setPortfolioDraft({ ...draft, ...patch });
    if (publishStatus !== "idle" && publishStatus !== "loading") {
      setPublishStatus("idle");
      setPublishMessage("");
    }
  }

  function updateProject(index: number, patch: Partial<PortfolioProject>) {
    const projects = draft.projects.map((project, projectIndex) =>
      projectIndex === index ? { ...project, ...patch } : project,
    );
    update({ projects });
  }

  function downloadHtml() {
    const html = generatePortfolioHtml(draft);
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = portfolioDownloadFilename(draft, previewSlug);
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  async function handlePublish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!draft.fullName.trim()) {
      setPublishStatus("error");
      setPublishMessage("Add your full name before publishing.");
      return;
    }

    if (slugError) {
      setPublishStatus("error");
      setPublishMessage(slugError);
      return;
    }

    const payloadData = parsePortfolioData({
      ...draft,
      github: draft.github ? normalizeHttpUrl(draft.github) ?? draft.github : "",
      linkedin: draft.linkedin ? normalizeHttpUrl(draft.linkedin) ?? draft.linkedin : "",
      projects: draft.projects.map((project) => ({
        ...project,
        url: project.url ? normalizeHttpUrl(project.url) ?? project.url : "",
      })),
    });

    if (!payloadData) {
      setPublishStatus("error");
      setPublishMessage(
        "Check field lengths, email, and URLs. GitHub, LinkedIn, and project links must be http(s) addresses.",
      );
      return;
    }

    setPublishStatus("loading");
    setPublishMessage("Publishing your portfolio…");
    setCopied(false);

    try {
      const response = await fetch("/api/portfolios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: slugDraft.trim() || undefined,
          data: payloadData,
        }),
      });

      let payload: unknown = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      const parsed = parsePortfolioPublishResponse(payload);
      if (parsed && "slug" in parsed) {
        const liveUrl = `${window.location.origin}${parsed.url}`;
        setPublishedUrl(liveUrl);
        setPublishStatus("success");
        setPublishMessage(
          `Published. Score ${parsed.score}/100, grade ${parsed.grade}.`,
        );
        return;
      }

      if (parsed && "ok" in parsed && parsed.ok === false) {
        setPublishStatus("error");
        setPublishMessage(parsed.error);
        return;
      }

      setPublishStatus("error");
      setPublishMessage("Could not publish this portfolio. Please try again.");
    } catch {
      setPublishStatus("error");
      setPublishMessage("Could not reach the publish service. Check your connection and try again.");
    }
  }

  async function copyPublishedUrl() {
    if (!publishedUrl) return;
    try {
      await navigator.clipboard.writeText(publishedUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form onSubmit={handlePublish} className="grid gap-8 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
      <div className="space-y-6">
        <section className="doodle-card p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold">Your story</h2>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="doodle-pill bg-surface px-3 py-1 text-xs font-bold"
                onClick={() => {
                  setPortfolioDraft(SAMPLE_PORTFOLIO);
                  setPortfolioSlugDraft("jordan-hale");
                }}
              >
                Load sample
              </button>
              <button
                type="button"
                className="doodle-pill bg-surface px-3 py-1 text-xs font-bold"
                onClick={() => {
                  setPortfolioDraft(emptyPortfolio());
                  setPortfolioSlugDraft("");
                  setPublishedUrl("");
                  setPublishStatus("idle");
                  setPublishMessage("");
                }}
              >
                Clear draft
              </button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="fullName" label="Full name">
              <input
                id="fullName"
                className="doodle-input w-full px-3 py-2 text-sm font-medium"
                value={draft.fullName}
                maxLength={PORTFOLIO_LIMITS.fullName}
                onChange={(event) => update({ fullName: event.target.value })}
                autoComplete="name"
              />
            </Field>
            <Field id="targetRole" label="Target tech role" hint="One first-job title is enough.">
              <input
                id="targetRole"
                className="doodle-input w-full px-3 py-2 text-sm font-medium"
                value={draft.targetRole}
                maxLength={PORTFOLIO_LIMITS.targetRole}
                onChange={(event) => update({ targetRole: event.target.value })}
                placeholder="IT Support Specialist"
              />
            </Field>
            <Field id="previousIndustry" label="Previous industry">
              <input
                id="previousIndustry"
                className="doodle-input w-full px-3 py-2 text-sm font-medium"
                value={draft.previousIndustry}
                maxLength={PORTFOLIO_LIMITS.previousIndustry}
                onChange={(event) => update({ previousIndustry: event.target.value })}
                placeholder="Healthcare, education, retail…"
              />
            </Field>
            <Field id="previousRole" label="Previous role">
              <input
                id="previousRole"
                className="doodle-input w-full px-3 py-2 text-sm font-medium"
                value={draft.previousRole}
                maxLength={PORTFOLIO_LIMITS.previousRole}
                onChange={(event) => update({ previousRole: event.target.value })}
                placeholder="Nurse, teacher, shift lead…"
              />
            </Field>
          </div>
          <div className="mt-4 grid gap-4">
            <Field
              id="headline"
              label="Headline"
              hint="Name the jump, not just a job title."
            >
              <input
                id="headline"
                className="doodle-input w-full px-3 py-2 text-sm font-medium"
                value={draft.headline}
                maxLength={PORTFOLIO_LIMITS.headline}
                onChange={(event) => update({ headline: event.target.value })}
              />
            </Field>
            <Field
              id="bio"
              label="Bio"
              hint="3–5 sentences: where you come from, what transfers, and the role you want."
            >
              <textarea
                id="bio"
                rows={5}
                className="doodle-input w-full px-3 py-2 text-sm font-medium"
                value={draft.bio}
                maxLength={PORTFOLIO_LIMITS.bio}
                onChange={(event) => update({ bio: event.target.value })}
              />
            </Field>
          </div>
        </section>

        <section className="doodle-card p-5 sm:p-6">
          <h2 className="font-heading text-lg font-bold">Skills and certifications</h2>
          <div className="mt-4 grid gap-4">
            <Field
              id="transferableSkills"
              label="Transferable skills"
              hint="Separate with commas. Aim for at least three."
            >
              <CommaListField
                id="transferableSkills"
                values={draft.transferableSkills}
                onChange={(transferableSkills) => update({ transferableSkills })}
              />
            </Field>
            <Field
              id="techSkills"
              label="Tech skills"
              hint="Name tools you can actually use, even as a beginner."
            >
              <CommaListField
                id="techSkills"
                values={draft.techSkills}
                onChange={(techSkills) => update({ techSkills })}
              />
            </Field>
            <Field
              id="certifications"
              label="Certifications"
              hint="Earned or in progress both count."
            >
              <CommaListField
                id="certifications"
                values={draft.certifications}
                onChange={(certifications) => update({ certifications })}
              />
            </Field>
          </div>
        </section>

        <section className="doodle-card p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-bold">Projects</h2>
            <button
              type="button"
              className="doodle-pill bg-surface px-3 py-1 text-xs font-bold"
              disabled={draft.projects.length >= PORTFOLIO_LIMITS.projectsMax}
              onClick={() => update({ projects: [...draft.projects, emptyProject()] })}
            >
              Add project
            </button>
          </div>
          <div className="space-y-5">
            {draft.projects.map((project, index) => (
              <fieldset key={index} className="rounded-xl border-2 border-border p-4">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <legend className="text-sm font-bold">Project {index + 1}</legend>
                  {draft.projects.length > 1 ? (
                    <button
                      type="button"
                      className="text-xs font-bold underline decoration-2 underline-offset-4"
                      onClick={() =>
                        update({
                          projects: draft.projects.filter((_, projectIndex) => projectIndex !== index),
                        })
                      }
                    >
                      Remove
                    </button>
                  ) : null}
                </div>
                <div className="grid gap-3">
                  <Field id={`project-title-${index}`} label="Title">
                    <input
                      id={`project-title-${index}`}
                      className="doodle-input w-full px-3 py-2 text-sm font-medium"
                      value={project.title}
                      maxLength={PORTFOLIO_LIMITS.projectTitle}
                      onChange={(event) => updateProject(index, { title: event.target.value })}
                    />
                  </Field>
                  <Field id={`project-summary-${index}`} label="Summary">
                    <textarea
                      id={`project-summary-${index}`}
                      rows={3}
                      className="doodle-input w-full px-3 py-2 text-sm font-medium"
                      value={project.summary}
                      maxLength={PORTFOLIO_LIMITS.projectSummary}
                      onChange={(event) => updateProject(index, { summary: event.target.value })}
                    />
                  </Field>
                  <Field id={`project-stack-${index}`} label="Tech stack">
                    <input
                      id={`project-stack-${index}`}
                      className="doodle-input w-full px-3 py-2 text-sm font-medium"
                      value={project.techStack}
                      maxLength={PORTFOLIO_LIMITS.projectTechStack}
                      onChange={(event) => updateProject(index, { techStack: event.target.value })}
                    />
                  </Field>
                  <Field id={`project-impact-${index}`} label="Impact">
                    <textarea
                      id={`project-impact-${index}`}
                      rows={2}
                      className="doodle-input w-full px-3 py-2 text-sm font-medium"
                      value={project.impact}
                      maxLength={PORTFOLIO_LIMITS.projectImpact}
                      onChange={(event) => updateProject(index, { impact: event.target.value })}
                    />
                  </Field>
                  <Field
                    id={`project-url-${index}`}
                    label="Live or repo URL"
                    hint="GitHub, a lab write-up, or a demo link."
                  >
                    <input
                      id={`project-url-${index}`}
                      className="doodle-input w-full px-3 py-2 text-sm font-medium"
                      value={project.url}
                      maxLength={PORTFOLIO_LIMITS.url}
                      onChange={(event) => updateProject(index, { url: event.target.value })}
                    />
                  </Field>
                </div>
              </fieldset>
            ))}
          </div>
        </section>

        <section className="doodle-card p-5 sm:p-6">
          <h2 className="font-heading text-lg font-bold">Contact, theme, and publish</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field id="email" label="Contact email">
              <input
                id="email"
                type="email"
                className="doodle-input w-full px-3 py-2 text-sm font-medium"
                value={draft.email}
                maxLength={PORTFOLIO_LIMITS.email}
                onChange={(event) => update({ email: event.target.value })}
                autoComplete="email"
              />
            </Field>
            <Field id="github" label="GitHub URL">
              <input
                id="github"
                className="doodle-input w-full px-3 py-2 text-sm font-medium"
                value={draft.github}
                maxLength={PORTFOLIO_LIMITS.url}
                onChange={(event) => update({ github: event.target.value })}
              />
            </Field>
            <Field id="linkedin" label="LinkedIn URL">
              <input
                id="linkedin"
                className="doodle-input w-full px-3 py-2 text-sm font-medium"
                value={draft.linkedin}
                maxLength={PORTFOLIO_LIMITS.url}
                onChange={(event) => update({ linkedin: event.target.value })}
              />
            </Field>
            <Field
              id="slug"
              label="Custom slug (optional)"
              hint={`Live URL: /p/${previewSlug}`}
            >
              <input
                id="slug"
                className="doodle-input w-full px-3 py-2 text-sm font-medium"
                value={slugDraft}
                onChange={(event) => setPortfolioSlugDraft(event.target.value.toLowerCase())}
                placeholder={slugifyName(draft.fullName || "your-name")}
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
              />
              {slugError ? (
                <p className="mt-2 text-xs font-bold text-coral" role="alert">
                  {slugError}
                </p>
              ) : null}
            </Field>
          </div>

          <fieldset className="mt-5">
            <legend className="text-sm font-bold">Theme</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {PORTFOLIO_THEMES.map((theme) => (
                <button
                  key={theme}
                  type="button"
                  className={`doodle-pill px-3 py-1.5 text-xs font-bold${
                    draft.theme === theme ? " on-accent" : ""
                  }`}
                  style={{
                    background: draft.theme === theme ? "var(--yellow)" : "var(--surface)",
                  }}
                  aria-pressed={draft.theme === theme}
                  onClick={() => update({ theme: theme as PortfolioTheme })}
                >
                  {PORTFOLIO_THEME_LABELS[theme]}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              className="doodle-btn on-accent px-4 py-2 text-sm"
              style={{ background: "var(--blue)" }}
              onClick={downloadHtml}
            >
              Download HTML
            </button>
            <button
              type="submit"
              className="doodle-btn on-accent max-w-full px-4 py-2 text-sm break-all"
              style={{ background: "var(--green)" }}
              disabled={publishStatus === "loading"}
            >
              {publishStatus === "loading"
                ? "Publishing…"
                : `Publish to nxthop.io/p/${previewSlug}`}
            </button>
          </div>
          <p className="mt-3 text-xs font-medium text-muted">
            The grader is a rule-based checklist for first-job readiness. It does
            not use an AI model or API key. Download the HTML file to host it on
            GitHub Pages, Netlify, or Vercel.
          </p>
          {publishMessage ? (
            <p
              className={`mt-3 text-sm font-bold ${
                publishStatus === "error" ? "text-coral" : "text-foreground"
              }`}
              role={publishStatus === "error" ? "alert" : "status"}
            >
              {publishMessage}
            </p>
          ) : null}
          {publishedUrl ? (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <a
                href={publishedUrl}
                className="text-sm font-bold underline decoration-2 underline-offset-4"
              >
                {publishedUrl}
              </a>
              <button
                type="button"
                className="doodle-pill bg-surface px-3 py-1 text-xs font-bold"
                onClick={copyPublishedUrl}
              >
                {copied ? "Copied" : "Copy link"}
              </button>
            </div>
          ) : null}
        </section>
      </div>

      <div className="space-y-6">
        <section className="doodle-card on-accent p-5" style={{ background: "var(--yellow)" }}>
          <p className="text-xs font-bold uppercase tracking-wide">First-job readiness</p>
          <div className="mt-2 flex items-end gap-3">
            <span className="font-heading text-5xl font-bold">{grade.score}</span>
            <span className="mb-1 font-bold">/ 100 · Grade {grade.grade}</span>
          </div>
          <div
            className="mt-4 h-3 overflow-hidden rounded-full border-2 border-border bg-surface"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={grade.score}
            aria-label="Portfolio score"
          >
            <div className="h-full bg-green" style={{ width: `${grade.score}%` }} />
          </div>
        </section>

        <section className="space-y-3">
          {grade.categories.map((category) => (
            <div key={category.id} className="doodle-card p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold">{category.label}</h3>
                <span className="doodle-pill bg-surface px-2.5 py-0.5 text-xs font-bold">
                  {category.score}/{category.maxScore}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-medium text-muted">{category.summary}</p>
            </div>
          ))}
        </section>

        <section className="doodle-card p-5">
          <h2 className="font-heading text-lg font-bold">Actionable checklist</h2>
          {grade.fixes.length === 0 ? (
            <p className="mt-2 text-sm font-medium text-muted">
              No remaining checklist fixes. You can still tighten wording before you apply.
            </p>
          ) : (
            <ol className="mt-3 space-y-3">
              {grade.fixes.map((fix) => (
                <li key={fix.id}>
                  <p className="text-sm font-bold">
                    {fix.title}{" "}
                    <span className="doodle-pill ml-1 bg-surface px-2 py-0.5 text-[10px] uppercase">
                      {fix.priority}
                    </span>
                  </p>
                  <p className="mt-1 text-sm font-medium text-muted">{fix.detail}</p>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section>
          <h2 className="font-heading mb-3 text-lg font-bold">Live site preview</h2>
          <div className="doodle-card overflow-hidden p-2">
            <PortfolioSite data={draft} />
          </div>
        </section>
      </div>
    </form>
  );
}
