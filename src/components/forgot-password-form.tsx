"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/components/i18n-provider";
import { createClient } from "@/lib/supabase/client";
import { emailSendErrorMessage } from "@/lib/auth-errors";
import { fill } from "@/lib/i18n/format";
import { siteUrl } from "@/lib/site";

export function ForgotPasswordForm() {
  const { dict } = useI18n();
  const t = dict.auth.forgot;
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
      setError(emailSendErrorMessage(authError.message, dict.authErrors));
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
      setError(t.sendFailed);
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
      setError(t.sendFailed);
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    const [beforeEmail, afterEmail] = t.sentBody.split("{email}");
    return (
      <div className="card p-6 text-center">
        <h2 className="font-display text-2xl font-bold text-ink">{t.sentTitle}</h2>
        <p className="mt-2 text-sm text-ink-soft">
          {beforeEmail}
          <span className="font-semibold text-ink">{sentEmail}</span>
          {afterEmail}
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
            ? t.sending
            : cooldown > 0
              ? fill(t.againCooldown, { seconds: cooldown })
              : t.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-6">
      <div>
        <label htmlFor="email" className="field-label">
          {t.email}
        </label>
        <input id="email" name="email" type="email" required className="field" />
      </div>
      {error ? (
        <p role="alert" className="text-sm font-semibold text-coral-dark">
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className="btn btn-primary w-full">
        {pending ? t.sending : t.submit}
      </button>
    </form>
  );
}
