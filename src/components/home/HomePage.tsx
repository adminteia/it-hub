"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import PlusMark from "@/components/site/PlusMark";
import SiteChrome from "@/components/site/SiteChrome";
import TiltZone, { tiltFlat, tiltMove } from "@/components/site/TiltZone";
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
import "@/app/home.css";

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
  const [audience, setAudience] = useState<HomeAudience>(DEFAULT_AUDIENCE);
  const [pick, setPick] = useState(DEFAULT_PICK[DEFAULT_AUDIENCE]);
  const [openFaq, setOpenFaq] = useState(0);

  const tiles = HOME_PEOPLE[audience];
  const route = tiles.find((item) => item.id === pick) ?? tiles[0];
  const stops = useMemo(() => routeStops(route), [route]);
  const quizHref = quizHrefForBackground(route.id);
  const audienceIndex = audience === "grad" ? 0 : 1;

  return (
    <SiteChrome current="home">
      <div className="nx-home">
        <main id="top" className="nx-wrap">
          <section className="nx-hero">
            <div className="nx-hero-copy">
              <h1>You already have a head start in IT.</h1>
              <p className="nx-hero-lead">
                Your major or your last job counts for more than you think. Pick
                yours and see where it leads.
              </p>
              <div
                className="nx-audience nx-hop"
                role="group"
                aria-label="Which one are you?"
              >
                <div
                  className="nx-hop-pill"
                  aria-hidden="true"
                  style={{
                    left: 5,
                    right: 5,
                    width: "auto",
                    top: `calc(5px + (100% - 10px) / 2 * ${audienceIndex})`,
                    height: "calc((100% - 10px) / 2)",
                    bottom: "auto",
                  }}
                />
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

            <TiltZone className="nx-tiles">
              {tiles.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  className="nx-tile nx-tilt"
                  aria-pressed={tile.id === route.id}
                  style={{ background: tile.color }}
                  onClick={() => setPick(tile.id)}
                  onMouseMove={tiltMove}
                  onMouseLeave={tiltFlat}
                >
                  <span className="nx-tile-name">{tile.name}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tile.pic} alt="" />
                </button>
              ))}
            </TiltZone>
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
                      <div className="nx-stop-line nx-home-trace" aria-hidden="true" />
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

          <TiltZone className="nx-paths" >
            <h2>Find work that sounds like you</h2>
            <div className="nx-core-grid">
              {HOME_CORE_PATHS.map((path) => (
                <Link
                  key={path.name}
                  href={path.href}
                  className="nx-core-card nx-tilt"
                  style={{ background: path.color }}
                  onMouseMove={tiltMove}
                  onMouseLeave={tiltFlat}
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
                <Link
                  key={job.name}
                  href={job.href}
                  className="nx-gem-card nx-tilt"
                  onMouseMove={tiltMove}
                  onMouseLeave={tiltFlat}
                >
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
          </TiltZone>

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
                      <PlusMark open={open} />
                    </button>
                    <div className={`nx-fold${open ? " is-open" : ""}`}>
                      <div>
                        <p>{item.a}</p>
                      </div>
                    </div>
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
      </div>
    </SiteChrome>
  );
}
