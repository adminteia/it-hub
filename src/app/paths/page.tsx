import Link from "next/link";
import ArrowRelay from "@/components/ArrowRelay";
import { PathBanner } from "@/components/PathArt";
import { CORE_PATHS, HIDDEN_GEM_PATHS } from "@/data/paths";

export const metadata = {
  title: "IT paths",
  description: "Browse all nine free nxthop IT paths for career changers.",
};

export default function PathsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-heading text-3xl font-bold">All IT paths</h1>
      <p className="mt-2 text-sm font-medium text-muted">
        Tap a path to look around. Every roadmap is free.
      </p>

      <h2 className="mt-8 font-heading text-xl font-bold">Explore IT paths</h2>
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {CORE_PATHS.map((path) => (
          <Link key={path.slug} href={`/roadmap/${path.slug}`} className="tile-card path-tile arrow-relay-host block p-2.5">
            <PathBanner path={path} />
            <div className="mt-2 flex items-start justify-between gap-2 px-1">
              <h3 className="font-heading text-sm font-bold">{path.name}</h3>
              <ArrowRelay className="mt-0.5 text-sm text-coral" />
            </div>
            <p className="px-1 pb-1 text-xs font-medium text-muted">{path.tagline}</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-8 font-heading text-xl font-bold">Hidden-gem paths</h2>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {HIDDEN_GEM_PATHS.map((path) => (
          <Link key={path.slug} href={`/roadmap/${path.slug}`} className="tile-card path-tile arrow-relay-host p-3">
            <PathBanner path={path} square />
            <h3 className="mt-2 flex items-start justify-between gap-2 text-sm font-bold">
              <span>{path.name}</span>
              <ArrowRelay className="mt-0.5 text-xs text-coral" />
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
