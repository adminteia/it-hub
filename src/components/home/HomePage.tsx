"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  DEFAULT_AUDIENCE,
  DEFAULT_PICK,
  HOME_CORE_PATHS,
  HOME_FAQS,
  HOME_GEM_JOBS,
  HOME_PAY_NOTE,
  HOME_PEOPLE,
  JOB_ART,
  quizHrefForBackground,
  type HomeAudience,
  type HomeBackground,
} from "@/data/homeRoutes";
import { useLocalSession } from "@/lib/session";
import { applyTheme, readStoredTheme, type ThemeName } from "@/lib/theme";
import "@/app/home.css";

function subscribeTheme(listener: () => void) {
  window.addEventListener("nxthop-theme-change", listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener("nxthop-theme-change", listener);
    window.removeEventListener("storage", listener);
  };
}

function useHomeTheme(): ThemeName {
  return useSyncExternalStore(subscribeTheme, readStoredTheme, () => "dark");
}

function MoonIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

function routeStops(background: HomeBackground) {
  return [
    {
      when: "Where you are",
      pic: background.pic,
      job: background.now,
      note: background.skill,
      line: true,
    },
    {
      when: "Your first IT job",
      pic: JOB_ART[background.a[0]],
      job: background.a[1],
      note: background.a[2],
      line: true,
    },
    {
      when: "Your next hop",
      pic: JOB_ART[background.b[0]],
      job: background.b[1],
      note: background.b[2],
      line: false,
    },
  ];
}

