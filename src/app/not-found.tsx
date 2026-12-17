import Link from "next/link";
import { Logo } from "@/components/logo";
import { getDictionary } from "@/lib/i18n/server";

export default async function NotFound() {
  const dict = await getDictionary();
  const t = dict.notFound;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-4 text-center">
      <Logo />
      <p className="mt-8 text-xs font-extrabold uppercase tracking-widest text-coral">
        {t.eyebrow}
      </p>
      <h1 className="mt-1 font-display text-4xl font-extrabold text-ink">
        {t.title}
      </h1>
      <p className="mt-2 max-w-md text-ink-soft">{t.body}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/home" className="btn btn-primary">
          {t.goHome}
        </Link>
        <Link href="/spaces" className="btn btn-secondary">
          {t.browseSpaces}
        </Link>
      </div>
    </main>
  );
}
