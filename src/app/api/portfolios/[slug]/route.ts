import { normalizeSlug } from "@/lib/portfolio";
import { createServiceRoleClient, getPortfolioBySlug } from "@/lib/portfolioStore";

const INVALID_SLUG_RESPONSE = {
  ok: false as const,
  error: "Invalid portfolio slug.",
};

const NOT_FOUND_RESPONSE = {
  ok: false as const,
  error: "Portfolio not found.",
};

const UNAVAILABLE_RESPONSE = {
  ok: false as const,
  error: "Portfolios are temporarily unavailable.",
};

function jsonResponse(body: unknown, status: number) {
  return Response.json(body, { status });
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug: rawSlug } = await params;
  const slug = normalizeSlug(rawSlug);
  if (!slug) {
    return jsonResponse(INVALID_SLUG_RESPONSE, 400);
  }

  if (!createServiceRoleClient()) {
    return jsonResponse(UNAVAILABLE_RESPONSE, 503);
  }

  const portfolio = await getPortfolioBySlug(slug);
  if (!portfolio) {
    return jsonResponse(NOT_FOUND_RESPONSE, 404);
  }

  return jsonResponse(
    {
      slug: portfolio.slug,
      data: portfolio.data,
      score: portfolio.score,
      grade: portfolio.grade,
      createdAt: portfolio.createdAt,
    },
    200,
  );
}