export default function HomePage() {
  const session = useLocalSession();
  const theme = useHomeTheme();
  const [audience, setAudience] = useState<HomeAudience>(DEFAULT_AUDIENCE);
  const [pick, setPick] = useState(DEFAULT_PICK[DEFAULT_AUDIENCE]);
  const [openFaq, setOpenFaq] = useState(0);

  const tiles = HOME_PEOPLE[audience];
  const route = tiles.find((item) => item.id === pick) ?? tiles[0];
  const stops = useMemo(() => routeStops(route), [route]);
  const quizHref = quizHrefForBackground(route.id);
  const light = theme === "light";

  return (
    <div className="nx-home">
      <header className="nx-header">
        <Link href="/" className="nx-logo">
          nxthop<span>.</span>
        </Link>
        <nav className="nx-desktop-nav" aria-label="Main">
          <Link href="/" aria-current="page">
            Home
          </Link>
          <Link href="/roadmap">My roadmap</Link>
          <Link href="/learn">Learn</Link>
        </nav>
        <div className="nx-header-actions">
          <button
            type="button"
            className="nx-theme"
            aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
            onClick={() => applyTheme(light ? "dark" : "light")}
          >
            <MoonIcon />
          </button>
          <Link
            href={session ? "/profile" : "/login"}
            className="nx-login"
          >
            {session ? "Account" : "Log in"}
          </Link>
        </div>
      </header>

      <main id="top" className="nx-wrap">
        <section className="nx-hero">
          <div className="nx-hero-copy">
            <h1>You already have a head start in IT.</h1>
            <p className="nx-hero-lead">
              Your major or your last job counts for more than you think. Pick
              yours and see where it leads.
            </p>
            <div
              className="nx-audience"
              role="group"
              aria-label="Which one are you?"
            >
              <button
                type="button"
                aria-pressed={audience === "grad"}
                onClick={() => {
                  setAudience("grad");
                  setPick(DEFAULT_PICK.grad);
                }}
              >
                I just graduated
              </button>
              <button
                type="button"
                aria-pressed={audience === "switch"}
                onClick={() => {
                  setAudience("switch");
                  setPick(DEFAULT_PICK.switch);
                }}
              >
                I&apos;m changing careers
              </button>
            </div>
          </div>

          <div className="nx-tiles">
            {tiles.map((tile) => (
              <button
                key={tile.id}
                type="button"
                className="nx-tile"
                aria-pressed={tile.id === route.id}
                style={{ background: tile.color }}
                onClick={() => setPick(tile.id)}
              >
                <span className="nx-tile-name">{tile.name}</span>
                {/* Design illustrations are local SVGs with empty alt text. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={tile.pic} alt="" />
              </button>
            ))}
          </div>
        </section>

        <section
          className="nx-route"
          aria-live="polite"
          style={{ background: route.color }}
        >
          <div className="nx-route-head">
            <h2>{route.title}</h2>
            <p className="nx-route-why">{route.why}</p>
          </div>
          <ol className="nx-stops">
            {stops.map((stop) => (
              <li key={stop.when} className="nx-stop">
                <div className="nx-stop-rail">
                  <div className="nx-stop-disc">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={stop.pic} alt="" />
                  </div>
                  {stop.line ? (
                    <div className="nx-stop-line" aria-hidden="true" />
                  ) : null}
                </div>
                <div className="nx-stop-copy">
                  <div className="nx-stop-when">{stop.when}</div>
                  <div className="nx-stop-job">{stop.job}</div>
                  <div className="nx-stop-note">{stop.note}</div>
                </div>
              </li>
            ))}
          </ol>
          <div className="nx-route-cta">
            <Link href={quizHref} className="nx-btn-dark">
              Build my roadmap
            </Link>
            <span className="nx-pay-note">{HOME_PAY_NOTE}</span>
          </div>
        </section>

        <section id="paths" className="nx-paths">
          <h2>Find work that sounds like you</h2>
          <div className="nx-core-grid">
            {HOME_CORE_PATHS.map((path) => (
              <Link
                key={path.name}
                href={path.href}
                className="nx-core-card"
                style={{ background: path.color }}
              >
                <span className="nx-core-name">{path.name}</span>
                <span className="nx-core-like">{path.like}</span>
                <span className="nx-core-pay">{path.pay}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={path.pic} alt="" />
              </Link>
            ))}
          </div>
          <h3>Jobs most people never hear about</h3>
          <div className="nx-gem-grid">
            {HOME_GEM_JOBS.map((job) => (
              <Link key={job.name} href={job.href} className="nx-gem-card">
                <span
                  className="nx-gem-art"
                  style={{ background: job.color }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={job.pic} alt="" />
                </span>
                <span className="nx-gem-name">{job.name}</span>
                <span className="nx-gem-like">{job.like}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="nx-faq">
          <h2>What you&apos;re probably wondering</h2>
          <div className="nx-faq-list">
            {HOME_FAQS.map((item, index) => {
              const open = openFaq === index;
              return (
                <div key={item.q} className="nx-faq-item">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : index)}
                  >
                    <span>{item.q}</span>
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ff7352"
                      strokeWidth="3"
                      strokeLinecap="round"
                      aria-hidden="true"
                      style={{ transform: open ? "rotate(180deg)" : "none" }}
                    >
                      <path d="M5 9l7 7 7-7" />
                    </svg>
                  </button>
                  {open ? <p>{item.a}</p> : null}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <section id="quiz" className="nx-quiz">
        <div className="nx-quiz-inner">
          <div className="nx-quiz-copy">
            <h2>Get a route made for you</h2>
            <p>
              Answer a few questions about what you like and what you&apos;re
              good at. You&apos;ll get your path, certs, timeline and pay.
            </p>
          </div>
          <Link href={quizHref} className="nx-quiz-btn">
            Take the 2-minute quiz
          </Link>
        </div>
      </section>

      <nav className="nx-phone-tabs" aria-label="Main">
        <Link href="/" aria-current="page">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 11l8-7 8 7v9H4Z" />
          </svg>
          Home
        </Link>
        <Link href="/roadmap">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="5" cy="6" r="2.5" />
            <circle cx="19" cy="12" r="2.5" />
            <circle cx="5" cy="18" r="2.5" />
            <path d="M7.5 7l9 4M7.5 17l9-4" />
          </svg>
          Roadmap
        </Link>
        <Link href="/learn">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 4h14v16H7a2 2 0 0 1-2-2ZM5 17h14" />
          </svg>
          Learn
        </Link>
        <Link href="/profile">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M5 20c1-4 4-6 7-6s6 2 7 6" />
          </svg>
          Profile
        </Link>
      </nav>
    </div>
  );
}
