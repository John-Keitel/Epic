import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, PenLine, Users } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { MemberCard } from "@/components/member-card";
import { requireViewer } from "@/lib/auth";
import {
  getSpaceBySlug,
  getSpaceContributors,
  spaceStyle,
} from "@/lib/spaces";
import type { DirectoryProfile } from "@/lib/types";

const PROFILE_COLUMNS =
  "id, handle, display_name, role_title, region, bio, avatar_url, community_role, created_at";

export default async function SpaceMembersPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { supabase, user } = await requireViewer();
  if (!user) return null;

  const space = await getSpaceBySlug(supabase, slug);
  if (!space) notFound();

  const contributors = await getSpaceContributors(supabase, space.id);
  const contributorIds = contributors.map((entry) => entry.id);

  const { data: membershipRows } = await supabase
    .from("space_members")
    .select("user_id, created_at")
    .eq("space_id", space.id)
    .order("created_at", { ascending: true })
    .limit(120);

  const joinedIds = (membershipRows ?? []).map((row) => row.user_id);
  const allIds = [...new Set([...joinedIds, ...contributorIds])];

  const { data: profileRows } = allIds.length
    ? await supabase
        .from("member_directory")
        .select(PROFILE_COLUMNS)
        .in("id", allIds)
    : { data: [] as DirectoryProfile[] };

  const profilesById = new Map(
    ((profileRows ?? []) as DirectoryProfile[]).map((profile) => [
      profile.id,
      profile,
    ]),
  );

  const joinedMembers = joinedIds
    .map((id) => profilesById.get(id))
    .filter((profile): profile is DirectoryProfile => Boolean(profile));

  const style = spaceStyle(space.slug);

  return (
    <div className="space-y-5">
      <section className="card p-5 sm:p-6">
        <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold text-ink">
          <Users className={`h-5 w-5 ${style.text}`} aria-hidden />
          Members of {space.name}
        </h2>
        <p className="mt-2 max-w-2xl text-ink-soft">
          The people who call this room home, plus the voices who keep the
          conversation going.
        </p>
      </section>

      <section className="card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-xl font-bold text-ink">
            Joined this space
          </h3>
          <span className="rounded-full bg-cream-deep px-2.5 py-1 text-xs font-extrabold text-ink-soft">
            {joinedMembers.length}
          </span>
        </div>

        {joinedMembers.length === 0 ? (
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            No one has joined yet. Be the first — use the join button at the top
            of this space.
          </p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {joinedMembers.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </section>

      <section className="card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
            <PenLine className={`h-4 w-4 ${style.text}`} aria-hidden />
            Top contributors
          </h3>
          <span className="rounded-full bg-cream-deep px-2.5 py-1 text-xs font-extrabold text-ink-soft">
            {contributors.length}
          </span>
        </div>

        {contributors.length === 0 ? (
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            No posts yet. The first voice in this room could be yours.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-line">
            {contributors.map(({ id, count }, index) => {
              const profile = profilesById.get(id);
              if (!profile) return null;

              return (
                <li key={id} className="flex items-center gap-3 py-2.5">
                  <span className="w-5 shrink-0 text-center text-xs font-extrabold text-ink-soft/60">
                    {index + 1}
                  </span>
                  <Avatar name={profile.display_name} size="sm" />
                  <span className="min-w-0 flex-1">
                    <Link
                      href={`/members/${profile.handle}`}
                      className="block truncate text-sm font-bold text-ink hover:text-coral"
                    >
                      {profile.display_name}
                      {profile.id === user.id ? (
                        <span className="ml-2 rounded-full bg-teal/10 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-teal">
                          You
                        </span>
                      ) : null}
                    </Link>
                    <span className="block truncate text-xs text-ink-soft">
                      @{profile.handle}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full bg-cream-deep px-2.5 py-1 text-xs font-bold text-ink-soft">
                    {count} {count === 1 ? "post" : "posts"}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <div className="text-center">
        <Link
          href={`/spaces/${space.slug}`}
          className="inline-flex items-center gap-1 text-sm font-bold text-coral hover:underline"
        >
          Back to the {space.name} feed
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
