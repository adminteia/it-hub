import { createClient } from "@supabase/supabase-js";
import { isPathSlug, PATH_SLUGS, type PathSlug } from "@/data/paths";

const MISSING_TABLE_CODES = new Set(["42P01", "PGRST205", "PGRST204"]);

const INVALID_PAYLOAD_RESPONSE = {
  ok: false as const,
  error: "Invalid quiz result payload.",
};

const UNAVAILABLE_RESPONSE = {
  ok: true as const,
  stored: false,
  message: "Quiz result saved on this device. Remote storage is unavailable.",
};

const UNEXPECTED_ERROR_RESPONSE = {
  ok: false as const,
  error: "Something went wrong. Please try again.",
};

function jsonResponse(body: unknown, status: number) {
  return Response.json(body, { status });
}

function isScoreMap(value: unknown): value is Record<PathSlug, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return PATH_SLUGS.every((slug) => typeof record[slug] === "number");
}

function isAnswerMap(value: unknown): value is Record<string, string> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return Object.values(value as Record<string, unknown>).every(
    (item) => typeof item === "string",
  );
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

  const body = payload as {
    matchedPath?: unknown;
    runnerUpPaths?: unknown;
    scores?: unknown;
    answers?: unknown;
    completedAt?: unknown;
  };

  if (typeof body.matchedPath !== "string" || !isPathSlug(body.matchedPath)) {
    return jsonResponse(INVALID_PAYLOAD_RESPONSE, 400);
  }

  if (
    !Array.isArray(body.runnerUpPaths) ||
    !body.runnerUpPaths.every(
      (item) => typeof item === "string" && isPathSlug(item),
    )
  ) {
    return jsonResponse(INVALID_PAYLOAD_RESPONSE, 400);
  }

  if (!isScoreMap(body.scores) || !isAnswerMap(body.answers)) {
    return jsonResponse(INVALID_PAYLOAD_RESPONSE, 400);
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse(UNAVAILABLE_RESPONSE, 200);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const { error } = await supabase.from("quiz_results").insert({
    matched_path: body.matchedPath,
    runner_up_paths: body.runnerUpPaths,
    scores: body.scores,
    answers: body.answers,
    completed_at:
      typeof body.completedAt === "string" ? body.completedAt : new Date().toISOString(),
  });

  if (error) {
    if (error.code && MISSING_TABLE_CODES.has(error.code)) {
      return jsonResponse(UNAVAILABLE_RESPONSE, 200);
    }

    console.error("Quiz result insert failed", {
      code: error.code ?? "unknown",
    });
    return jsonResponse(UNEXPECTED_ERROR_RESPONSE, 500);
  }

  return jsonResponse(
    {
      ok: true,
      stored: true,
      message: "Quiz result saved.",
    },
    201,
  );
}
