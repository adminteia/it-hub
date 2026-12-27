import Link from "next/link";
import ArrowRelay from "@/components/ArrowRelay";
import HomeHero from "@/components/HomeHero";
import { PathBanner } from "@/components/PathArt";
import { CORE_PATHS, HIDDEN_GEM_PATHS } from "@/data/paths";

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-heading text-[2rem] font-bold leading-[1.05] tracking-tight sm:text-5xl">
        Find your way
        <br />
        into IT.
      </h1>
      <p className="mt-3 text-sm font-medium text-muted sm:text-base">
        Take the quiz, or tap a path to look around.
      </p>

      <div className="mt-5">
        <HomeHero />
      </div>

      <section className="mt-8" aria-labelledby="explore-heading">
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
            <Link
              key={path.slug}
              href={`/roadmap/${path.slug}`}
              className="tile-card path-tile arrow-relay-host block p-2.5"
            >
              <PathBanner path={path} />
              <div className="mt-2 flex items-start justify-between gap-2 px-1">
                <h3 className="font-heading text-sm font-bold sm:text-base">
                  {path.name}
                </h3>
                <ArrowRelay className="mt-0.5 text-sm text-coral" />
              </div>
              <p className="px-1 pb-1 text-xs font-medium text-muted">
                {path.tagline}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="gems-heading">
        <h2 id="gems-heading" className="font-heading text-xl font-bold">
          Hidden-gem paths
        </h2>
        <div className="hide-scrollbar mt-3 flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-5 lg:overflow-visible">
          {HIDDEN_GEM_PATHS.map((path) => (
            <Link
              key={path.slug}
              href={`/roadmap/${path.slug}`}
              className="path-tile arrow-relay-host block w-[118px] shrink-0 sm:w-[132px] lg:w-auto"
            >
              <PathBanner path={path} square />
              <h3 className="mt-2 flex items-start justify-between gap-1 text-sm font-bold leading-tight">
                <span>{path.name}</span>
                <ArrowRelay className="mt-0.5 text-xs text-coral" />
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
