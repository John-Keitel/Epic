import Link from "next/link";
import { ArrowRight, Check, Users } from "lucide-react";
import { SpaceIcon } from "@/components/space-icon";
import { requireViewer } from "@/lib/auth";
import { timeAgo } from "@/lib/format";
import {
  localizedSpaceDescription,
  localizedSpaceName,
} from "@/lib/i18n/content";
import { fill, pluralize } from "@/lib/i18n/format";
import { getI18n } from "@/lib/i18n/server";
import {
  getJoinedSpaceIds,
  getSpaceMemberCounts,
  spaceStyle,
} from "@/lib/spaces";
import type { Space } from "@/lib/types";

export default async function SpacesPage() {
  const { supabase, user } = await requireViewer();
  if (!user) return null;
  const { locale, dict } = await getI18n();
  const t = dict.spacesList;

  const { data: spacesRaw } = await supabase
    .from("spaces")
    .select("id, slug, name, description, icon, sort_order, is_active")
    .eq("is_active", true)
    .order("sort_order");

  const spaces = (spacesRaw ?? []) as Space[];
  const spaceIds = spaces.map((space) => space.id);

  const { data: recentPosts } = await supabase
    .from("posts")
    .select("space_id, created_at")
    .eq("is_removed", false);

  const stats = new Map<string, { count: number; latest: string | null }>();
  for (const row of recentPosts ?? []) {
    const entry = stats.get(row.space_id) ?? { count: 0, latest: null };
    entry.count += 1;
    if (!entry.latest || row.created_at > entry.latest) {
      entry.latest = row.created_at;
    }
    stats.set(row.space_id, entry);
  }

  const [joined, memberCounts] = await Promise.all([
    getJoinedSpaceIds(supabase, user.id),
    getSpaceMemberCounts(supabase, spaceIds),
  ]);

  const joinedSpaces = spaces.filter((space) => joined.ids.has(space.id));

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-extrabold text-ink">
          {t.title}
        </h1>
        <p className="mt-1 max-w-2xl text-ink-soft">{t.subtitle}</p>
      </header>

      {joinedSpaces.length > 0 ? (
        <section>
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <Check className="h-4 w-4 text-teal" aria-hidden />
            {t.yourSpaces}
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {joinedSpaces.map((space) => {
              const style = spaceStyle(space.slug);
              return (
                <Link
                  key={space.id}
                  href={`/spaces/${space.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-3 py-1.5 text-xs font-bold text-ink-soft transition hover:border-teal hover:text-ink"
                >
                  <SpaceIcon icon={space.icon} className={`h-3.5 w-3.5 ${style.text}`} />
                  {localizedSpaceName(space.slug, space.name, dict)}
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      <section>
        <h2 className="font-display text-lg font-bold text-ink">{t.allSpaces}</h2>
        <div className="mt-2 grid gap-4 sm:grid-cols-2">
          {spaces.map((space) => {
            const style = spaceStyle(space.slug);
            const stat = stats.get(space.id);
            const memberCount = memberCounts.get(space.id) ?? 0;
            const isJoined = joined.ids.has(space.id);

            return (
              <Link
                key={space.id}
                href={`/spaces/${space.slug}`}
                className="card group flex flex-col p-5 transition hover:border-teal/60 hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ring-4 ${style.bg} ${style.text} ${style.ring}`}
                  >
                    <SpaceIcon icon={space.icon} className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-bold text-ink group-hover:text-coral">
                        {localizedSpaceName(space.slug, space.name, dict)}
                      </h3>
                      {isJoined ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-teal/10 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-teal">
                          <Check className="h-3 w-3" aria-hidden />
                          {t.joined}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {localizedSpaceDescription(space.slug, space.description, dict)}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-3 text-xs font-bold text-ink-soft">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span>
                      {stat?.count ?? 0} {pluralize(stat?.count ?? 0, dict.common.posts)}
                    </span>
                    {joined.available ? (
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" aria-hidden />
                        {memberCount}
                      </span>
                    ) : null}
                    {stat?.latest ? (
                      <span className="text-ink-soft/70">
                        {fill(t.last, {
                          time: timeAgo(stat.latest, dict.time, locale),
                        })}
                      </span>
                    ) : null}
                  </span>
                  <span className="inline-flex items-center gap-1 text-coral">
                    {t.visit} <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
