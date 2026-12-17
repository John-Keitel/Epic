import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { JoinForm } from "@/components/join-form";
import { getDictionary } from "@/lib/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.auth.join.metaTitle };
}

export default async function JoinPage() {
  const dict = await getDictionary();
  const t = dict.auth.join;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto grid max-w-6xl flex-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:pt-8">
          <h1 className="font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
            {t.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            {t.body}
          </p>
          <ul className="mt-6 space-y-3 text-sm font-semibold text-ink-soft">
            {t.benefits.map((benefit) => (
              <li
                key={benefit}
                className="rounded-xl bg-white/70 p-3 ring-1 ring-line"
              >
                {benefit}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-soft">
            {t.alreadyMember}{" "}
            <Link href="/login" className="font-bold underline">
              {t.signIn}
            </Link>
            .
          </p>
        </div>

        <JoinForm />
      </main>
    </>
  );
}
