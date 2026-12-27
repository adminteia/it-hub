import type { CSSProperties } from "react";
import Link from "next/link";
import ArrowRelay from "@/components/ArrowRelay";
import { PathBanner } from "@/components/PathArt";
import type { CareerPath } from "@/data/paths";
import { getRoadmapBySlug } from "@/data/roadmaps";

export default function HiddenGemCard({ path }: { path: CareerPath }) {
  const roadmap = getRoadmapBySlug(path.slug);

  return (
    <Link
      href={`/roadmap/${path.slug}`}
      className="gem-card path-tile arrow-relay-host block min-w-0"
      style={{ "--path-accent": path.banner } as CSSProperties}
    >
      <PathBanner path={path} />
      <div className="gem-card-body">
        {path.gemBadge ? <span className="gem-badge">{path.gemBadge}</span> : null}
        <h3 className="mt-2 flex items-start justify-between gap-2 font-heading text-base font-bold leading-tight">
          <span>{path.name}</span>
          <ArrowRelay className="mt-0.5 shrink-0 text-sm text-coral" />
        </h3>
        {path.whoFor ? (
          <p className="gem-who mt-2 text-sm font-medium leading-snug">
            <span className="gem-kicker">Who it fits</span>
            {path.whoFor}
          </p>
        ) : null}
        {roadmap ? (
          <p className="gem-pay mt-2 text-sm font-bold leading-snug">
            <span className="gem-kicker">Entry pay</span>
            {roadmap.payRange}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
