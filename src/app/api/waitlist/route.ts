import { createClient } from "@supabase/supabase-js";

const EMAIL_MAX_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UNIQUE_VIOLATION = "23505";

const INVALID_EMAIL_RESPONSE = {
  ok: false as const,
  error: "Please enter a valid email address.",
};

const UNAVAILABLE_RESPONSE = {
  ok: false as const,
  error: "Waitlist is temporarily unavailable.",
};

const UNEXPECTED_ERROR_RESPONSE = {
  ok: false as const,
  error: "Something went wrong. Please try again.",
};

function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const email = value.trim().toLowerCase();
  if (!email || email.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(email)) {
    return null;
  }

  return email;
}

function jsonResponse(body: unknown, status: number) {
  return Response.json(body, { status });
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return jsonResponse(INVALID_EMAIL_RESPONSE, 400);
  }

  if (payload === null || typeof payload !== "object" || Array.isArray(payload)) {
    return jsonResponse(INVALID_EMAIL_RESPONSE, 400);
  }

  const email = normalizeEmail((payload as { email?: unknown }).email);
  if (!email) {
    return jsonResponse(INVALID_EMAIL_RESPONSE, 400);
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

  const { error } = await supabase.from("waitlist").insert({ email });

  if (error) {
    if (error.code === UNIQUE_VIOLATION) {
      return jsonResponse(
        {
          ok: true,
          alreadyJoined: true,
          message: "You're already on the waitlist!",
        },
        200,
      );
    }

    console.error("Waitlist insert failed", {
      code: error.code ?? "unknown",
    });
    return jsonResponse(UNEXPECTED_ERROR_RESPONSE, 500);
  }

  return jsonResponse(
    {
      ok: true,
      alreadyJoined: false,
      message: "You're on the waitlist!",
    },
    201,
  );
}
