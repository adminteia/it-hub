import Link from "next/link";
import CorePathCard from "@/components/CorePathCard";
import HiddenGemCard from "@/components/HiddenGemCard";
import HomeHero from "@/components/HomeHero";
import { CORE_PATHS, HIDDEN_GEM_PATHS } from "@/data/paths";

export default function Home() {
  return (
    <div className="home-page mx-auto max-w-4xl">
      <div className="home-hero">
        <p className="home-kicker">For career changers</p>
        <h1 className="mt-3 font-heading text-[2rem] font-bold leading-[1.05] tracking-tight sm:text-5xl">
          You already know
          <br />
          how to work.
          <br />
          Now find your way into IT.
        </h1>
        <p className="mt-3 max-w-2xl text-sm font-medium text-muted sm:text-base">
          Came from retail, healthcare, food service, a warehouse, or admin?
          Those jobs already taught you tickets, people, and follow-through.
          Take the 2-minute quiz, or tap a path and look around.
        </p>

        <div className="mt-5">
          <HomeHero />
        </div>
      </div>

      <section className="mt-10" aria-labelledby="explore-heading">
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 id="explore-heading" className="font-heading text-xl font-bold">
            Explore IT paths
          </h2>
          <Link href="/paths" className="pen-link text-sm font-semibold text-muted">
            See all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {CORE_PATHS.map((path) => (
            <CorePathCard key={path.slug} path={path} />
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="gems-heading">
        <h2 id="gems-heading" className="font-heading text-xl font-bold">
          Hidden-gem paths
        </h2>
        <p className="mt-2 max-w-2xl text-sm font-medium text-muted">
          These five roles get skipped in most “break into tech” lists. They
          still hire career changers, often with a shorter on-ramp, a clearer
          first job, and work that matches experience you already have.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {HIDDEN_GEM_PATHS.map((path) => (
            <HiddenGemCard key={path.slug} path={path} />
          ))}
        </div>
      </section>
    </div>
  );
}
