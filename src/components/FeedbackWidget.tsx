"use client";

import { FormEvent, useId, useState } from "react";
import {
  FEEDBACK_NOTE_MAX_LENGTH,
  FeedbackContentType,
  parseFeedbackResponse,
} from "@/lib/feedback";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function FeedbackWidget({
  contentType,
  slug,
  heading = "Was this helpful?",
}: {
  contentType: FeedbackContentType;
  slug: string;
  heading?: string;
}) {
  const headingId = useId();
  const noteId = useId();
  const hintId = useId();
  const statusId = useId();
  const [helpful, setHelpful] = useState<boolean | null>(null);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [choiceError, setChoiceError] = useState<string | null>(null);

  const loading = status === "loading";
  const submitted = status === "success";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (helpful === null) {
      setChoiceError("Choose Yes or No before sending feedback.");
      setStatus("idle");
      setStatusMessage("");
      return;
    }

    const trimmedNote = note.trim();
    if (trimmedNote.length > FEEDBACK_NOTE_MAX_LENGTH) {
      setChoiceError(null);
      setStatus("error");
      setStatusMessage("Please keep your note to 1000 characters or fewer.");
      return;
    }

    setChoiceError(null);
    setStatus("loading");
    setStatusMessage("Sending your feedback…");

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contentType,
          slug,
          helpful,
          ...(trimmedNote ? { note: trimmedNote } : {}),
        }),
      });

      let payload: unknown = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      const parsed = parseFeedbackResponse(payload);

      if (parsed?.ok) {
        setStatus("success");
        setStatusMessage(parsed.message);
        return;
      }

      if (parsed && !parsed.ok) {
        setStatus("error");
        setStatusMessage(parsed.error);
        return;
      }

      setStatus("error");
      setStatusMessage(
        "We couldn't send your feedback. Please try again in a moment.",
      );
    } catch {
      setStatus("error");
      setStatusMessage(
        "We couldn't reach the feedback form. Check your connection and try again.",
      );
    }
  }

  if (submitted) {
    return (
      <section
        className="doodle-card mt-6 p-5 sm:p-6"
        aria-labelledby={headingId}
      >
        <h2 id={headingId} className="font-heading text-lg font-bold">
          {heading}
        </h2>
        <button
          type="button"
          disabled
          className="doodle-btn sent-btn is-sent mt-3 px-4 py-2 text-sm"
        >
          <span aria-hidden="true">✓</span>
          Sent!
        </button>
        <p role="status" aria-live="polite" className="mt-3 text-sm font-bold">
          {statusMessage}
        </p>
      </section>
    );
  }

  return (
    <section className="doodle-card mt-6 p-5 sm:p-6" aria-labelledby={headingId}>
      <h2 id={headingId} className="font-heading text-lg font-bold">
        {heading}
      </h2>
      <p className="mt-2 text-sm font-medium text-muted">
        Tell us if this helped, and optionally leave a topic request or note. No
        account needed.
      </p>

      <form onSubmit={handleSubmit} className="mt-4" noValidate>
        <fieldset disabled={loading}>
          <legend className="sr-only">Was this helpful?</legend>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={`doodle-btn px-4 py-2 text-sm${
                helpful === true ? " on-accent" : ""
              }`}
              style={{
                background: helpful === true ? "var(--green)" : "var(--surface)",
              }}
              aria-pressed={helpful === true}
              onClick={() => {
                setHelpful(true);
                setChoiceError(null);
                if (status === "error") {
                  setStatus("idle");
                  setStatusMessage("");
                }
              }}
            >
              Yes
            </button>
            <button
              type="button"
              className={`doodle-btn px-4 py-2 text-sm${
                helpful === false ? " on-accent" : ""
              }`}
              style={{
                background: helpful === false ? "var(--coral)" : "var(--surface)",
              }}
              aria-pressed={helpful === false}
              onClick={() => {
                setHelpful(false);
                setChoiceError(null);
                if (status === "error") {
                  setStatus("idle");
                  setStatusMessage("");
                }
              }}
            >
              No
            </button>
          </div>
        </fieldset>

        {choiceError ? (
          <p role="alert" className="mt-3 text-sm font-bold text-coral">
            {choiceError}
          </p>
        ) : null}

        <div className="mt-4">
          <label htmlFor={noteId} className="block text-sm font-bold">
            Topic request or note{" "}
            <span className="font-medium text-muted">(optional)</span>
          </label>
          <p id={hintId} className="mt-1 text-sm font-medium text-muted">
            Up to {FEEDBACK_NOTE_MAX_LENGTH} characters.
          </p>
          <textarea
            id={noteId}
            name="note"
            rows={3}
            maxLength={FEEDBACK_NOTE_MAX_LENGTH}
            value={note}
            disabled={loading}
            aria-describedby={hintId}
            placeholder="What should we cover next, or what was confusing?"
            onChange={(event) => setNote(event.target.value)}
            className="doodle-input mt-2 w-full px-3 py-2.5 text-sm font-medium"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="doodle-btn on-accent sent-btn mt-4 px-4 py-2 text-sm disabled:cursor-not-allowed"
          style={{ background: "var(--yellow)" }}
        >
          {loading ? "Sending…" : "Send feedback"}
        </button>

        {status === "loading" || status === "error" ? (
          <p
            id={statusId}
            role={status === "error" ? "alert" : "status"}
            aria-live="polite"
            className={`mt-3 text-sm font-bold ${
              status === "error" ? "text-coral" : "text-muted"
            }`}
          >
            {statusMessage}
          </p>
        ) : null}
      </form>
    </section>
  );
}
