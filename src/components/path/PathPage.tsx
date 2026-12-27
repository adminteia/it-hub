"use client";

import Link from "next/link";
import PathGame from "@/components/path/PathGame";
import PenLink from "@/components/site/PenLink";
import SiteChrome from "@/components/site/SiteChrome";
import TiltZone, { tiltFlat, tiltMove } from "@/components/site/TiltZone";
import { pathPageHref, type PathPage as PathPageData } from "@/data/pathPages";
import "@/app/home.css";
import "@/app/path.css";

function payBar(page: PathPageData) {
  const { low, high, median, scaleMax } = page.pay;
  const left = Math.round((low / scaleMax) * 1000) / 10;
  const width = Math.round(((high - low) / scaleMax) * 1000) / 10;
  const medianLeft = Math.round(((median - low) / (high - low)) * 1000) / 10;
  return { left, width, medianLeft };
}

export default function PathPage({ page }: { page: PathPageData }) {
  const bar = payBar(page);

  return (
    <SiteChrome>
      <div className="nx-path">
        <main>
          <section className="nx-path-hero" style={{ background: page.color }}>
            <div className="nx-path-hero-inner">
              <div className="nx-path-hero-top">
                <div className="nx-path-hero-copy">
                  <PenLink href="/#paths">All paths</PenLink>
                  <h1>{page.title}</h1>
                  <p>{page.intro}</p>
                  <Link href="/quiz" className="nx-btn-dark">
                    Build my roadmap
                  </Link>
                </div>
                <div className="nx-path-hero-art">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={page.pic} alt="" />
                </div>
              </div>
              <div className="nx-path-facts">
                {page.facts.map((fact) => (
                  <div key={fact.label} className="nx-path-fact">
                    <div className="nx-path-fact-value">{fact.value}</div>
                    <div className="nx-path-fact-label">{fact.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="nx-path-section nx-path-game">
            <div className="nx-path-game-copy">
              <h2>{page.game.title}</h2>
              <p>{page.game.prompt}</p>
            </div>
            <div className="nx-path-game-board">
              <PathGame game={page.game} />
            </div>
          </section>

          <section className="nx-path-section nx-path-day">
            <h2>What fills the day</h2>
            <div className="nx-path-day-grid">
              {page.day.map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
            <div className="nx-path-fit">
              <div
                className="nx-path-fit-card nx-path-fit-yes"
                style={{ background: page.color }}
              >
                <h3>You&apos;ll probably like it if</h3>
                <ul>
                  {page.likes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="nx-path-fit-card nx-path-fit-no">
                <h3>It might not be for you if</h3>
                <ul>
                  {page.notForYou.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="nx-path-section nx-path-steps">
            <div className="nx-path-steps-main">
              <h2>How to get there</h2>
              <ol>
                {page.steps.map((step, index) => (
                  <li key={step.title} className="nx-path-step">
                    <div className="nx-path-step-rail">
                      <div
                        className="nx-path-step-num"
                        style={{ background: page.color }}
                      >
                        {index + 1}
                      </div>
                      {index < page.steps.length - 1 ? (
                        <div
                          className="nx-path-step-line"
                          aria-hidden="true"
                          style={{ background: page.color }}
                        />
                      ) : null}
                    </div>
                    <div className="nx-path-step-copy">
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="nx-path-aside">
              <div className="nx-path-aside-card">
                <h3>Just graduated?</h3>
                <p>{page.gradAdvice}</p>
              </div>
              <div className="nx-path-aside-card">
                <h3>Changing careers?</h3>
                <p>{page.careerAdvice}</p>
              </div>
              <div className="nx-path-aside-card nx-path-titles">
                <h3>Job titles to search for</h3>
                <ul>
                  {page.jobTitles.map((title) => (
                    <li key={title}>{title}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="nx-path-section nx-path-pay">
            <div className="nx-path-pay-copy">
              <h2>What it pays</h2>
              <p>{page.payIntro}</p>
            </div>
            <div className="nx-path-pay-board">
              <div className="nx-path-pay-half">
                Half earn more than {page.pay.medianLabel}
              </div>
              <div
                className="nx-pay-track"
                role="img"
                aria-label={page.pay.ariaLabel}
              >
                <div
                  className="nx-pay-range"
                  style={{
                    left: `${bar.left}%`,
                    width: `${bar.width}%`,
                    background: page.color,
                  }}
                >
                  <div
                    className="nx-pay-median"
                    style={{ left: `${bar.medianLeft}%` }}
                  />
                </div>
              </div>
              <div className="nx-pay-scale">
                <span>{page.pay.scaleLabels[0]}</span>
                <span>{page.pay.scaleLabels[1]}</span>
                <span>{page.pay.scaleLabels[2]}</span>
              </div>
              <p>{page.pay.rangeText}</p>
              <p className="nx-path-pay-source">{page.pay.source}</p>
            </div>
          </section>

          <TiltZone className="nx-path-section nx-path-related">
            <h2>Other paths that connect</h2>
            <div className="nx-path-related-grid">
              {page.related.map((item) => (
                <Link
                  key={item.slug}
                  href={pathPageHref(item.slug)}
                  className="nx-tilt nx-path-related-card"
                  style={{ background: item.color }}
                  onMouseMove={tiltMove}
                  onMouseLeave={tiltFlat}
                >
                  <span className="nx-path-related-name">{item.name}</span>
                  <span className="nx-path-related-like">{item.like}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.pic} alt="" />
                </Link>
              ))}
            </div>
          </TiltZone>
        </main>

        <section className="nx-path-quiz">
          <div className="nx-path-quiz-inner">
            <h2>Not sure this is the one?</h2>
            <Link href="/quiz" className="nx-quiz-btn">
              Take the 2-minute quiz
            </Link>
          </div>
        </section>
      </div>
    </SiteChrome>
  );
}
