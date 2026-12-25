import Link from "next/link";
import HomeHero from "@/components/HomeHero";
import { CorePathGrid, GemRow } from "@/components/PathTiles";
import { Reveal } from "@/components/motion/Reveal";
import { CORE_PATHS, HIDDEN_GEM_PATHS } from "@/data/paths";

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl">
      <Reveal>
        <h1 className="font-heading text-[2.75rem] leading-[0.95] sm:text-6xl">
          Find your way
          <br />
          into <span className="text-coral">IT.</span>
        </h1>
        <p className="mt-3 text-sm font-medium text-muted sm:text-base">
          Take the quiz, or tap a path to look around.
        </p>
      </Reveal>

      <Reveal delay={0.08} className="mt-5">
        <HomeHero />
      </Reveal>

      <section className="mt-8" aria-labelledby="explore-heading">
        <div className="mb-3 flex items-end justify-between gap-3">
          <h2 id="explore-heading" className="font-heading text-2xl">
            Explore IT paths
          </h2>
          <Link href="/paths" className="text-sm font-semibold text-muted">
            See all
          </Link>
        </div>
        <CorePathGrid paths={CORE_PATHS} />
      </section>

      <section className="mt-8" aria-labelledby="gems-heading">
        <h2 id="gems-heading" className="font-heading text-2xl">
          Hidden-gem paths
        </h2>
        <div className="mt-3">
          <GemRow paths={HIDDEN_GEM_PATHS} />
        </div>
      </section>
    </div>
  );
}
