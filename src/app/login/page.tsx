import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { LoginForm } from "@/components/login-form";
import { getDictionary } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.auth.login.metaTitle };
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  const dict = await getDictionary();
  const t = dict.auth.login;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12">
        <div className="mb-6 text-center">
          <h1 className="font-display text-4xl font-extrabold text-ink">
            {t.title}
          </h1>
          <p className="mt-2 text-ink-soft">{t.subtitle}</p>
        </div>

        {params.error ? (
          <p
            role="alert"
            className="mb-4 rounded-lg bg-coral/10 px-3 py-2 text-sm font-semibold text-coral-dark"
          >
            {t.linkError}
          </p>
        ) : null}

        <LoginForm next={params.next} />
      </main>
    </>
  );
}
