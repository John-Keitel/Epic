"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/components/i18n-provider";
import { createClient } from "@/lib/supabase/client";
import { COMMUNITY_ROLES } from "@/lib/constants";
import { slugifyHandle } from "@/lib/format";
import { fill } from "@/lib/i18n/format";
import { emailSendErrorMessage, signUpErrorMessage } from "@/lib/auth-errors";
import { siteUrl } from "@/lib/site";

export function JoinForm() {
  const router = useRouter();
  const { dict } = useI18n();
  const t = dict.auth.join;
  const f = t.form;
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [sentEmail, setSentEmail] = useState("");
  const [resending, setResending] = useState(false);
  const [resendError, setResendError] = useState<string | null>(null);
  const [resendNotice, setResendNotice] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const form = new FormData(event.currentTarget);
    const displayName = String(form.get("display_name") ?? "").trim();
    const handle = slugifyHandle(String(form.get("handle") ?? ""));
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const roleTitle = String(form.get("role_title") ?? "");
    const region = String(form.get("region") ?? "").trim();

    if (displayName.length < 1) {
      setError(f.errors.displayName);
      return;
    }
    if (handle.length < 3) {
      setError(f.errors.handle);
      return;
    }
    if (password.length < 8) {
      setError(f.errors.password);
      return;
    }

    setPending(true);
    try {
      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: siteUrl("/auth/callback"),
          data: {
            handle,
            display_name: displayName,
            role_title: roleTitle,
            region,
          },
        },
      });

      if (authError) {
        setError(signUpErrorMessage(authError.message, dict.authErrors));
        return;
      }

      if (data.session) {
        router.push("/welcome");
        router.refresh();
        return;
      }

      if (data.user?.identities?.length === 0) {
        setError(f.errors.existing);
        return;
      }

      setSentEmail(email);
      setCooldown(60);
      setSent(true);
    } catch {
      setError(f.errors.network);
    } finally {
      setPending(false);
    }
  }

  async function resendConfirmation() {
    if (!sentEmail || cooldown > 0) return;
    setResending(true);
    setResendError(null);
    setResendNotice(null);

    try {
      const supabase = createClient();
      const { error: resendError } = await supabase.auth.resend({
        type: "signup",
        email: sentEmail,
        options: { emailRedirectTo: siteUrl("/auth/callback") },
      });

      if (resendError) {
        setResendError(emailSendErrorMessage(resendError.message, dict.authErrors));
        return;
      }

      setResendNotice(f.errors.resendSent);
      setCooldown(60);
    } catch {
      setResendError(f.errors.resendFailed);
    } finally {
      setResending(false);
    }
  }

  if (sent) {
    const [beforeEmail, afterEmail] = f.sent.body.split("{email}");
    return (
      <div className="card p-6 text-center">
        <h2 className="font-display text-2xl font-bold text-ink">
          {f.sent.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {beforeEmail}
          <span className="font-semibold text-ink">{sentEmail}</span>
          {afterEmail}
        </p>
        <p className="mt-2 text-xs text-ink-soft">{f.sent.hint}</p>

        {resendError ? (
          <p role="alert" className="mt-4 rounded-lg bg-coral/10 px-3 py-2 text-sm font-semibold text-coral-dark">
            {resendError}
          </p>
        ) : null}

        {resendNotice ? (
          <p role="status" className="mt-4 rounded-lg bg-teal/10 px-3 py-2 text-sm font-semibold text-teal">
            {resendNotice}
          </p>
        ) : null}

        <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={resendConfirmation}
            disabled={resending || cooldown > 0}
            className="btn btn-secondary"
          >
            {resending
              ? f.sent.sending
              : cooldown > 0
                ? fill(f.sent.cooldown, { seconds: cooldown })
                : f.sent.resend}
          </button>
          <Link href="/login" className="btn btn-secondary">
            {f.sent.back}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="display_name" className="field-label">
            {f.displayName}
          </label>
          <input
            id="display_name"
            name="display_name"
            required
            maxLength={60}
            autoComplete="name"
            className="field"
            placeholder="Jasmine R."
          />
        </div>
        <div>
          <label htmlFor="handle" className="field-label">
            {f.handle}
          </label>
          <div className="flex items-center rounded-[0.85rem] border-[1.5px] border-line bg-white pl-3 focus-within:border-teal focus-within:ring-[3px] focus-within:ring-teal/20">
            <span className="text-ink-soft">@</span>
            <input
              id="handle"
              name="handle"
              required
              minLength={3}
              maxLength={30}
              pattern="[A-Za-z0-9_]{3,30}"
              title={f.handleTitle}
              className="w-full rounded-r-[0.85rem] bg-transparent px-2 py-2.5 outline-none"
              placeholder="jasmine_r"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="role_title" className="field-label">
            {f.role} <span className="font-normal normal-case">{f.optional}</span>
          </label>
          <select id="role_title" name="role_title" className="field" defaultValue="">
            <option value="">{f.preferNot}</option>
            {COMMUNITY_ROLES.map((role) => (
              <option key={role} value={role}>
                {dict.roles[role]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="region" className="field-label">
            {f.region} <span className="font-normal normal-case">{f.optional}</span>
          </label>
          <input
            id="region"
            name="region"
            maxLength={80}
            className="field"
            placeholder={f.regionPlaceholder}
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="field-label">
          {f.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="field"
          placeholder={f.emailPlaceholder}
        />
      </div>

      <div>
        <label htmlFor="password" className="field-label">
          {f.password}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          className="field"
          placeholder={f.passwordPlaceholder}
        />
      </div>

      <label className="flex items-start gap-3 text-sm font-semibold text-ink-soft">
        <input type="checkbox" name="agree" required className="mt-1 h-4 w-4 accent-[#ef5a4d]" />
        <span>
          {f.agreeBefore}
          <Link href="/guidelines" className="underline">
            {f.guidelines}
          </Link>
          {f.agreeAfter}
        </span>
      </label>

      {error ? (
        <p role="alert" className="rounded-lg bg-coral/10 px-3 py-2 text-sm font-semibold text-coral-dark">
          {error}
        </p>
      ) : null}

      <button type="submit" disabled={pending} className="btn btn-primary w-full">
        {pending ? f.submitting : f.submit}
      </button>

      <p className="text-center text-sm text-ink-soft">
        {t.alreadyMember}{" "}
        <Link href="/login" className="font-bold underline">
          {t.signIn}
        </Link>
      </p>
    </form>
  );
}
