import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PostCard } from "@/components/post-card";
import { PostComposer } from "@/components/post-composer";
import { SpaceIcon } from "@/components/space-icon";
import { requireViewer } from "@/lib/auth";
import { getImageUrlMap, resolveImageUrls } from "@/lib/image-urls";
import { localizedSpaceName } from "@/lib/i18n/content";
import { fill } from "@/lib/i18n/format";
import { getI18n } from "@/lib/i18n/server";
import { getCommentCounts, getReactionSummaries } from "@/lib/queries";
import type { Post, Space } from "@/lib/types";

const PAGE_SIZE = 10;

const POST_SELECT = `
  id, space_id, author_id, title, body, image_paths, is_removed, created_at, updated_at,
  author:profiles!posts_author_id_fkey (id, handle, display_name, avatar_url),
  space:spaces (slug, name)
`;

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { supabase, user, profile } = await requireViewer();
  if (!user || !profile) return null;

  const { dict } = await getI18n();
  const t = dict.home;
  const params = await searchParams;
  const page = Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const { data: spaces } = await supabase
    .from("spaces")
    .select("id, slug, name, description, icon, sort_order, is_active")
    .eq("is_active", true)
    .order("sort_order");

  const frontPorch = (spaces as Space[] | null)?.find(
    (space) => space.slug === "front-porch",
  );

  const { data: postsRaw, count } = await supabase
    .from("posts")
    .select(POST_SELECT, { count: "exact" })
    .eq("is_removed", false)
    .order("created_at", { ascending: false })
    .range(from, to);

  const posts = (postsRaw ?? []) as unknown as Post[];
  const postIds = posts.map((post) => post.id);
  const [reactions, commentCounts, imageUrlMap] = await Promise.all([
    getReactionSummaries(supabase, postIds, user.id),
    getCommentCounts(supabase, postIds),
    getImageUrlMap(
      supabase,
      posts.flatMap((post) => post.image_paths ?? []),
    ),
  ]);

  const firstName = profile.display_name.split(" ")[0];
  const hasOlder = (count ?? 0) > to + 1;

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-ink">
            {fill(t.greeting, { name: firstName })}
          </h1>
          <p className="mt-1 text-ink-soft">{t.subtitle}</p>
        </div>
        <Link href="/spaces" className="btn btn-secondary btn-sm">
          {t.allSpaces} <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {(spaces as Space[] | null)?.map((space) => (
          <Link
            key={space.id}
            href={`/spaces/${space.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-white/80 px-3 py-1.5 text-xs font-bold text-ink-soft hover:border-teal hover:text-ink"
          >
            <SpaceIcon icon={space.icon} className="h-3.5 w-3.5" />
            {localizedSpaceName(space.slug, space.name, dict)}
          </Link>
        ))}
      </div>

      {profile.status !== "active" ? (
        <div className="card p-4 text-sm font-semibold text-ink-soft">
          {t.membershipPaused}
        </div>
      ) : frontPorch ? (
        <PostComposer
          userId={user.id}
          spaceId={frontPorch.id}
          spaceSlug={frontPorch.slug}
          spaceName={localizedSpaceName(frontPorch.slug, frontPorch.name, dict)}
        />
      ) : null}

      {posts.length === 0 ? (
        <div className="card p-8 text-center">
          <Sparkles className="mx-auto h-8 w-8 text-sun" aria-hidden />
          <h2 className="mt-2 font-display text-2xl font-bold text-ink">
            {t.emptyTitle}
          </h2>
          <p className="mt-1 text-ink-soft">{t.emptyBody}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              reactions={reactions.get(post.id) ?? []}
              commentCount={commentCounts.get(post.id) ?? 0}
              imageUrls={resolveImageUrls(post.image_paths, imageUrlMap)}
              path="/home"
              viewerId={user.id}
            />
          ))}
        </div>
      )}

      <nav className="flex items-center justify-between gap-3" aria-label={t.feedPagesLabel}>
        {page > 1 ? (
          <Link href={`/home?page=${page - 1}`} className="btn btn-secondary btn-sm">
            {dict.common.newer}
          </Link>
        ) : (
          <span />
        )}
        <span className="text-xs font-bold uppercase tracking-wide text-ink-soft/70">
          {fill(dict.common.page, { page })}
        </span>
        {hasOlder ? (
          <Link href={`/home?page=${page + 1}`} className="btn btn-secondary btn-sm">
            {dict.common.older}
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
