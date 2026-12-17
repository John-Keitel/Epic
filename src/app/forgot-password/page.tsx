import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { ForgotPasswordForm } from "@/components/forgot-password-form";
import { getDictionary } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.auth.forgot.metaTitle };
}

export default async function ForgotPasswordPage() {
  const dict = await getDictionary();
  const t = dict.auth.forgot;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-md flex-1 px-4 py-12">
        <div className="mb-6 text-center">
          <h1 className="font-display text-3xl font-extrabold text-ink">
            {t.title}
          </h1>
          <p className="mt-2 text-ink-soft">{t.subtitle}</p>
        </div>
        <ForgotPasswordForm />
      </main>
    </>
  );
}
