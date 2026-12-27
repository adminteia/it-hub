"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ArrowRelay from "@/components/site/ArrowRelay";
import PenLink from "@/components/site/PenLink";
import PlusMark from "@/components/site/PlusMark";
import SiteChrome from "@/components/site/SiteChrome";
import { getHomeBackground } from "@/data/homeRoutes";
import {
  flattenRoadmapTasks,
  formatStudyTime,
  getMyRoadmap,
  HOURS_PER_WEEK,
  SAMPLE_ROADMAP_SLUG,
  SAMPLE_START,
} from "@/data/myRoadmaps";
import {
  pathPageFromQuizSlug,
  type PathPageSlug,
} from "@/data/pathPages";
import {
  readHomeBackground,
  saveMyRoadmapProgress,
  useMyRoadmapProgress,
} from "@/lib/myRoadmapProgress";
import { useQuizResult } from "@/lib/quizProgress";
import { useLocalSession } from "@/lib/session";

const PTS: Array<[number, number]> = [
  [100, 205],
  [350, 85],
  [600, 205],
  [850, 85],
  [1100, 205],
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

function cubic(a: number, b: number, t: number) {
  const m = 1 - t;
  const mid = (a + b) / 2;
  return m * m * m * a + 3 * m * m * t * mid + 3 * m * t * t * mid + t * t * t * b;
}

export default function MyRoadmapPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sample = searchParams.get("sample") === "1";
  const quiz = useQuizResult();
  const stored = useMyRoadmapProgress();
  const session = useLocalSession();
  const mounted = useMounted();
  const [open, setOpen] = useState<number | null>(null);
  const [draftChecked, setDraftChecked] = useState<string[] | null>(null);
  const [draftPace, setDraftPace] = useState<number | null>(null);
  const [emailDraft, setEmailDraft] = useState<string | null>(null);
  const [sendState, setSendState] = useState<0 | 1 | 2>(0);
  const [sendError, setSendError] = useState<string | null>(null);

  const pathSlug: PathPageSlug | null = useMemo(() => {
    if (sample) return SAMPLE_ROADMAP_SLUG;
    if (!quiz) return null;
    return pathPageFromQuizSlug(quiz.matchedPath) ?? null;
  }, [quiz, sample]);

  useEffect(() => {
    if (mounted && !sample && !quiz) {
      router.replace("/quiz");
    }
  }, [mounted, quiz, router, sample]);

  const storedForPath =
    stored && pathSlug && stored.pathSlug === pathSlug ? stored : null;
  const checked =
    draftChecked ??
    storedForPath?.checkedTaskIds ??
    (sample ? ["0-0", "0-1", "0-2", "0-3", "1-0"] : []);
  const paceHours = draftPace ?? storedForPath?.hoursPerWeek ?? 5;
  const paceIndex = Math.max(
    0,
    HOURS_PER_WEEK.indexOf(paceHours as (typeof HOURS_PER_WEEK)[number]),
  );
  const email = emailDraft ?? session?.email ?? "";
  const openStop = open ?? (sample ? 1 : 0);

  const roadmap = pathSlug ? getMyRoadmap(pathSlug) : null;
  const backgroundId = sample ? SAMPLE_START : readHomeBackground();
  const background = backgroundId ? getHomeBackground(backgroundId) : undefined;
  const startLabel = sample
    ? "retail"
    : (background?.name ?? background?.now ?? "where you are");

  const flat = roadmap ? flattenRoadmapTasks(roadmap) : [];
  const has = (id: string) => checked.includes(id);
  const part = roadmap
    ? roadmap.stops.map((stop) =>
        stop.tasks.length
          ? stop.tasks.filter((task) => has(task.id)).length / stop.tasks.length
          : 0,
      )
    : [];
  let current = 0;
  while (roadmap && current < 4 && part[current] === 1) current += 1;
  const fraction = current < 4 ? (part[current] ?? 0) : 0;
  const pos = (current + fraction) / 4;
  const a = PTS[current] ?? PTS[0];
  const b = PTS[Math.min(current + 1, 4)];
  const youX = cubic(a[0], b[0], fraction);
  const youY =
    cubic(a[1], b[1], fraction) - (fraction === 0 ? 52 : 0);
  const pace = HOURS_PER_WEEK[paceIndex] ?? 5;
  const hoursLeft = (maxStop: number) =>
    flat
      .filter((task) => task.stop <= maxStop && !has(task.id))
      .reduce((sum, task) => sum + task.hours, 0);
  const nextTask = flat.find((task) => !has(task.id));

  function persist(nextChecked: string[], nextPace = pace) {
    if (!pathSlug) return;
    saveMyRoadmapProgress({
      pathSlug,
      checkedTaskIds: nextChecked,
      hoursPerWeek: nextPace,
    });
  }

  function toggleTask(id: string) {
    if (!roadmap) return;
    const on = checked.includes(id);
    const next = on ? checked.filter((item) => item !== id) : [...checked, id];
    const stop = Number(id.split("-")[0]);
    const full = roadmap.stops[stop]?.tasks.every((task) => next.includes(task.id));
    setDraftChecked(next);
    persist(next);
    if (!on && full && stop < 3) setOpen(stop + 1);
  }

  async function sendCopy() {
    if (sendState !== 0 || !roadmap || !pathSlug) return;
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setSendError("Enter a valid email address.");
      return;
    }
    setSendError(null);
    setSendState(1);
    try {
      const response = await fetch("/api/roadmap/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          pathSlug,
          pathTitle: roadmap.title,
          hoursPerWeek: pace,
          checkedTaskIds: checked,
          summary: `${roadmap.title}. ${checked.length} of ${flat.length} tasks done. ${hoursLeft(roadmap.certStop)} hours left toward ${roadmap.certLabel}.`,
        }),
      });
      const payload: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const error =
          payload &&
          typeof payload === "object" &&
          "error" in payload &&
          typeof payload.error === "string"
            ? payload.error
            : "The email could not be sent. Please try again.";
        setSendError(error);
        setSendState(0);
        return;
      }
      setSendState(2);
      window.setTimeout(() => setSendState(0), 2600);
    } catch {
      setSendError("The email could not be sent. Please try again.");
      setSendState(0);
    }
  }

  if (!mounted || !roadmap) {
    return (
      <SiteChrome current="roadmap">
        <main className="nx-wrap" style={{ padding: "48px 16px" }}>
          <p>Loading your roadmap…</p>
        </main>
      </SiteChrome>
    );
  }

  const startPic = background?.pic ?? "/art/retail.svg";
  const stops = roadmap.stops.map((stop, index) =>
    index === 0 ? { ...stop, pic: startPic } : stop,
  );

  return (
    <SiteChrome current="roadmap">
      <main>
        <section className="nx-rm-hero" style={{ background: roadmap.color }}>
          <div className="nx-rm-hero-inner" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 56px", alignItems: "end", justifyContent: "space-between" }}>
              <div style={{ flex: "2 1 340px", minWidth: 0 }}>
                <h1>{roadmap.title}</h1>
                <p style={{ margin: "16px 0 0", fontSize: 19, fontWeight: 600, maxWidth: 520 }}>
                  Starting from {startLabel}. Check things off and watch the line catch up.
                </p>
              </div>
              <div style={{ flex: "0 1 300px", display: "flex", flexDirection: "column", gap: 14 }}>
                <div aria-live="polite" style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 40, lineHeight: 1, letterSpacing: "-0.03em" }}>
                  {checked.length} of {flat.length} done
                </div>
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    void sendCopy();
                  }}
                  style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 280 }}
                >
                  <label htmlFor="roadmap-email" style={{ fontWeight: 700 }}>
                    Email for your copy
                  </label>
                  <input
                    id="roadmap-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmailDraft(event.target.value)}
                    placeholder="you@example.com"
                    style={{
                      minHeight: 48,
                      border: 0,
                      borderRadius: 16,
                      padding: "0 14px",
                      font: "inherit",
                      background: "rgba(255,255,255,0.7)",
                      color: "#17151c",
                    }}
                  />
                  <button
                    type="submit"
                    className="nx-sent"
                    aria-live="polite"
                    aria-label={["Email me a copy", "Sending", "Sent"][sendState]}
                    style={{
                      height: 56,
                      width: "100%",
                      border: 0,
                      borderRadius: 99,
                      background: sendState === 2 ? "#40dfc0" : "#17151c",
                      color: sendState === 2 ? "#17151c" : "#ffffff",
                      font: "inherit",
                      fontWeight: 700,
                      fontSize: 18,
                      cursor: "pointer",
                    }}
                  >
                    <span
                      className="nx-sent-track"
                      aria-hidden="true"
                      style={{ transform: `translateY(-${sendState * 56}px)` }}
                    >
                      <span style={{ display: "block", height: 56, lineHeight: "56px" }}>Email me a copy</span>
                      <span style={{ display: "block", height: 56, lineHeight: "56px" }}>Sending</span>
                      <span style={{ display: "flex", height: 56, alignItems: "center", justifyContent: "center", gap: 10 }}>
                        Sent
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 13l5 5 9-11" />
                        </svg>
                      </span>
                    </span>
                  </button>
                  {sendError ? (
                    <p className="nx-email-error" role="alert">
                      {sendError}
                    </p>
                  ) : null}
                </form>
              </div>
            </div>

            <div className="nx-rm-desktop-route" style={{ position: "relative", width: "100%", aspectRatio: "1200 / 330" }}>
              <svg viewBox="0 0 1200 330" fill="none" strokeLinecap="round" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                <path d="M100 205C225 205 225 85 350 85C475 85 475 205 600 205C725 205 725 85 850 85C975 85 975 205 1100 205" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="16" />
                <path
                  className="nx-trace"
                  d="M100 205C225 205 225 85 350 85C475 85 475 205 600 205C725 205 725 85 850 85C975 85 975 205 1100 205"
                  pathLength={1}
                  stroke="#17151c"
                  strokeWidth="16"
                  style={{ strokeDashoffset: 1 - pos }}
                />
              </svg>
              {stops.map((stop, index) => {
                const left = [8.33, 29.17, 50, 70.83, 91.67][index];
                const top = index % 2 === 0 ? 62.12 : 25.76;
                return (
                  <div
                    key={stop.name}
                    style={{
                      position: "absolute",
                      left: `${left}%`,
                      top: `${top}%`,
                      width: "clamp(108px, 14vw, 170px)",
                      textAlign: "center",
                      transform: "translate(-50%, calc(clamp(64px, 8.4vw, 104px) / -2))",
                    }}
                  >
                    <div
                      style={{
                        width: "clamp(64px, 8.4vw, 104px)",
                        height: "clamp(64px, 8.4vw, 104px)",
                        margin: "0 auto",
                        borderRadius: "50%",
                        boxSizing: "border-box",
                        border: "5px solid #17151c",
                        background: index <= current ? "#ffffff" : "#a9c4fa",
                        display: "grid",
                        placeItems: "center",
                        transform: index === current ? "scale(1.08)" : "none",
                        transition: "background 0.4s, transform 0.4s cubic-bezier(0.3, 1.6, 0.6, 1)",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={stop.pic} alt="" style={{ width: "62%", height: "62%" }} />
                    </div>
                    <div style={{ marginTop: 8, fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: "clamp(14px, 1.4vw, 19px)", lineHeight: 1.15 }}>
                      {stop.name}
                    </div>
                  </div>
                );
              })}
              <div style={{ position: "absolute", left: `${youX / 12}%`, top: `${youY / 3.3}%`, transition: "left 0.9s cubic-bezier(0.5, 0, 0.2, 1), top 0.9s cubic-bezier(0.5, 0, 0.2, 1)" }}>
                <div style={{ position: "absolute", transform: "translate(-50%, calc(-100% - 14px))", background: "#ff7352", borderRadius: 99, padding: "5px 14px", fontWeight: 700, whiteSpace: "nowrap" }}>
                  You
                </div>
                <div style={{ position: "absolute", width: 26, height: 26, margin: -13, boxSizing: "border-box", borderRadius: "50%", background: "#ff7352", border: "5px solid #17151c" }} />
              </div>
            </div>
          </div>
        </section>

        <section className="nx-rm-body nx-rm-layout">
          <div className="nx-rm-stops">
            <h2 style={{ margin: "0 0 22px", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: "clamp(30px, 3.2vw, 42px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
              Your stops
            </h2>
            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {stops.map((stop, index) => {
                const full = index < 4 ? part[index] === 1 : current === 4;
                const isOpen = openStop === index && stop.tasks.length > 0;
                const hours = stop.tasks.reduce((sum, task) => sum + task.hours, 0);
                return (
                  <li key={stop.name} style={{ display: "flex", gap: 16 }}>
                    <div aria-hidden="true" style={{ flex: "none", width: 48, display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <div style={{ width: 48, height: 48, borderRadius: "50%", boxSizing: "border-box", border: `4px solid ${full || index === current ? roadmap.color : "var(--nx-mode-line)"}`, background: full ? roadmap.color : "transparent", display: "grid", placeItems: "center" }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#17151c" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 13l5 5 9-11" pathLength={1} style={{ strokeDasharray: "1 1.2", strokeDashoffset: full ? 0 : 1.1, transition: "stroke-dashoffset 0.4s 0.2s" }} />
                        </svg>
                      </div>
                      {index < 4 ? (
                        <div style={{ flex: 1, width: 8, background: "var(--nx-card)" }}>
                          <div style={{ width: 8, height: `${(part[index] ?? 0) * 100}%`, background: roadmap.color, transition: "height 0.6s cubic-bezier(0.5, 0, 0.2, 1)" }} />
                        </div>
                      ) : null}
                    </div>
                    <div style={{ flex: 1, minWidth: 0, paddingBottom: 18 }}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpen(isOpen ? -1 : index)}
                        style={{ width: "100%", minHeight: 48, border: 0, background: "none", color: "inherit", font: "inherit", textAlign: "left", padding: 0, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, cursor: "pointer" }}
                      >
                        <span>
                          <span style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 25, lineHeight: 1.15, letterSpacing: "-0.02em", display: "block" }}>
                            {stop.name}
                          </span>
                          <span style={{ color: "var(--nx-soft)" }}>
                            {index === 4 ? "The goal" : full ? "Done" : index === current ? "You are here" : `About ${hours} hours`}
                          </span>
                        </span>
                        {index < 4 ? <PlusMark open={isOpen} /> : null}
                      </button>
                      <div className={`nx-fold${isOpen ? " is-open" : ""}`}>
                        <div>
                          <div style={{ paddingTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
                            {stop.tasks.map((task) => {
                              const on = has(task.id);
                              return (
                                <button
                                  key={task.id}
                                  type="button"
                                  role="checkbox"
                                  aria-checked={on}
                                  className="nx-rm-task"
                                  onClick={() => toggleTask(task.id)}
                                >
                                  <span className={`nx-check${on ? " is-on" : ""}`} aria-hidden="true">
                                    <span className="nx-check-fill" />
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#17151c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                      <path d="M6 13l4 4 8-10" pathLength={1} />
                                    </svg>
                                  </span>
                                  <span style={{ flex: 1, minWidth: 0, opacity: on ? 0.6 : 1 }}>{task.name}</span>
                                  <span style={{ flex: "none", color: "var(--nx-soft)", fontSize: 15, fontWeight: 500 }}>
                                    {task.hours} {task.hours === 1 ? "hour" : "hours"}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="nx-rm-side">
            <div className="nx-next-card">
              <div style={{ fontWeight: 700 }}>{nextTask ? "Do this next" : "All done"}</div>
              <div aria-live="polite" style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 30, lineHeight: 1.1, letterSpacing: "-0.02em" }}>
                {nextTask ? nextTask.name : "You made it. Go get that job."}
              </div>
              {nextTask ? (
                <button type="button" className="nx-btn-dark" onClick={() => toggleTask(nextTask.id)} style={{ minHeight: 54, fontSize: 17 }}>
                  Mark it done
                  <ArrowRelay />
                </button>
              ) : null}
            </div>
            <div className="nx-hours-card">
              <h2 style={{ margin: "0 0 14px", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 24, letterSpacing: "-0.02em" }}>
                Hours you have each week
              </h2>
              <div className="nx-hop" role="group" aria-label="Hours each week" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", padding: 5, borderRadius: 99, background: "var(--nx-bg)" }}>
                <div
                  className="nx-hop-pill"
                  aria-hidden="true"
                  style={{
                    left: `calc(5px + (100% - 10px) / 4 * ${paceIndex})`,
                    width: "calc((100% - 10px) / 4)",
                  }}
                />
                {HOURS_PER_WEEK.map((hours, index) => (
                  <button
                    key={hours}
                    type="button"
                    aria-pressed={index === paceIndex}
                    onClick={() => {
                      setDraftPace(hours);
                      persist(checked, hours);
                    }}
                    style={{
                      minHeight: 48,
                      border: 0,
                      background: "none",
                      font: "inherit",
                      fontWeight: 700,
                      padding: "0 2px",
                      cursor: "pointer",
                      position: "relative",
                      color: index === paceIndex ? "#17151c" : "inherit",
                      fontSize: 18,
                    }}
                  >
                    {hours}
                  </button>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 16, marginTop: 22 }} aria-live="polite">
                <div>
                  <div style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 30, lineHeight: 1.05 }}>
                    {formatStudyTime(hoursLeft(roadmap.firstJobStop), pace)}
                  </div>
                  <div style={{ color: "var(--nx-soft)" }}>{roadmap.firstJobLabel}</div>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 30, lineHeight: 1.05 }}>
                    {formatStudyTime(hoursLeft(roadmap.certStop), pace)}
                  </div>
                  <div style={{ color: "var(--nx-soft)" }}>{roadmap.certLabel}</div>
                </div>
              </div>
              <p style={{ margin: "16px 0 0", fontSize: 14, color: "var(--nx-soft)" }}>
                An estimate from the study hours left. Hiring can take longer.
              </p>
            </div>
            <div style={{ padding: "10px 4px" }}>
              <PenLink href="/learn">Find lessons for this step</PenLink>
            </div>
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
