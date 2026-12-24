import { gradePortfolio } from "@/lib/portfolioGrader";
import {
  parsePublishPayload,
  slugifyName,
  slugValidationError,
} from "@/lib/portfolio";
import { createServiceRoleClient } from "@/lib/portfolioStore";

const UNIQUE_VIOLATION = "23505";

const INVALID_PAYLOAD_RESPONSE = {
  ok: false as const,
  error: "Invalid portfolio payload. Add your name and check field lengths and URLs.",
};

const INVALID_SLUG_RESPONSE = {
  ok: false as const,
  error:
    "Slug must be 3–48 characters, using lowercase letters, numbers, and hyphens, and cannot be a reserved word.",
};

const SLUG_TAKEN_RESPONSE = {
  ok: false as const,
  error: "That slug is already taken. Choose a different one.",
};

const UNAVAILABLE_RESPONSE = {
  ok: false as const,
  error: "Portfolio publishing is temporarily unavailable.",
};

const UNEXPECTED_ERROR_RESPONSE = {
  ok: false as const,
  error: "Something went wrong. Please try again.",
};

function jsonResponse(body: unknown, status: number) {
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return jsonResponse(INVALID_PAYLOAD_RESPONSE, 400);
  }

  if (payload === null || typeof payload !== "object" || Array.isArray(payload)) {
    return jsonResponse(INVALID_PAYLOAD_RESPONSE, 400);
  }

  const record = payload as { slug?: unknown };
  if (typeof record.slug === "string" && record.slug.trim()) {
    const slugError = slugValidationError(record.slug);
    if (slugError) {
      return jsonResponse({ ok: false, error: slugError }, 400);
    }
  }

  const parsed = parsePublishPayload(payload);
  if (!parsed) {
    if (typeof record.slug === "string" && record.slug.trim()) {
      return jsonResponse(INVALID_SLUG_RESPONSE, 400);
    }
    return jsonResponse(INVALID_PAYLOAD_RESPONSE, 400);
  }

  const slug = parsed.slug ?? slugifyName(parsed.data.fullName);
  const generatedError = slugValidationError(slug);
  if (generatedError) {
    return jsonResponse(INVALID_SLUG_RESPONSE, 400);
  }

  const grade = gradePortfolio(parsed.data);
  const supabase = createServiceRoleClient();

  if (!supabase) {
    return jsonResponse(UNAVAILABLE_RESPONSE, 503);
  }

  const { error } = await supabase.from("portfolios").insert({
    slug,
    data: parsed.data,
    score: grade.score,
    grade: grade.grade,
  });

  if (error) {
    if (error.code === UNIQUE_VIOLATION) {
      return jsonResponse(SLUG_TAKEN_RESPONSE, 409);
    }

    console.error("Portfolio insert failed", {
      code: error.code ?? "unknown",
    });
    return jsonResponse(UNEXPECTED_ERROR_RESPONSE, 500);
  }

  return jsonResponse(
    {
      slug,
      url: `/p/${slug}`,
      score: grade.score,
      grade: grade.grade,
    },
    201,
  );
}
