"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { siteUrl } from "@/lib/site";

export function LoginForm({ next }: { next?: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [needsConfirm, setNeedsConfirm] = useState(false);
  const [resending, setResending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setNotice(null);
    setNeedsConfirm(false);
    const form = new FormData(event.currentTarget);
    const emailValue = String(form.get("email") ?? "");
    setEmail(emailValue);

    setPending(true);
    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: emailValue,
      password: String(form.get("password") ?? ""),
    });
    setPending(false);

    if (authError) {
      const message = authError.message.toLowerCase();
      if (message.includes("not confirmed")) {
        setNeedsConfirm(true);
        setError(
          "Your email isn’t confirmed yet. Check your inbox for the link, or send a new one below.",
        );
      } else if (message.includes("invalid login")) {
        setError("That email and password didn’t match. Please try again.");
      } else if (message.includes("rate limit") || message.includes("too many")) {
        setError("Too many attempts. Wait a moment, then try again.");
      } else {
        setError(authError.message);
      }
      return;
    }

    router.push(next && next.startsWith("/") ? next : "/home");
    router.refresh();
  }

  async function resendConfirmation() {
    if (!email) return;
    setError(null);
    setNotice(null);
    setResending(true);
    const supabase = createClient();
    const { error: resendError } = await supabase.auth.resend({
      type: "signup",
      email,
      options: { emailRedirectTo: siteUrl("/auth/callback") },
    });
    setResending(false);

    if (resendError) {
      setError(resendError.message);
      return;
    }

    setNeedsConfirm(false);
    setNotice("Confirmation link sent. Check your inbox and spam folder.");
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-5 sm:p-6">
      <div>
        <label htmlFor="email" className="field-label">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="field"
        />
      </div>
      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="field-label">
            Password
          </label>
          <Link href="/forgot-password" className="mb-1 text-xs font-bold text-ink-soft underline">
            Forgot?
          </Link>
        </div>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="field"
        />
      </div>

      {error ? (
        <p role="alert" className="rounded-lg bg-coral/10 px-3 py-2 text-sm font-semibold text-coral-dark">
          {error}
        </p>
      ) : null}

      {notice ? (
        <p role="status" className="rounded-lg bg-teal/10 px-3 py-2 text-sm font-semibold text-teal">
          {notice}
        </p>
      ) : null}

      {needsConfirm ? (
        <button
          type="button"
          onClick={resendConfirmation}
          disabled={resending}
          className="btn btn-secondary btn-sm w-full"
        >
          {resending ? "Sending…" : "Resend confirmation email"}
        </button>
      ) : null}

      <button type="submit" disabled={pending} className="btn btn-primary w-full">
        {pending ? "Signing in…" : "Sign in"}
      </button>

      <p className="text-center text-sm text-ink-soft">
        New to EPIC?{" "}
        <Link href="/join" className="font-bold underline">
          Come sit with us
        </Link>
      </p>
    </form>
  );
}
