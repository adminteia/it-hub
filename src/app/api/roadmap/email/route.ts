import {
  flattenRoadmapTasks,
  formatStudyTime,
  getMyRoadmap,
  HOURS_PER_WEEK,
} from "@/data/myRoadmaps";
import { isPathPageSlug, type PathPageSlug } from "@/data/pathPages";

const EMAIL_MAX_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX = 5;

const INVALID_PAYLOAD_RESPONSE = {
  ok: false as const,
  error: "Please enter a valid email address.",
};

const INVALID_ROADMAP_RESPONSE = {
  ok: false as const,
  error: "That roadmap copy could not be sent.",
};

const UNCONFIGURED_RESPONSE = {
  ok: false as const,
  error: "Email delivery isn't configured yet.",
};

const RATE_LIMIT_RESPONSE = {
  ok: false as const,
  error: "Too many email requests. Please try again later.",
};

const SEND_FAILED_RESPONSE = {
  ok: false as const,
  error: "The email could not be sent. Please try again.",
};

const ipHits = new Map<string, number[]>();
const emailHits = new Map<string, number[]>();

function jsonResponse(body: unknown, status: number) {
  return Response.json(body, { status });
}

function stripBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = stripBreaks(value).toLowerCase();
  if (!email || email.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(email)) {
    return null;
  }
  return email;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = stripBreaks(forwarded.split(",")[0] ?? "");
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return stripBreaks(realIp);
  return "unknown";
}

function prune(hits: number[], now: number): number[] {
  return hits.filter((stamp) => now - stamp < RATE_WINDOW_MS);
}

function tooMany(store: Map<string, number[]>, key: string, now: number): boolean {
  const next = prune(store.get(key) ?? [], now);
  store.set(key, next);
  return next.length >= RATE_MAX;
}

function recordHit(store: Map<string, number[]>, key: string, now: number) {
  const next = prune(store.get(key) ?? [], now);
  next.push(now);
  store.set(key, next);
}

function allowedHours(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  return (HOURS_PER_WEEK as readonly number[]).includes(value) ? value : null;
}

function knownTaskIds(slug: PathPageSlug): Set<string> {
  return new Set(flattenRoadmapTasks(getMyRoadmap(slug)).map((task) => task.id));
}

function renderEmail(slug: PathPageSlug, hoursPerWeek: number, checkedTaskIds: string[]) {
  const roadmap = getMyRoadmap(slug);
  const tasks = flattenRoadmapTasks(roadmap);
  const checked = new Set(checkedTaskIds);
  const remaining = tasks.filter((task) => !checked.has(task.id));
  const hoursLeft = remaining.reduce((sum, task) => sum + task.hours, 0);
  const nextTask = remaining[0];
  const lines = [
    stripBreaks(roadmap.title),
    `${checkedTaskIds.length} of ${tasks.length} tasks done.`,
    `${hoursPerWeek} hours each week.`,
    `${formatStudyTime(hoursLeft, hoursPerWeek)} of study left.`,
    nextTask ? `Do this next: ${stripBreaks(nextTask.name)}` : "All tasks are done.",
    "",
    "Checked tasks:",
    ...tasks
      .filter((task) => checked.has(task.id))
      .map((task) => `- ${stripBreaks(task.name)}`),
  ];

  return {
    subject: stripBreaks(`Your nxthop roadmap: ${roadmap.title}`),
    text: lines.join("\n"),
  };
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
    hoursPerWeek?: unknown;
    checkedTaskIds?: unknown;
  };

  const email = normalizeEmail(body.email);
  const pathSlug =
    typeof body.pathSlug === "string" && isPathPageSlug(stripBreaks(body.pathSlug))
      ? (stripBreaks(body.pathSlug) as PathPageSlug)
      : null;
  const hoursPerWeek = allowedHours(body.hoursPerWeek);
  const rawIds = Array.isArray(body.checkedTaskIds) ? body.checkedTaskIds : null;

  if (!email) {
    return jsonResponse(INVALID_PAYLOAD_RESPONSE, 400);
  }

  if (!pathSlug || hoursPerWeek === null || !rawIds) {
    return jsonResponse(INVALID_ROADMAP_RESPONSE, 400);
  }

  const allowedIds = knownTaskIds(pathSlug);
  const checkedTaskIds: string[] = [];
  for (const item of rawIds) {
    if (typeof item !== "string") {
      return jsonResponse(INVALID_ROADMAP_RESPONSE, 400);
    }
    const id = stripBreaks(item);
    if (!allowedIds.has(id) || checkedTaskIds.includes(id)) {
      return jsonResponse(INVALID_ROADMAP_RESPONSE, 400);
    }
    checkedTaskIds.push(id);
  }

  const now = Date.now();
  const ip = clientIp(request);
  if (tooMany(ipHits, ip, now) || tooMany(emailHits, email, now)) {
    return jsonResponse(RATE_LIMIT_RESPONSE, 429);
  }
  recordHit(ipHits, ip, now);
  recordHit(emailHits, email, now);

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail =
    process.env.ROADMAP_FROM_EMAIL || process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !fromEmail) {
    return jsonResponse(UNCONFIGURED_RESPONSE, 503);
  }

  const rendered = renderEmail(pathSlug, hoursPerWeek, checkedTaskIds);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: stripBreaks(fromEmail),
        to: [email],
        subject: rendered.subject,
        text: rendered.text,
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
