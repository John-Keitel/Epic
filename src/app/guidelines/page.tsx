import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.guidelines.metaTitle };
}

export default async function GuidelinesPage() {
  const dict = await getDictionary();
  const t = dict.guidelines;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
        <header className="mb-8">
          <p className="text-xs font-extrabold uppercase tracking-widest text-teal">
            {t.eyebrow}
          </p>
          <h1 className="mt-1 font-display text-4xl font-extrabold text-ink">
            {t.title}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">
            {t.intro}
          </p>
        </header>

        <div className="space-y-6">
          <section className="card p-5">
            <h2 className="font-display text-2xl font-bold text-ink">
              {t.people.title}
            </h2>
            <ul className="mt-3 space-y-2 text-ink-soft">
              {t.people.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-2xl font-bold text-ink">
              {t.families.title}
            </h2>
            <ul className="mt-3 space-y-2 text-ink-soft">
              {t.families.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-2xl font-bold text-ink">
              {t.conversations.title}
            </h2>
            <ul className="mt-3 space-y-2 text-ink-soft">
              {t.conversations.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-2xl font-bold text-ink">
              {t.privacy.title}
            </h2>
            <ul className="mt-3 space-y-2 text-ink-soft">
              {t.privacy.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
              <li>
                {t.privacy.helpBefore}
                <Link href="/help" className="underline">
                  {t.privacy.helpLink}
                </Link>
                {t.privacy.helpAfter}
              </li>
            </ul>
          </section>

          <section className="card p-5">
            <h2 className="font-display text-2xl font-bold text-ink">
              {t.moderation.title}
            </h2>
            {t.moderation.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-2 leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
          </section>

          <section className="card border-coral/40 bg-coral/[0.04] p-5">
            <h2 className="font-display text-2xl font-bold text-ink">
              {t.shortTitle}
            </h2>
            <p className="mt-2 text-lg font-semibold leading-relaxed text-ink">
              {t.shortBody}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/join" className="btn btn-primary">
                {t.join}
              </Link>
              <Link href="/help" className="btn btn-secondary">
                {t.getHelp}
              </Link>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
