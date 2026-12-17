import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  MessageSquare,
  ShieldCheck,
  Users,
} from "lucide-react";
import { requireViewer } from "@/lib/auth";
import {
  localizedSpaceGuide,
  localizedSpaceName,
} from "@/lib/i18n/content";
import { fill, pluralize } from "@/lib/i18n/format";
import { getDictionary } from "@/lib/i18n/server";
import {
  getSpaceBySlug,
  getSpaceMemberCount,
  getSpacePostCount,
  spaceStyle,
} from "@/lib/spaces";

export default async function SpaceAboutPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { supabase } = await requireViewer();

  const space = await getSpaceBySlug(supabase, slug);
  if (!space) notFound();

  const dict = await getDictionary();
  const t = dict.space.about;

  const [postCount, memberCount] = await Promise.all([
    getSpacePostCount(supabase, space.id),
    getSpaceMemberCount(supabase, space.id),
  ]);
  const guide = localizedSpaceGuide(space.slug, dict);
  const style = spaceStyle(space.slug);
  const spaceName = localizedSpaceName(space.slug, space.name, dict);

  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
      <section className="card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <BookOpen className={`h-5 w-5 ${style.text}`} aria-hidden />
          <h2 className="font-display text-2xl font-extrabold text-ink">
            {fill(t.title, { name: spaceName })}
          </h2>
        </div>
        <p className="mt-3 text-lg leading-relaxed text-ink-soft">
          {guide.about}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-line bg-cream/60 p-3">
            <MessageSquare className="h-4 w-4 text-teal" aria-hidden />
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">
              {postCount}
            </p>
            <p className="text-xs font-bold uppercase tracking-wide text-ink-soft/80">
              {pluralize(postCount, dict.common.posts)}
            </p>
          </div>
          <div className="rounded-xl border border-line bg-cream/60 p-3">
            <Users className="h-4 w-4 text-teal" aria-hidden />
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">
              {memberCount ?? "—"}
            </p>
            <p className="text-xs font-bold uppercase tracking-wide text-ink-soft/80">
              {memberCount === null
                ? dict.common.members.other
                : pluralize(memberCount, dict.common.members)}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <ShieldCheck className="h-4 w-4 text-teal" aria-hidden />
            {t.houseRules}
          </h3>
          <ol className="mt-3 space-y-2">
            {guide.rules.map((rule, index) => (
              <li key={rule} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-extrabold text-cream">
                  {index + 1}
                </span>
                {rule}
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/guidelines" className="btn btn-secondary btn-sm">
            {t.guidelines}
          </Link>
          <Link href="/help" className="btn btn-ghost btn-sm text-ink-soft">
            {t.getHelp}
          </Link>
        </div>
      </section>

      <aside className="space-y-4">
        <section className="card p-5">
          <h2 className="font-display text-lg font-bold text-ink">
            {t.findPeopleTitle}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">
            {fill(t.findPeopleBody, { name: spaceName })}
          </p>
          <div className="mt-4 space-y-2">
            <Link
              href={`/spaces/${space.slug}/members`}
              className="btn btn-secondary btn-sm w-full"
            >
              {t.meetMembers}
            </Link>
            <Link
              href={`/spaces/${space.slug}`}
              className="btn btn-primary btn-sm w-full"
            >
              {t.goToFeed} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>

        <section className="card p-5">
          <h2 className="font-display text-lg font-bold text-ink">
            {t.anotherRoomTitle}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">
            {t.anotherRoomBody}
          </p>
          <Link href="/spaces" className="btn btn-ghost btn-sm mt-3 text-coral">
            {t.allSpaces} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </section>
      </aside>
    </div>
  );
}
