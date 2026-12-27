import CorePathCard from "@/components/CorePathCard";
import HiddenGemCard from "@/components/HiddenGemCard";
import { CORE_PATHS, HIDDEN_GEM_PATHS } from "@/data/paths";

export const metadata = {
  title: "IT paths",
  description: "Browse all nine free nxthop IT paths for career changers.",
};

export default function PathsPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="font-heading text-3xl font-bold">All IT paths</h1>
      <p className="mt-2 text-sm font-medium text-muted">
        Tap a path to look around. Every roadmap is free.
      </p>

      <h2 className="mt-8 font-heading text-xl font-bold">Explore IT paths</h2>
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {CORE_PATHS.map((path) => (
          <CorePathCard key={path.slug} path={path} />
        ))}
      </div>

      <h2 className="mt-8 font-heading text-xl font-bold">Hidden-gem paths</h2>
      <p className="mt-2 max-w-2xl text-sm font-medium text-muted">
        Overlooked ways into tech: billing, data centers, phones, clinic
        systems, and records work. Each card shows who the path fits and the
        same entry pay range as the full roadmap.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {HIDDEN_GEM_PATHS.map((path) => (
          <HiddenGemCard key={path.slug} path={path} />
        ))}
      </div>
    </div>
  );
}
