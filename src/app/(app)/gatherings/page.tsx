import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { DeleteGatheringButton } from "@/components/delete-gathering-button";
import { GatheringComposer } from "@/components/gathering-composer";
import { GatheringDateTime } from "@/components/gathering-datetime";
import { requireViewer } from "@/lib/auth";
import { fill } from "@/lib/i18n/format";
import { getI18n } from "@/lib/i18n/server";
import { gatheringDateTime } from "@/lib/format";
import type { Gathering, PostAuthor } from "@/lib/types";

const GATHERING_SELECT = `
  id, author_id, title, details, location, starts_at, is_removed, created_at, updated_at,
  author:profiles!gatherings_author_id_fkey (id, handle, display_name, avatar_url)
`;

export default async function GatheringsPage() {
  const { supabase, user, profile } = await requireViewer();
  if (!user || !profile) return null;

  const { locale, dict } = await getI18n();
  const t = dict.gatherings;
  const nowIso = new Date().toISOString();
  const isStaff =
    profile.community_role === "moderator" ||
    profile.community_role === "admin";

  const [upcomingResult, pastResult] = await Promise.all([
    supabase
      .from("gatherings")
      .select(GATHERING_SELECT)
      .eq("is_removed", false)
      .gte("starts_at", nowIso)
      .order("starts_at", { ascending: true }),
    supabase
      .from("gatherings")
      .select(GATHERING_SELECT)
      .eq("is_removed", false)
      .lt("starts_at", nowIso)
      .order("starts_at", { ascending: false })
      .limit(20),
  ]);

  const upcoming = (upcomingResult.data ?? []) as unknown as Gathering[];
  const past = (pastResult.data ?? []) as unknown as Gathering[];

  const renderCard = (gathering: Gathering, isPast = false) => {
    const author = gathering.author as PostAuthor | null;
    const canDelete = gathering.author_id === user.id || isStaff;
    return (
      <article
        key={gathering.id}
        className={`card p-4 sm:p-5 ${isPast ? "opacity-80" : ""}`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal/10 px-2.5 py-1 text-xs font-bold text-teal">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden />
              <GatheringDateTime
                startsAt={gathering.starts_at}
                fallback={gatheringDateTime(gathering.starts_at, locale)}
              />
            </span>
            <h3 className="mt-2 font-display text-xl font-bold leading-snug text-ink">
              {gathering.title}
            </h3>
          </div>
          {canDelete ? (
            <DeleteGatheringButton gatheringId={gathering.id} />
          ) : null}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-ink-soft">
          {gathering.location ? (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-coral" aria-hidden />
              {gathering.location}
            </span>
          ) : null}
          {isPast ? <span>{t.past}</span> : null}
        </div>

        {gathering.details ? (
          <p className="mt-3 whitespace-pre-wrap break-words text-[0.95rem] leading-relaxed text-ink-soft">
            {gathering.details}
          </p>
        ) : null}

        {author ? (
          <div className="mt-3 flex items-center gap-2 border-t border-line/70 pt-3">
            <Avatar name={author.display_name} size="sm" />
            <Link
              href={`/members/${author.handle}`}
              className="text-xs font-bold text-ink hover:text-coral"
            >
              {fill(t.host, { name: author.display_name })}
            </Link>
          </div>
        ) : null}
      </article>
    );
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl font-extrabold text-ink">
          {t.title}
        </h1>
        <p className="mt-1 max-w-2xl text-ink-soft">{t.subtitle}</p>
      </header>

      {profile.status === "active" ? (
        <GatheringComposer />
      ) : (
        <div className="card p-4 text-sm font-semibold text-ink-soft">
          {t.paused}
        </div>
      )}

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-ink">
          {t.upcomingTitle}
        </h2>
        {upcoming.length === 0 ? (
          <div className="card p-8 text-center">
            <CalendarDays className="mx-auto h-8 w-8 text-sun" aria-hidden />
            <h3 className="mt-2 font-display text-2xl font-bold text-ink">
              {t.emptyTitle}
            </h3>
            <p className="mt-1 text-ink-soft">{t.emptyBody}</p>
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {upcoming.map((gathering) => renderCard(gathering))}
          </div>
        )}
      </section>

      {past.length > 0 ? (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-ink">
            {t.pastTitle}
          </h2>
          <div className="grid gap-4 lg:grid-cols-2">
            {past.map((gathering) => renderCard(gathering, true))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
