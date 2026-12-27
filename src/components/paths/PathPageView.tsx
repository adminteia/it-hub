"use client";

import Link from "next/link";
import { useState } from "react";
import PenLink from "@/components/site/PenLink";
import SiteChrome from "@/components/site/SiteChrome";
import TiltZone, { tiltFlat, tiltMove } from "@/components/site/TiltZone";
import { getPathPage, type PathPage } from "@/data/pathPages";

function GameChoices({
  page,
  pick,
  onPick,
}: {
  page: PathPage;
  pick: number;
  onPick: (index: number) => void;
}) {
  const labels = gameLabels(page.slug);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {labels.map((label, index) => {
        const on = pick === index;
        const right = index === page.gameRight;
        return (
          <button
            key={label}
            type="button"
            className={`nx-brk nx-path-choice${on ? (right ? " is-right" : " is-wrong") : ""}`}
            aria-pressed={on}
            onClick={() => onPick(index)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

function gameLabels(slug: PathPage["slug"]): string[] {
  switch (slug) {
    case "help-desk":
      return [
        "Can you open any website, or is it just one page?",
        "Please restart your computer.",
        "I'll send someone over tomorrow.",
      ];
    case "networking":
      return ["Internet", "Router", "First floor switch", "Second floor switch"];
    case "cloud":
      return [
        "Website server — $46 last month, $48 this month",
        "File storage — $12 last month, $12 this month",
        "test-server-2 — $0 last month, $212 this month",
        "Database — $61 last month, $64 this month",
      ];
    case "cybersecurity":
      return [
        "Payroll Team payroll@lakeside-payro11.example",
        "Hi Jordan,",
        "Confirm your bank details by 5 PM today or you will not be paid.",
        "Thanks, Lakeside Dental Payroll",
      ];
    case "medical-coding":
      return [
        "S52.502A — Left wrist, first visit",
        "S52.501D — Right wrist, follow-up visit",
        "S52.501A — Right wrist, first visit",
      ];
    case "data-center":
      return [
        "Pull slot 2, like the ticket says",
        "Pull slot 1, where the light is",
        "Stop and check with whoever wrote the ticket",
      ];
    case "telecom":
      return [
        "Plug the dead phone into desk 5's cable",
        "Order a new phone for desk 4",
        "Restart the whole phone system",
      ];
    case "health-it":
      return [
        "The lab equipment",
        "The access settings for nurses",
        "One nurse's computer",
      ];
    case "data-entry":
      return [
        "Name: Maria Ortega / Maria Ortega",
        "Birthday: 03/14/1988 / 03/14/1988",
        "Phone: 555-0142 / 555-0142",
        "ZIP code: 71105 / 71150",
      ];
    case "web-design":
      return ["Button A: Submit", "Button B: Click here", "Button C: Book a table"];
  }
}

export default function PathPageView({ page }: { page: PathPage }) {
  const [pick, setPick] = useState(-1);
  const related = page.related
    .map((item) => getPathPage(item.slug))
    .filter((item): item is PathPage => Boolean(item));

  return (
    <SiteChrome>
      <main>
        <section className="nx-path-hero" style={{ background: page.color }}>
          <div className="nx-path-hero-inner" style={{ display: "flex", flexDirection: "column", gap: "clamp(28px, 3vw, 44px)" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 48px", alignItems: "center" }}>
              <div style={{ flex: "3 1 340px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20, alignItems: "flex-start" }}>
                <PenLink href="/#paths">All paths</PenLink>
                <h1>{page.name}</h1>
                <p style={{ margin: 0, fontSize: "clamp(18px, 1.6vw, 22px)", lineHeight: 1.45, fontWeight: 600, maxWidth: 600 }}>
                  {page.intro}
                </p>
                <Link href="/quiz" className="nx-btn-dark">
                  Build my roadmap
                </Link>
              </div>
              <div style={{ flex: "2 1 240px", display: "grid", placeItems: "center" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={page.pic} alt="" style={{ width: "clamp(200px, 30vw, 420px)", height: "clamp(200px, 30vw, 420px)" }} />
              </div>
            </div>
            <div className="nx-path-facts">
              {page.facts.map((fact) => (
                <div key={fact.label} style={{ borderTop: "4px solid #17151c", paddingTop: 12 }}>
                  <div style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: "clamp(30px, 3.2vw, 42px)", lineHeight: 1.05 }}>
                    {fact.value}
                  </div>
                  <div style={{ fontWeight: 600, marginTop: 4 }}>{fact.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="nx-path-section" style={{ display: "flex", flexWrap: "wrap", gap: "24px 64px" }}>
          <div style={{ flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 16 }}>
            <h2 style={{ margin: 0, fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: "clamp(30px, 3.2vw, 42px)" }}>{page.gameTitle}</h2>
            <p style={{ margin: 0, fontSize: 19, color: "var(--nx-soft)", maxWidth: 440 }}>{page.gamePrompt}</p>
          </div>
          <div style={{ flex: "1.4 1 420px", minWidth: "min(100%, 320px)" }}>
            <div style={{ background: "#ffffff", color: "#17151c", borderRadius: 26, padding: "clamp(20px, 2.4vw, 32px)" }}>
              <GameChoices page={page} pick={pick} onPick={setPick} />
            </div>
            <div aria-live="polite">
              {pick >= 0 ? (
                <div style={{ background: "var(--nx-card)", borderRadius: 20, padding: "18px 22px", marginTop: 12 }}>
                  <div style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 21 }}>
                    {pick === page.gameRight ? "You got it" : "Not quite"}
                  </div>
                  <div style={{ marginTop: 4 }}>{page.gameMessages[pick]}</div>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section className="nx-path-section" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <h2 style={{ margin: 0, fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: "clamp(30px, 3.2vw, 42px)" }}>What fills the day</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: "24px 36px" }}>
            {page.day.map((item) => (
              <div key={item.title}>
                <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 23 }}>{item.title}</h3>
                <p style={{ margin: 0, color: "var(--nx-soft)" }}>{item.text}</p>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: 12 }}>
            <div style={{ background: page.color, color: "#17151c", borderRadius: 26, padding: 26 }}>
              <h3 style={{ margin: "0 0 10px", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 25 }}>You&apos;ll probably like it if</h3>
              <ul style={{ margin: 0, paddingLeft: 20, fontSize: 17, fontWeight: 600, display: "flex", flexDirection: "column", gap: 6 }}>
                {page.likes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div style={{ background: "var(--nx-card)", borderRadius: 26, padding: 26 }}>
              <h3 style={{ margin: "0 0 10px", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 25 }}>It might not be for you if</h3>
              <ul style={{ margin: 0, paddingLeft: 20, fontSize: 17, fontWeight: 500, display: "flex", flexDirection: "column", gap: 6 }}>
                {page.nots.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="nx-path-section" style={{ display: "flex", flexWrap: "wrap", gap: "36px 64px" }}>
          <div style={{ flex: "1.5 1 400px", minWidth: "min(100%, 320px)" }}>
            <h2 style={{ margin: "0 0 28px", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: "clamp(30px, 3.2vw, 42px)" }}>How to get there</h2>
            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {page.steps.map((step, index) => (
                <li key={step.title} style={{ display: "flex", gap: 20 }}>
                  <div style={{ flex: "none", display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ width: 56, height: 56, borderRadius: "50%", background: page.color, color: "#17151c", display: "grid", placeItems: "center", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 24 }}>
                      {index + 1}
                    </div>
                    {index < page.steps.length - 1 ? <div aria-hidden="true" style={{ flex: 1, width: 8, background: page.color }} /> : null}
                  </div>
                  <div style={{ padding: index < page.steps.length - 1 ? "10px 0 34px" : "10px 0 0" }}>
                    <h3 style={{ margin: "0 0 6px", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 26 }}>{step.title}</h3>
                    <p style={{ margin: 0, fontSize: 17, color: "var(--nx-soft)", maxWidth: 560 }}>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div style={{ flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "var(--nx-card)", borderRadius: 26, padding: 24 }}>
              <h3 style={{ margin: "0 0 8px", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 22 }}>Just graduated?</h3>
              <p style={{ margin: 0 }}>{page.grad}</p>
            </div>
            <div style={{ background: "var(--nx-card)", borderRadius: 26, padding: 24 }}>
              <h3 style={{ margin: "0 0 8px", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 22 }}>Changing careers?</h3>
              <p style={{ margin: 0 }}>{page.career}</p>
            </div>
            <div style={{ background: "var(--nx-card)", borderRadius: 26, padding: 24 }}>
              <h3 style={{ margin: "0 0 14px", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 22 }}>Job titles to search for</h3>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
                {page.titles.map((title) => (
                  <li key={title} style={{ background: "var(--nx-bg)", borderRadius: 99, padding: "8px 16px", fontWeight: 600, fontSize: 15 }}>
                    {title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="nx-path-section" style={{ display: "flex", flexWrap: "wrap", gap: "24px 64px" }}>
          <div style={{ flex: "1 1 320px", minWidth: 0 }}>
            <h2 style={{ margin: "0 0 14px", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: "clamp(30px, 3.2vw, 42px)" }}>What it pays</h2>
            <p style={{ margin: 0, fontSize: 17, color: "var(--nx-soft)", maxWidth: 460 }}>{page.payIntro}</p>
          </div>
          <div style={{ flex: "1.4 1 420px", minWidth: "min(100%, 320px)", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 24 }}>{page.payHalf}</div>
            <div role="img" aria-label={page.payAria} style={{ height: 44, borderRadius: 14, background: "var(--nx-card)", position: "relative" }}>
              <div style={{ position: "absolute", top: 0, bottom: 0, left: `${page.barLeft}%`, width: `${page.barWidth}%`, background: page.color, borderRadius: 14 }}>
                <div style={{ position: "absolute", top: -8, bottom: -8, left: `${page.medianLeft}%`, width: 6, borderRadius: 3, background: "var(--nx-ink)", boxShadow: "0 0 0 3px var(--nx-bg)" }} />
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--nx-soft)" }}>
              {page.payScale.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
            <p style={{ margin: 0 }}>{page.payRange}</p>
            <p style={{ margin: 0, fontSize: 14, color: "var(--nx-soft)" }}>{page.paySource}</p>
          </div>
        </section>

        <TiltZone className="nx-path-section">
          <h2 style={{ margin: "0 0 20px", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: "clamp(30px, 3.2vw, 42px)" }}>Other paths that connect</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 290px), 1fr))", gap: 12, paddingBottom: 48 }}>
            {page.related.map((item) => {
              const relatedPage = related.find((entry) => entry.slug === item.slug);
              return (
                <Link
                  key={item.slug}
                  href={`/${item.slug}`}
                  className="nx-tilt"
                  onMouseMove={tiltMove}
                  onMouseLeave={tiltFlat}
                  style={{ position: "relative", overflow: "hidden", minHeight: 200, boxSizing: "border-box", borderRadius: 26, background: relatedPage?.color ?? "#f5bb52", color: "#17151c", textDecoration: "none", padding: 22, display: "flex", flexDirection: "column", gap: 6 }}
                >
                  <span style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 28 }}>{item.name}</span>
                  <span style={{ fontWeight: 600, maxWidth: 230 }}>{item.like}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.pic} alt="" style={{ position: "absolute", right: 10, bottom: 4, width: 108, height: 108 }} />
                </Link>
              );
            })}
          </div>
        </TiltZone>
      </main>
      <section className="nx-quiz-band">
        <div className="nx-quiz-inner">
          <h2>Not sure this is the one?</h2>
          <Link href="/quiz" className="nx-btn-dark" style={{ minHeight: 64, fontSize: 20, padding: "0 34px" }}>
            Take the 2-minute quiz
          </Link>
        </div>
      </section>
    </SiteChrome>
  );
}
