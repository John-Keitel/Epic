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
  getSpaceBySlug,
  getSpaceMemberCount,
  getSpacePostCount,
  spaceGuide,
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

  const [postCount, memberCount] = await Promise.all([
    getSpacePostCount(supabase, space.id),
    getSpaceMemberCount(supabase, space.id),
  ]);
  const guide = spaceGuide(space.slug);
  const style = spaceStyle(space.slug);

  return (
    <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
      <section className="card p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <BookOpen className={`h-5 w-5 ${style.text}`} aria-hidden />
          <h2 className="font-display text-2xl font-extrabold text-ink">
            About {space.name}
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
              {postCount === 1 ? "post" : "posts"}
            </p>
          </div>
          <div className="rounded-xl border border-line bg-cream/60 p-3">
            <Users className="h-4 w-4 text-teal" aria-hidden />
            <p className="mt-1 font-display text-2xl font-extrabold text-ink">
              {memberCount ?? "—"}
            </p>
            <p className="text-xs font-bold uppercase tracking-wide text-ink-soft/80">
              {memberCount === 1 ? "member" : "members"}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <ShieldCheck className="h-4 w-4 text-teal" aria-hidden />
            House rules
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
            Community guidelines
          </Link>
          <Link href="/help" className="btn btn-ghost btn-sm text-ink-soft">
            Get help
          </Link>
        </div>
      </section>

      <aside className="space-y-4">
        <section className="card p-5">
          <h2 className="font-display text-lg font-bold text-ink">
            Find your people
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">
            See who is spending time in {space.name} and what they are talking
            about.
          </p>
          <div className="mt-4 space-y-2">
            <Link
              href={`/spaces/${space.slug}/members`}
              className="btn btn-secondary btn-sm w-full"
            >
              Meet the members
            </Link>
            <Link
              href={`/spaces/${space.slug}`}
              className="btn btn-primary btn-sm w-full"
            >
              Go to the feed <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>

        <section className="card p-5">
          <h2 className="font-display text-lg font-bold text-ink">
            Looking for another room?
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">
            EPIC has a few spaces, not a hundred empty forums. Browse the rest
            of the community.
          </p>
          <Link href="/spaces" className="btn btn-ghost btn-sm mt-3 text-coral">
            All spaces <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </section>
      </aside>
    </div>
  );
}
