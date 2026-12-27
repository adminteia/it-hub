const EMAIL_MAX_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INVALID_PAYLOAD_RESPONSE = {
  ok: false as const,
  error: "Please enter a valid email address.",
};

const UNCONFIGURED_RESPONSE = {
  ok: false as const,
  error: "Email delivery isn't configured yet. Try again once email sending is enabled.",
};

const SEND_FAILED_RESPONSE = {
  ok: false as const,
  error: "The email could not be sent. Please try again.",
};

function jsonResponse(body: unknown, status: number) {
  return Response.json(body, { status });
}

function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (!email || email.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(email)) {
    return null;
  }
  return email;
}

function asString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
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
    email?: unknown;
    pathSlug?: unknown;
    pathTitle?: unknown;
    hoursPerWeek?: unknown;
    checkedTaskIds?: unknown;
    summary?: unknown;
  };

  const email = normalizeEmail(body.email);
  const pathSlug = asString(body.pathSlug);
  const pathTitle = asString(body.pathTitle);
  const hoursPerWeek =
    typeof body.hoursPerWeek === "number" && Number.isFinite(body.hoursPerWeek)
      ? body.hoursPerWeek
      : null;
  const checkedTaskIds = Array.isArray(body.checkedTaskIds)
    ? body.checkedTaskIds.filter((item): item is string => typeof item === "string")
    : null;

  if (!email || !pathSlug || !pathTitle || hoursPerWeek === null || !checkedTaskIds) {
    return jsonResponse(INVALID_PAYLOAD_RESPONSE, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return jsonResponse(UNCONFIGURED_RESPONSE, 503);
  }

  const summary =
    asString(body.summary) ??
    `${pathTitle}: ${checkedTaskIds.length} tasks checked, ${hoursPerWeek} hours each week.`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL ?? "nxthop <beth.t@example.com>",
        to: [email],
        subject: `Your nxthop roadmap: ${pathTitle}`,
        text: summary,
      }),
    });

    if (!response.ok) {
      console.error("Roadmap email send failed", { status: response.status });
      return jsonResponse(SEND_FAILED_RESPONSE, 502);
    }
  } catch {
    return jsonResponse(SEND_FAILED_RESPONSE, 502);
  }

  return jsonResponse({ ok: true, message: "Roadmap copy sent." }, 200);
}
