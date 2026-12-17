import Link from "next/link";
import { Check, MessageSquare, Users } from "lucide-react";
import { SpaceIcon } from "@/components/space-icon";
import { SpaceTabs } from "@/components/space-tabs";
import { toggleSpaceMembership } from "@/lib/actions";
import {
  localizedSpaceDescription,
  localizedSpaceGuide,
  localizedSpaceName,
} from "@/lib/i18n/content";
import { pluralize } from "@/lib/i18n/format";
import { getDictionary } from "@/lib/i18n/server";
import { spaceStyle } from "@/lib/spaces";
import type { Space } from "@/lib/types";

export async function SpaceHeader({
  space,
  joined,
  membershipAvailable,
  memberCount,
  postCount,
  canJoin,
}: {
  space: Space;
  joined: boolean;
  membershipAvailable: boolean;
  memberCount: number | null;
  postCount: number;
  canJoin: boolean;
}) {
  const dict = await getDictionary();
  const t = dict.space;
  const style = spaceStyle(space.slug);
  const guide = localizedSpaceGuide(space.slug, dict);
  const name = localizedSpaceName(space.slug, space.name, dict);
  const description = localizedSpaceDescription(
    space.slug,
    space.description,
    dict,
  );

  return (
    <section className="card overflow-hidden">
      <div className={`bg-gradient-to-br ${style.banner} px-5 pb-5 pt-6 sm:px-6`}>
        <div className="flex flex-wrap items-start gap-4">
          <span
            className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full ring-4 ${style.bg} ${style.text} ${style.ring}`}
          >
            <SpaceIcon icon={space.icon} className="h-8 w-8" />
          </span>

          <div className="min-w-0 flex-1">
            <p className={`text-xs font-extrabold uppercase tracking-widest ${style.text}`}>
              {guide.tagline}
            </p>
            <h1 className="mt-1 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
              {name}
            </h1>
            <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">
              {description}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <MessageSquare className="h-3.5 w-3.5" aria-hidden />
                {postCount} {pluralize(postCount, dict.common.posts)}
              </span>
              {memberCount !== null ? (
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" aria-hidden />
                  {memberCount} {pluralize(memberCount, dict.common.members)}
                </span>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col items-start gap-2">
            {membershipAvailable && canJoin ? (
              <form action={toggleSpaceMembership}>
                <input type="hidden" name="space_id" value={space.id} />
                <input type="hidden" name="space_slug" value={space.slug} />
                <input type="hidden" name="joined" value={joined ? "true" : "false"} />
                <button
                  type="submit"
                  title={joined ? t.leaveTitle : t.joinTitle}
                  className={`btn btn-sm ${joined ? "btn-secondary" : "btn-primary"}`}
                >
                  {joined ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden />
                      {t.joined}
                    </>
                  ) : (
                    t.join
                  )}
                </button>
              </form>
            ) : null}
            {!membershipAvailable ? (
              <Link href={`/spaces/${space.slug}`} className="btn btn-primary btn-sm">
                {t.readFeed}
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      <div className="border-t border-line/70 bg-white/50 p-2">
        <SpaceTabs slug={space.slug} />
      </div>
    </section>
  );
}
