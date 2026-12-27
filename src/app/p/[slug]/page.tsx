import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PortfolioSite from "@/components/PortfolioSite";
import { normalizeSlug } from "@/lib/portfolio";
import { createServiceRoleClient, getPortfolioBySlug } from "@/lib/portfolioStore";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const slug = normalizeSlug(rawSlug);
  if (!slug) {
    return { title: "Portfolio not found" };
  }

  if (!createServiceRoleClient()) {
    return { title: "Portfolio unavailable" };
  }

  const portfolio = await getPortfolioBySlug(slug);
  if (!portfolio) {
    return { title: "Portfolio not found" };
  }

  return {
    title: `${portfolio.data.fullName} portfolio`,
    description:
      portfolio.data.headline ||
      `${portfolio.data.fullName} career-changer portfolio on nxthop.`,
  };
}

export default async function HostedPortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: rawSlug } = await params;
  const slug = normalizeSlug(rawSlug);
  if (!slug) {
    notFound();
  }

  if (!createServiceRoleClient()) {
    return (
      <div className="doodle-card p-6">
        <h1 className="font-heading text-2xl font-bold">Portfolio unavailable</h1>
        <p className="mt-2 text-sm font-medium text-muted">
          Hosted portfolios cannot be loaded right now. Try again later, or build
          your own from the Portfolio Builder.
        </p>
        <p className="mt-4 text-sm font-bold">
          <Link
            href="/portfolio-builder"
            className="underline decoration-2 underline-offset-4"
          >
            Open Portfolio Builder →
          </Link>
        </p>
      </div>
    );
  }

  const portfolio = await getPortfolioBySlug(slug);
  if (!portfolio) {
    notFound();
  }

  return (
    <div>
      <p className="mb-4 text-sm font-bold">
        <Link
          href="/portfolio-builder"
          className="underline decoration-2 underline-offset-4"
        >
          ← Build your own portfolio
        </Link>
      </p>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span
          className="doodle-pill px-2.5 py-1 text-xs font-bold"
          style={{ background: "var(--pink)", color: "#14151a" }}
        >
          Hosted portfolio
        </span>
        <span className="text-xs font-bold text-muted">
          First-job readiness {portfolio.score}/100 · Grade {portfolio.grade}
        </span>
      </div>
      <PortfolioSite data={portfolio.data} hosted />
    </div>
  );
}
