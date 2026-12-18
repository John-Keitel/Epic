import Image from "next/image";
import Link from "next/link";
import {
  Armchair,
  ArrowRight,
  CalendarDays,
  Coffee,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Avatar } from "@/components/avatar";
import { Confetti } from "@/components/confetti";
import { Logo } from "@/components/logo";
import { SiteHeader } from "@/components/site-header";
import { getViewer } from "@/lib/auth";
import { getI18n } from "@/lib/i18n/server";
import { fill } from "@/lib/i18n/format";
import { gatheringDateTime } from "@/lib/format";
import { GatheringDateTime } from "@/components/gathering-datetime";

const SPACES = [
  {
    icon: Armchair,
    slug: "front-porch",
    members: ["Jasmine R.", "Marco T.", "Leah M.", "Dee W."],
    color: "bg-sky",
    excerptAuthor: "Jasmine R.",
    reactions: [24, 7, 5],
  },
  {
    icon: HeartHandshake,
    slug: "ive-been-there",
    members: ["Marco T.", "Ana P.", "Chris B.", "Sam K."],
    color: "bg-coral",
    excerptAuthor: "Marco T.",
    reactions: [31, 12, 8],
  },
  {
    icon: Coffee,
    slug: "break-room",
    members: ["Leah M.", "Dee W.", "Rob H.", "Nia F."],
    color: "bg-sun",
    excerptAuthor: "Leah M.",
    reactions: [18, 6, 3],
  },
] as const;

