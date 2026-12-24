import { createClient } from "@supabase/supabase-js";

const SLUG_MAX_LENGTH = 120;
const NOTE_MAX_LENGTH = 1000;
const SLUG_PATTERN = /^[a-z0-9][a-z0-9-]*$/;
const CONTENT_TYPES = new Set(["lesson", "certification"]);

const INVALID_PAYLOAD_RESPONSE = {
  ok: false as const,
  error: "Invalid feedback payload.",
};

const INVALID_CONTENT_TYPE_RESPONSE = {
  ok: false as const,
  error: "Invalid content type.",
};

const INVALID_SLUG_RESPONSE = {
  ok: false as const,
  error: "Invalid content slug.",
};

const INVALID_HELPFUL_RESPONSE = {
  ok: false as const,
  error: "Please indicate whether this was helpful.",
};

const INVALID_NOTE_RESPONSE = {
  ok: false as const,
  error: "Feedback note must be 1000 characters or fewer.",
};

const UNAVAILABLE_RESPONSE = {
  ok: false as const,
  error: "Feedback is temporarily unavailable.",
};

const UNEXPECTED_ERROR_RESPONSE = {
  ok: false as const,
  error: "Something went wrong. Please try again.",
};

function normalizeContentType(value: unknown): "lesson" | "certification" | null {
  if (typeof value !== "string" || !CONTENT_TYPES.has(value)) {
    return null;
  }

  return value as "lesson" | "certification";
}

function normalizeSlug(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const slug = value.trim().toLowerCase();
  if (
    !slug ||
    slug.length > SLUG_MAX_LENGTH ||
    !SLUG_PATTERN.test(slug)
  ) {
    return null;
  }

  return slug;
}

function normalizeNote(value: unknown): { ok: true; note: string | null } | { ok: false } {
  if (value === undefined || value === null) {
    return { ok: true, note: null };
  }

  if (typeof value !== "string") {
    return { ok: false };
  }

  const note = value.trim();
  if (!note) {
    return { ok: true, note: null };
  }

  if (note.length > NOTE_MAX_LENGTH) {
    return { ok: false };
  }

  return { ok: true, note };
}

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

  const body = payload as {
    contentType?: unknown;
    slug?: unknown;
    helpful?: unknown;
    note?: unknown;
  };

  const contentType = normalizeContentType(body.contentType);
  if (!contentType) {
    return jsonResponse(INVALID_CONTENT_TYPE_RESPONSE, 400);
  }

  const slug = normalizeSlug(body.slug);
  if (!slug) {
    return jsonResponse(INVALID_SLUG_RESPONSE, 400);
  }

  if (typeof body.helpful !== "boolean") {
    return jsonResponse(INVALID_HELPFUL_RESPONSE, 400);
  }

  const noteResult = normalizeNote(body.note);
  if (!noteResult.ok) {
    return jsonResponse(INVALID_NOTE_RESPONSE, 400);
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse(UNAVAILABLE_RESPONSE, 503);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const { error } = await supabase.from("learning_feedback").insert({
    content_type: contentType,
    slug,
    helpful: body.helpful,
    note: noteResult.note,
  });

  if (error) {
    console.error("Learning feedback insert failed", {
      code: error.code ?? "unknown",
    });
    return jsonResponse(UNEXPECTED_ERROR_RESPONSE, 500);
  }

  return jsonResponse(
    {
      ok: true,
      message: "Thanks for the feedback!",
    },
    201,
  );
}
