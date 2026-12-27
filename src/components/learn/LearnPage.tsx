"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import ArrowRelay from "@/components/site/ArrowRelay";
import PenLink from "@/components/site/PenLink";
import PlusMark from "@/components/site/PlusMark";
import SiteChrome from "@/components/site/SiteChrome";
import TiltZone, { tiltFlat, tiltMove } from "@/components/site/TiltZone";
import {
  LEARN_CERTS,
  LEARN_JOB_TILES,
  LEARN_LESSONS,
  LEARN_TABS,
  PACKET_STOPS,
} from "@/data/learnPage";

export default function LearnPage() {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState("");
  const [lesson, setLesson] = useState<string | null>(null);
  const [cert, setCert] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setAt((current) => {
        const next = current + 1;
        if (next >= 4) {
          setPlaying(false);
          return 4;
        }
        return next;
      });
    }, 3400);
    return () => window.clearTimeout(timer);
  }, [playing, at]);

  function jump(index: number) {
    setPlaying(false);
    setAt(index);
  }

  function play() {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (at === 4) {
      setAt(0);
      setPlaying(true);
      return;
    }
    const next = at + 1;
    setAt(next);
    setPlaying(next < 4);
  }

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEARN_LESSONS.filter((item) => {
      const topicOk = tab === 0 || item.topic === LEARN_TABS[tab];
      const text = `${item.name} ${item.topic} ${item.description}`.toLowerCase();
      return topicOk && (!q || text.includes(q));
    });
  }, [query, tab]);

  const stop = PACKET_STOPS[at];

  return (
    <SiteChrome current="learn">
      <main>
        <section className="nx-learn-hero" style={{ background: "#40dfc0" }}>
          <div className="nx-learn-hero-inner" style={{ display: "flex", flexDirection: "column", gap: "clamp(26px, 3vw, 44px)" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 56px", alignItems: "end" }}>
              <h1 style={{ flex: "1 1 420px" }}>See how a web page reaches you</h1>
              <p style={{ flex: "1 1 280px", margin: 0, fontSize: 19, fontWeight: 600, maxWidth: 420 }}>
                Five stops. Press play, or tap any one of them.
              </p>
            </div>
            <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>
              <div aria-hidden="true" style={{ position: "absolute", left: "10%", right: "10%", top: "calc(clamp(56px, 9.5vw, 124px) / 2 - 6px)", height: 12, borderRadius: 6, background: "rgba(255, 255, 255, 0.55)" }}>
                <div style={{ height: 12, borderRadius: 6, background: "#17151c", width: `${at * 25}%`, transition: "width 0.8s cubic-bezier(0.5, 0, 0.2, 1)" }} />
              </div>
              {PACKET_STOPS.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={at === index}
                  onClick={() => jump(index)}
                  style={{ position: "relative", border: 0, background: "none", padding: 0, font: "inherit", color: "#17151c", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}
                >
                  <span
                    style={{
                      width: "clamp(56px, 9.5vw, 124px)",
                      height: "clamp(56px, 9.5vw, 124px)",
                      boxSizing: "border-box",
                      borderRadius: "26%",
                      border: "4px solid #17151c",
                      background: index <= at ? "#ffffff" : "#b9f2e6",
                      display: "grid",
                      placeItems: "center",
                      transform: at === index ? "scale(1.1)" : "none",
                      transition: "transform 0.4s cubic-bezier(0.3, 1.6, 0.6, 1), background 0.3s",
                    }}
                  >
                    {index === 1 ? (
                      <svg viewBox="0 0 160 160" aria-hidden="true" style={{ width: "62%", height: "62%" }}>
                        <rect x="12" y="52" width="136" height="58" rx="12" fill="#17151c" />
                        <rect x="26" y="68" width="20" height="18" rx="4" fill="#ffffff" />
                        <rect x="54" y="68" width="20" height="18" rx="4" fill="#ffc857" />
                        <rect x="82" y="68" width="20" height="18" rx="4" fill="#ffffff" />
                        <rect x="110" y="68" width="20" height="18" rx="4" fill="#ffffff" />
                        <circle cx="34" cy="98" r="4" fill="#22b89a" />
                        <circle cx="50" cy="98" r="4" fill="#22b89a" />
                      </svg>
                    ) : index === 2 ? (
                      <svg viewBox="0 0 160 160" aria-hidden="true" style={{ width: "62%", height: "62%" }}>
                        <path d="M44 74V32M116 74V32" stroke="#17151c" strokeWidth="9" strokeLinecap="round" />
                        <rect x="16" y="72" width="128" height="48" rx="14" fill="#ffffff" />
                        <path d="M16 104h128v2a14 14 0 0 1-14 14H30a14 14 0 0 1-14-14Z" fill="#e4e1ec" />
                        <circle cx="42" cy="90" r="6" fill="#ff7352" />
                        <circle cx="62" cy="90" r="6" fill="#ffc857" />
                        <path d="M66 46a20 20 0 0 1 28 0M56 34a34 34 0 0 1 48 0" fill="none" stroke="#17151c" strokeWidth="7" strokeLinecap="round" />
                      </svg>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={index === 0 ? "/art/cs.svg" : index === 3 ? "/art/j-cloud.svg" : "/art/j-web.svg"}
                        alt=""
                        style={{ width: "62%", height: "62%" }}
                      />
                    )}
                  </span>
                  <span style={{ fontWeight: 700, fontSize: "clamp(13px, 1.4vw, 18px)" }}>{item.name}</span>
                </button>
              ))}
              <div aria-hidden="true" style={{ position: "absolute", left: `${10 + at * 20}%`, top: "clamp(-20px, -1.2vw, -12px)", transition: "left 0.8s cubic-bezier(0.5, 0, 0.2, 1)", zIndex: 2 }}>
                <svg viewBox="0 0 46 34" style={{ display: "block", width: "clamp(28px, 3.4vw, 46px)", height: "auto", transform: "translateX(-50%)" }}>
                  <rect x="2" y="2" width="42" height="30" rx="6" fill="#ff7352" stroke="#17151c" strokeWidth="4" />
                  <path d="M5 7l18 13L41 7" fill="none" stroke="#17151c" strokeWidth="4" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px 48px", alignItems: "center", justifyContent: "space-between" }}>
              <div aria-live="polite" style={{ flex: "1 1 380px", minWidth: 0, minHeight: 132 }}>
                <div style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 28, lineHeight: 1.1 }}>{stop.title}</div>
                <p style={{ margin: "8px 0 0", fontSize: 19, fontWeight: 500, maxWidth: 640 }}>{stop.text}</p>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <button type="button" onClick={play} className="nx-btn-dark">
                  {playing ? "Pause" : at === 4 ? "Play again" : "Play the trip"}
                </button>
                <button
                  type="button"
                  onClick={() => jump((at + 1) % 5)}
                  style={{ minHeight: 56, border: 0, borderRadius: 99, padding: "0 26px", font: "inherit", fontWeight: 700, fontSize: 18, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 12, background: "rgba(255, 255, 255, 0.6)", color: "#17151c" }}
                >
                  Next stop
                  <ArrowRelay />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="nx-learn-section" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "18px 32px", alignItems: "end", justifyContent: "space-between" }}>
            <h2 style={{ margin: 0, fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: "clamp(30px, 3.2vw, 42px)" }}>Short lessons</h2>
            <label className="nx-brk nx-learn-search">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="M16 16l5 5" />
              </svg>
              <input
                type="search"
                aria-label="Search lessons"
                placeholder="Search lessons"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
          </div>
          <div className="nx-hop" role="group" aria-label="Topic" style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", padding: 5, borderRadius: 99, background: "var(--nx-card)", maxWidth: 640 }}>
            <div className="nx-hop-pill" aria-hidden="true" style={{ left: `calc(5px + (100% - 10px) / 5 * ${tab})`, width: "calc((100% - 10px) / 5)" }} />
            {LEARN_TABS.map((name, index) => (
              <button
                key={name}
                type="button"
                aria-pressed={tab === index}
                onClick={() => {
                  setTab(index);
                  setLesson(null);
                }}
                style={{ minHeight: 48, border: 0, background: "none", font: "inherit", fontWeight: 700, cursor: "pointer", position: "relative", color: tab === index ? "#17151c" : "inherit", fontSize: "clamp(13px, 1.3vw, 16px)" }}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="nx-lesson-grid">
            {shown.map((item) => {
              const open = lesson === item.id;
              return (
                <div key={item.id} className="nx-brk" style={{ borderRadius: 22, background: "var(--nx-card)" }}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setLesson(open ? null : item.id)}
                    style={{ width: "100%", minHeight: 108, border: 0, background: "none", color: "inherit", font: "inherit", textAlign: "left", padding: "14px 18px 14px 14px", display: "flex", alignItems: "center", gap: 16, cursor: "pointer" }}
                  >
                    <span style={{ flex: "none", width: 80, height: 80, borderRadius: 16, background: item.color, display: "grid", placeItems: "center" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.pic} alt="" style={{ width: 64, height: 64 }} />
                    </span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 20, lineHeight: 1.15, display: "block" }}>{item.name}</span>
                      <span style={{ color: "var(--nx-soft)" }}>{item.minutes} minutes</span>
                    </span>
                    <PlusMark open={open} />
                  </button>
                  <div className={`nx-fold${open ? " is-open" : ""}`}>
                    <div>
                      <p style={{ margin: 0, padding: "0 18px 20px" }}>{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {shown.length === 0 ? (
            <p style={{ margin: 0, fontSize: 18 }}>No lesson matches that yet. Try a shorter word or pick All.</p>
          ) : null}
        </section>

        <TiltZone className="nx-learn-section" >
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 32px", alignItems: "end", justifyContent: "space-between" }}>
            <h2 style={{ margin: 0, fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: "clamp(30px, 3.2vw, 42px)" }}>Try a job for two minutes</h2>
            <p style={{ margin: 0, fontSize: 17, color: "var(--nx-soft)", maxWidth: 420 }}>Every path page has a small game taken from the work itself.</p>
          </div>
          <div className="nx-job-grid" style={{ marginTop: 22 }}>
            {LEARN_JOB_TILES.map((tile) => (
              <Link
                key={tile.slug}
                href={`/${tile.slug}`}
                className="nx-tilt nx-job-tile"
                style={{ background: tile.color }}
                onMouseMove={tiltMove}
                onMouseLeave={tiltFlat}
              >
                <span>{tile.name}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={tile.pic} alt="" />
              </Link>
            ))}
          </div>
        </TiltZone>

        <section className="nx-learn-section" style={{ display: "flex", flexWrap: "wrap", gap: "24px 56px", paddingBottom: "clamp(48px, 6vw, 80px)" }}>
          <div style={{ flex: "1 1 300px" }}>
            <h2 style={{ margin: "0 0 16px", fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: "clamp(30px, 3.2vw, 42px)" }}>Which cert comes first?</h2>
            <PenLink href="/roadmap">See where they fit in your roadmap</PenLink>
          </div>
          <div style={{ flex: "2 1 560px", minWidth: "min(100%, 320px)" }}>
            {LEARN_CERTS.map((item, index) => {
              const open = cert === index;
              return (
                <div key={item.name} style={{ borderBottom: "1px solid var(--nx-rule)" }}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setCert(open ? -1 : index)}
                    style={{ width: "100%", minHeight: 72, padding: "12px 0", border: 0, background: "none", color: "inherit", font: "inherit", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, cursor: "pointer" }}
                  >
                    <span>
                      <span style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 700, fontSize: 21, display: "block", lineHeight: 1.2 }}>{item.name}</span>
                      <span style={{ color: "var(--nx-soft)" }}>{item.who}</span>
                    </span>
                    <PlusMark open={open} />
                  </button>
                  <div className={`nx-fold${open ? " is-open" : ""}`}>
                    <div>
                      <p style={{ margin: 0, padding: "0 40px 20px 0", fontSize: 17, maxWidth: 620 }}>{item.what}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