export default async function LandingPage() {
  const { supabase, user } = await getViewer();
  const { locale, dict } = await getI18n();
  const t = dict.landing;

  const { data: upcomingRaw } = await supabase
    .from("gatherings")
    .select("id, title, location, starts_at")
    .eq("is_removed", false)
    .gte("starts_at", new Date().toISOString())
    .order("starts_at", { ascending: true })
    .limit(5);

  const upcoming = (upcomingRaw ?? []) as {
    id: string;
    title: string;
    location: string | null;
    starts_at: string;
  }[];

  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        <section className="relative isolate flex min-h-[440px] w-full items-center overflow-hidden bg-cream sm:min-h-[500px] lg:min-h-[560px]">
          <div className="absolute inset-y-0 right-0 w-full sm:w-[65%]">
            <Image
              src="/community-banner.jpg"
              alt={t.subtitle}
              width={2400}
              height={1340}
              className="h-full w-full object-cover object-center"
              priority
            />
            <div className="absolute inset-0 hidden bg-gradient-to-r from-cream via-cream/60 via-30% to-transparent to-45% sm:block" />
          </div>
          <div className="absolute inset-0 bg-cream/75 sm:hidden" />
          <div className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
            <div className="max-w-xl">
              <p className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-teal ring-1 ring-line">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                {t.pill}
              </p>
              <h1 className="mt-4 font-display text-5xl font-extrabold leading-[0.95] text-ink sm:text-6xl lg:text-7xl">
                {t.title}
              </h1>
              <p className="mt-4 font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">
                {t.subtitle}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                {t.body}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={user ? "/home" : "/join"}
                  className="btn btn-primary text-base"
                >
                  {user ? t.openCommunity : t.comeSit}
                </Link>
                <Link
                  href={user ? "/spaces" : "/login"}
                  className="btn btn-secondary text-base"
                >
                  {user ? t.browseSpaces : t.seeWhatsHappening}
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-ink-soft">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-teal" aria-hidden />
                  {t.badges.private}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-teal" aria-hidden />
                  {t.badges.roles}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HeartHandshake className="h-4 w-4 text-teal" aria-hidden />
                  {t.badges.noAds}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="community" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 font-display text-3xl font-extrabold text-ink">
                {t.community.title} <Confetti />
              </h2>
              <p className="mt-1 text-ink-soft">{t.community.subtitle}</p>
            </div>
            <Link href="/spaces" className="btn btn-secondary btn-sm">
              {t.community.browseAll}
            </Link>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {SPACES.map((space) => {
              const Icon = space.icon;
              const copy = t.community.spaces[space.slug];
              return (
                <Link
                  key={space.slug}
                  href={`/spaces/${space.slug}`}
                  className="card group flex flex-col p-4 transition hover:border-teal/60 hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white ${space.color}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-ink group-hover:text-coral">
                        {copy.name}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                        {copy.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex -space-x-2">
                    {space.members.map((member) => (
                      <Avatar key={member} name={member} size="sm" />
                    ))}
                    <span className="inline-flex h-8 items-center rounded-full bg-cream-deep px-2 text-xs font-bold text-ink-soft ring-2 ring-white">
                      +{space.members.length * 7}
                    </span>
                  </div>

                  <div className="mt-3 rounded-xl border border-line bg-cream/70 p-3">
                    <div className="flex items-center gap-2">
                      <Avatar name={space.excerptAuthor} size="sm" />
                      <span className="text-xs font-bold text-ink">
                        {space.excerptAuthor}
                      </span>
                      <span className="ml-auto text-[11px] font-semibold text-ink-soft/70">
                        {fill(dict.time.hours, { count: 2 })}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      {copy.excerpt}
                    </p>
                    <div className="mt-2 flex gap-4 text-xs font-bold text-ink-soft">
                      <span aria-label={t.community.reactions.hearts}>
                        ♥ {space.reactions[0]}
                      </span>
                      <span aria-label={t.community.reactions.replies}>
                        ◍ {space.reactions[1]}
                      </span>
                      <span aria-label={t.community.reactions.claps}>
                        ✦ {space.reactions[2]}
                      </span>
                    </div>
                  </div>

                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-coral">
                    {fill(t.community.visit, { name: copy.name })}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section
          id="gatherings"
          className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.4fr_1fr]"
        >
          <div id="stories" className="card flex flex-col justify-center gap-3 p-6 sm:p-8">
            <h2 className="font-display text-3xl font-extrabold text-ink">
              {t.stories.title}
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">
              {t.stories.body}
            </p>
            <div>
              <Link href="/join" className="btn btn-primary">
                {t.stories.join}
              </Link>
            </div>
          </div>

          <aside className="card p-5">
            <h2 className="font-display text-xl font-bold text-ink">
              {t.gatherings.title}
            </h2>
            {upcoming.length === 0 ? (
              <p className="mt-4 rounded-xl border border-dashed border-line bg-cream/60 p-4 text-sm font-semibold text-ink-soft">
                {t.gatherings.empty}
              </p>
            ) : (
              <ul className="mt-4 space-y-4">
                {upcoming.map((gathering) => (
                  <li key={gathering.id} className="flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal">
                      <CalendarDays className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="font-bold text-ink">{gathering.title}</p>
                      <p className="text-sm text-ink-soft">
                        <GatheringDateTime
                          startsAt={gathering.starts_at}
                          fallback={gatheringDateTime(gathering.starts_at, locale)}
                        />
                        {gathering.location ? ` · ${gathering.location}` : ""}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            <Link
              href={user ? "/gatherings" : "/login"}
              className="btn btn-primary btn-sm mt-5 w-full"
            >
              {t.gatherings.viewAll}
            </Link>
            <Link href="/guidelines" className="btn btn-secondary btn-sm mt-2 w-full">
              {t.gatherings.guidelines}
            </Link>
          </aside>
        </section>
      </main>

      <footer className="mt-8 border-t border-line bg-cream-deep/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-ink-soft sm:flex-row sm:px-6">
          <Logo />
          <p className="max-w-md text-center">
            {t.footer.tagline}
          </p>
          <nav className="flex gap-4 font-bold">
            <Link href="/guidelines" className="hover:text-coral">
              {t.footer.guidelines}
            </Link>
            <Link href="/help" className="hover:text-coral">
              {t.footer.help}
            </Link>
            {user ? (
              <Link href="/home" className="hover:text-coral">
                {t.footer.community}
              </Link>
            ) : (
              <Link href="/login" className="hover:text-coral">
                {t.footer.signIn}
              </Link>
            )}
          </nav>
        </div>
      </footer>
    </>
  );
}
