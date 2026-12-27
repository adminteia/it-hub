"use client";

import { FormEvent, useId, useState } from "react";
import { parseWaitlistResponse } from "@/lib/waitlist";

type FormStatus = "idle" | "loading" | "success" | "already" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value);
}

export default function WaitlistForm() {
  const emailId = useId();
  const hintId = useId();
  const statusId = useId();
  const [email, setEmail] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const loading = status === "loading";
  const sent = status === "success" || status === "already";

  function validate(value: string): string | null {
    const trimmed = value.trim();
    if (!trimmed) return "Enter your email address.";
    if (!isValidEmail(trimmed)) return "Enter a valid email address.";
    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    const validationError = validate(trimmed);

    if (validationError) {
      setFieldError(validationError);
      setStatus("idle");
      setStatusMessage("");
      return;
    }

    setFieldError(null);
    setStatus("loading");
    setStatusMessage("Joining the waitlist…");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      let payload: unknown = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      const parsed = parseWaitlistResponse(payload);

      if (parsed?.ok) {
        if (parsed.alreadyJoined) {
          setStatus("already");
          setStatusMessage(parsed.message);
          return;
        }

        setStatus("success");
        setStatusMessage(parsed.message);
        setEmail("");
        return;
      }

      if (parsed && !parsed.ok) {
        setStatus("error");
        setStatusMessage(parsed.error);
        return;
      }

      if (response.ok) {
        setStatus("success");
        setStatusMessage("You're on the list. We'll email you when nxthop is ready.");
        setEmail("");
        return;
      }

      setStatus("error");
      setStatusMessage(
        "We couldn't add you to the waitlist. Please try again in a moment.",
      );
    } catch {
      setStatus("error");
      setStatusMessage(
        "We couldn't reach the waitlist. Check your connection and try again.",
      );
    }
  }

  const describedBy = [hintId, fieldError || status !== "idle" ? statusId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <label htmlFor={emailId} className="block text-sm font-bold">
        Email address
      </label>
      <p id={hintId} className="mt-1 text-sm font-medium text-muted">
        Join the waitlist and we&apos;ll let you know when nxthop opens.
      </p>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <input
          id={emailId}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          value={email}
          disabled={loading}
          aria-invalid={fieldError ? true : undefined}
          aria-describedby={describedBy}
          placeholder="you@example.com"
          onChange={(event) => {
            setEmail(event.target.value);
            if (fieldError) setFieldError(null);
            if (status !== "idle" && status !== "loading") {
              setStatus("idle");
              setStatusMessage("");
            }
          }}
          onBlur={() => {
            if (!email.trim()) return;
            setFieldError(validate(email));
          }}
          className="doodle-input w-full flex-1 px-3 py-2.5 text-sm font-medium"
        />
        <button
          type="submit"
          disabled={loading || sent}
          className={`doodle-btn on-accent sent-btn shrink-0 px-5 py-2.5 text-sm disabled:cursor-not-allowed${
            sent ? " is-sent" : " disabled:opacity-50"
          }`}
          style={{ background: sent ? "var(--green)" : "var(--yellow)" }}
        >
          {sent ? (
            <>
              <span aria-hidden="true">✓</span>
              Sent!
            </>
          ) : loading ? (
            "Joining…"
          ) : (
            "Join the waitlist"
          )}
        </button>
      </div>
      {fieldError ? (
        <p id={statusId} role="alert" className="mt-3 text-sm font-bold text-coral">
          {fieldError}
        </p>
      ) : null}
      {!fieldError && status !== "idle" ? (
        <p
          id={statusId}
          role={status === "error" ? "alert" : "status"}
          aria-live="polite"
          className={`mt-3 text-sm font-bold ${
            status === "error"
              ? "text-coral"
              : status === "loading"
                ? "text-muted"
                : "text-foreground"
          }`}
        >
          {statusMessage}
        </p>
      ) : null}
    </form>
  );
}
