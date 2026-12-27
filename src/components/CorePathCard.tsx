import type { CSSProperties } from "react";
import Link from "next/link";
import ArrowRelay from "@/components/ArrowRelay";
import { PathBanner } from "@/components/PathArt";
import { payAmountFromRange, type CareerPath } from "@/data/paths";
import { getRoadmapBySlug } from "@/data/roadmaps";

export default function CorePathCard({ path }: { path: CareerPath }) {
  const roadmap = getRoadmapBySlug(path.slug);
  const pay = roadmap ? payAmountFromRange(roadmap.payRange) : null;

  return (
    <Link
      href={`/roadmap/${path.slug}`}
      className="tile-card path-tile core-path-tile arrow-relay-host block min-w-0 p-2.5"
      style={{ "--path-accent": path.banner } as CSSProperties}
    >
      <PathBanner path={path} />
      <div className="mt-2 flex items-start justify-between gap-2 px-1">
        <h3 className="font-heading text-sm font-bold sm:text-base">{path.name}</h3>
        <ArrowRelay className="mt-0.5 text-sm text-coral" />
      </div>
      <p className="px-1 text-xs font-medium text-muted">{path.tagline}</p>
      {pay ? (
        <p className="core-path-pay px-1 pb-1 pt-1 text-[11px] font-bold leading-snug">
          Entry {pay}
        </p>
      ) : null}
    </Link>
  );
}
