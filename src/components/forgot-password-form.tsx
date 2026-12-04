"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { emailSendErrorMessage } from "@/lib/auth-errors";
import { siteUrl } from "@/lib/site";

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const [sentEmail, setSentEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  async function sendReset(email: string) {
    const supabase = createClient();
    const { error: authError } = await supabase.auth.resetPasswordForEmail(
      email,
      {
        redirectTo: siteUrl("/auth/callback?next=/auth/reset"),
      },
    );

    if (authError) {
      setError(emailSendErrorMessage(authError.message));
      return false;
    }

    setSentEmail(email);
    setCooldown(60);
    setSent(true);
    return true;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();

    setPending(true);
    try {
      await sendReset(email);
    } catch {
      setError("We couldn't send that email. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  async function handleResend() {
    if (cooldown > 0) return;
    setError(null);
    setPending(true);
    try {
      await sendReset(sentEmail);
    } catch {
      setError("We couldn't send that email. Check your connection and try again.");
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="card p-6 text-center">
        <h2 className="font-display text-2xl font-bold text-ink">Check your email</h2>
        <p className="mt-2 text-sm text-ink-soft">
          If an account exists for{" "}
          <span className="font-semibold text-ink">{sentEmail}</span>, a reset link
          is on its way.
        </p>
        {error ? (
          <p role="alert" className="mt-4 rounded-lg bg-coral/10 px-3 py-2 text-sm font-semibold text-coral-dark">
            {error}
          </p>
        ) : null}
        <button
          type="button"
          onClick={handleResend}
          disabled={pending || cooldown > 0}
          className="btn btn-secondary mt-5 w-full"
        >
          {pending
            ? "Sending…"
            : cooldown > 0
              ? `Send again in ${cooldown}s`
              : "Send again"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-6">
      <div>
        <label htmlFor="email" className="field-label">
          Email
        </label>
        <input id="email" name="email" type="email" required className="field" />
      </div>
      {error ? (
        <p role="alert" className="text-sm font-semibold text-coral-dark">
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className="btn btn-primary w-full">
        {pending ? "Sending…" : "Send reset link"}
      </button>
    </form>
  );
}
