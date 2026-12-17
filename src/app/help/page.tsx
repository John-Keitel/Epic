import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.help.metaTitle };
}

export default async function HelpPage() {
  const dict = await getDictionary();
  const t = dict.help;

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
            {t.subtitle}
          </p>
        </header>

        <div className="space-y-3">
          {t.faq.map((item) => (
            <details key={item.question} className="card group p-4">
              <summary className="cursor-pointer list-none font-display text-lg font-bold text-ink marker:hidden">
                {item.question}
              </summary>
              <p className="mt-2 leading-relaxed text-ink-soft">{item.answer}</p>
            </details>
          ))}
        </div>

        <section className="card mt-6 border-teal/40 bg-teal/[0.05] p-5">
          <h2 className="font-display text-2xl font-bold text-ink">
            {t.contactTitle}
          </h2>
          <p className="mt-2 leading-relaxed text-ink-soft">{t.contactBody}</p>
          <a
            href="mailto:hello@epic.community"
            className="btn btn-primary mt-4 inline-flex"
          >
            hello@epic.community
          </a>
          <p className="mt-2 text-xs text-ink-soft/70">{t.contactNote}</p>
        </section>

        <p className="mt-6 text-center text-sm text-ink-soft">
          {t.readBefore}
          <Link href="/guidelines" className="font-bold underline">
            {t.guidelines}
          </Link>
          {t.readMiddle}
          <Link href="/" className="font-bold underline">
            {t.home}
          </Link>
          {t.readAfter}
        </p>
      </main>
    </>
  );
}
