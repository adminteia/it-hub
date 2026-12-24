export type FeedbackContentType = "lesson" | "certification";

export type FeedbackSuccessResponse = {
  ok: true;
  message: string;
};

export type FeedbackErrorResponse = {
  ok: false;
  error: string;
};

export type FeedbackResponse = FeedbackSuccessResponse | FeedbackErrorResponse;

export const FEEDBACK_NOTE_MAX_LENGTH = 1000;
export const FEEDBACK_SLUG_PATTERN = /^[a-z0-9][a-z0-9-]*$/;

export function parseFeedbackResponse(payload: unknown): FeedbackResponse | null {
  if (!payload || typeof payload !== "object") return null;
  const record = payload as Record<string, unknown>;

  if (record.ok === true && typeof record.message === "string" && record.message.trim()) {
    return { ok: true, message: record.message.trim() };
  }

  if (
    record.ok === false &&
    typeof record.error === "string" &&
    record.error.trim()
  ) {
    return { ok: false, error: record.error.trim() };
  }

  return null;
}
