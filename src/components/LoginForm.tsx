"use client";

import { FormEvent, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { saveLocalSession } from "@/lib/session";
import { parseWaitlistResponse } from "@/lib/waitlist";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginForm() {
  const router = useRouter();
  const emailId = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }

    setError(null);
    setLoading(true);
    setStatus("Saving your email on this device…");
    saveLocalSession(trimmed);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const payload: unknown = await response.json().catch(() => null);
      const parsed = parseWaitlistResponse(payload);
      if (parsed?.ok) {
        setStatus(
          parsed.alreadyJoined
            ? "You're signed in on this device, and already on the waitlist."
            : "You're signed in on this device and on the waitlist.",
        );
      } else {
        setStatus(
          "You're signed in on this device. Waitlist signup is optional and can wait.",
        );
      }
    } catch {
      setStatus(
        "You're signed in on this device. Waitlist signup is optional and can wait.",
      );
    } finally {
      setLoading(false);
      window.setTimeout(() => {
        router.push("/profile");
      }, 450);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="tile-card p-5" noValidate>
      <label htmlFor={emailId} className="block text-sm font-bold">
        Email
      </label>
      <p className="mt-1 text-sm font-medium text-muted">
        No password and no third-party login keys. Your quiz and roadmap stay
        free either way.
      </p>
      <input
        id={emailId}
        type="email"
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="tile-input mt-3 w-full px-3 py-2.5 text-sm font-medium"
        placeholder="you@example.com"
        required
      />
      {error ? (
        <p role="alert" className="mt-3 text-sm font-bold text-coral">
          {error}
        </p>
      ) : null}
      {status ? (
        <p role="status" className="mt-3 text-sm font-medium text-muted">
          {status}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={loading}
        className={`sent-btn mt-4 w-full rounded-full bg-coral px-4 py-2.5 text-sm font-bold text-[#14151a]${
          !loading && status && !error ? " is-sent" : ""
        }`}
      >
        {!loading && status && !error ? (
          <>
            <span aria-hidden="true">✓</span>
            Sent!
          </>
        ) : loading ? (
          "Continuing…"
        ) : (
          "Continue with email"
        )}
      </button>
    </form>
  );
}
