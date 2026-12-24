export type WaitlistSuccessResponse = {
  ok: true;
  alreadyJoined: boolean;
  message: string;
};

export type WaitlistErrorResponse = {
  ok: false;
  error: string;
};

export type WaitlistResponse = WaitlistSuccessResponse | WaitlistErrorResponse;

export function parseWaitlistResponse(payload: unknown): WaitlistResponse | null {
  if (!payload || typeof payload !== "object") return null;
  const record = payload as Record<string, unknown>;

  if (
    record.ok === true &&
    typeof record.alreadyJoined === "boolean" &&
    typeof record.message === "string" &&
    record.message.trim()
  ) {
    return {
      ok: true,
      alreadyJoined: record.alreadyJoined,
      message: record.message.trim(),
    };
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
