import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { OnboardingForm } from "@/components/onboarding-form";
import { requireViewer } from "@/lib/auth";
import { fill } from "@/lib/i18n/format";
import { getDictionary } from "@/lib/i18n/server";
import type { Profile } from "@/lib/types";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.welcome.metaTitle };
}

export default async function WelcomePage() {
  const { user, profile } = await requireViewer();
  if (!user) redirect("/login");
  const dict = await getDictionary();
  const t = dict.welcome;

  if (!profile) {
    return (
      <>
        <SiteHeader />
        <main className="mx-auto w-full max-w-lg flex-1 px-4 py-16 text-center">
          <h1 className="font-display text-3xl font-extrabold text-ink">
            {t.notReadyTitle}
          </h1>
          <p className="mt-3 text-ink-soft">{t.notReadyBody}</p>
        </main>
      </>
    );
  }

  const initial: Profile = profile;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10">
        <div className="mb-6">
          <p className="text-xs font-extrabold uppercase tracking-widest text-teal">
            {t.step}
          </p>
          <h1 className="mt-1 font-display text-4xl font-extrabold text-ink">
            {fill(t.title, { name: initial.display_name.split(" ")[0] })}
          </h1>
          <p className="mt-2 text-ink-soft">{t.body}</p>
        </div>

        <OnboardingForm profile={initial} />
      </main>
    </>
  );
}
