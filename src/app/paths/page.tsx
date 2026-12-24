import { CorePathGrid, GemRow } from "@/components/PathTiles";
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
      <div className="mt-3">
        <CorePathGrid paths={CORE_PATHS} />
      </div>

      <h2 className="mt-8 font-heading text-xl font-bold">Hidden-gem paths</h2>
      <div className="mt-3">
        <GemRow paths={HIDDEN_GEM_PATHS} wrap />
      </div>
    </div>
  );
}
