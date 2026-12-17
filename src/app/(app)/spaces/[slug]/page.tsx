import Link from "next/link";
import { notFound } from "next/navigation";
import { Sparkles } from "lucide-react";
import { PostCard } from "@/components/post-card";
import { PostComposer } from "@/components/post-composer";
import { requireViewer } from "@/lib/auth";
import { getImageUrlMap, resolveImageUrls } from "@/lib/image-urls";
import { localizedSpaceName } from "@/lib/i18n/content";
import { fill } from "@/lib/i18n/format";
import { getI18n } from "@/lib/i18n/server";
import { getCommentCounts, getReactionSummaries } from "@/lib/queries";
import { getSpaceBySlug } from "@/lib/spaces";
import type { Post } from "@/lib/types";

const PAGE_SIZE = 15;
const TOP_LIMIT = 60;

const POST_SELECT = `
  id, space_id, author_id, title, body, image_paths, is_removed, created_at, updated_at,
  author:profiles!posts_author_id_fkey (id, handle, display_name, avatar_url),
  space:spaces (slug, name)
`;

export default async function SpacePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sort?: string; page?: string }>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const sort = query.sort === "top" ? "top" : "new";
  const page = Math.max(1, Number.parseInt(query.page ?? "1", 10) || 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const { supabase, user, profile } = await requireViewer();
  if (!user || !profile) return null;

  const space = await getSpaceBySlug(supabase, slug);
  if (!space) notFound();
  const { dict } = await getI18n();
  const t = dict.space;

  let posts: Post[] = [];
  let total = 0;

  if (sort === "top") {
    const { data } = await supabase
      .from("posts")
      .select(POST_SELECT)
      .eq("space_id", space.id)
      .eq("is_removed", false)
      .order("created_at", { ascending: false })
      .limit(TOP_LIMIT);

    posts = (data ?? []) as unknown as Post[];
    total = posts.length;
  } else {
    const { data, count } = await supabase
      .from("posts")
      .select(POST_SELECT, { count: "exact" })
      .eq("space_id", space.id)
      .eq("is_removed", false)
      .order("created_at", { ascending: false })
      .range(from, to);

    posts = (data ?? []) as unknown as Post[];
    total = count ?? 0;
  }

  const postIds = posts.map((post) => post.id);
  const [reactions, commentCounts, imageUrlMap] = await Promise.all([
    getReactionSummaries(supabase, postIds, user.id),
    getCommentCounts(supabase, postIds),
    getImageUrlMap(
      supabase,
      posts.flatMap((post) => post.image_paths ?? []),
    ),
  ]);

  if (sort === "top") {
    const score = (postId: string) =>
      (reactions.get(postId) ?? []).reduce((sum, item) => sum + item.count, 0);
    posts = [...posts].sort((a, b) => score(b.id) - score(a.id));
  }

  const hasOlder = sort === "new" && total > to + 1;
  const basePath = `/spaces/${space.slug}`;
  const spaceName = localizedSpaceName(space.slug, space.name, dict);

  return (
    <div className="space-y-4" id="feed">
      {profile.status === "active" ? (
        <PostComposer
          userId={user.id}
          spaceId={space.id}
          spaceSlug={space.slug}
          spaceName={spaceName}
        />
      ) : (
        <div className="card p-4 text-sm font-semibold text-ink-soft">
          {t.postingPaused}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold text-ink">
          {t.conversation}
        </h2>
        <div className="flex gap-1 rounded-xl border border-line bg-white/70 p-1">
          <Link
            href={basePath}
            aria-current={sort === "new" ? "page" : undefined}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              sort === "new"
                ? "bg-ink text-cream"
                : "text-ink-soft hover:bg-cream-deep"
            }`}
          >
            {t.new}
          </Link>
          <Link
            href={`${basePath}?sort=top`}
            aria-current={sort === "top" ? "page" : undefined}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
              sort === "top"
                ? "bg-ink text-cream"
                : "text-ink-soft hover:bg-cream-deep"
            }`}
          >
            {t.top}
          </Link>
        </div>
      </div>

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
              path={basePath}
              viewerId={user.id}
            />
          ))}
        </div>
      )}

      {sort === "new" ? (
        <nav
          className="flex items-center justify-between gap-3"
          aria-label={t.feedPagesLabel}
        >
          {page > 1 ? (
            <Link
              href={`${basePath}?page=${page - 1}`}
              className="btn btn-secondary btn-sm"
            >
              {dict.common.newer}
            </Link>
          ) : (
            <span />
          )}
          <span className="text-xs font-bold uppercase tracking-wide text-ink-soft/70">
            {fill(dict.common.page, { page })}
          </span>
          {hasOlder ? (
            <Link
              href={`${basePath}?page=${page + 1}`}
              className="btn btn-secondary btn-sm"
            >
              {dict.common.older}
            </Link>
          ) : (
            <span />
          )}
        </nav>
      ) : (
        <p className="text-center text-xs font-bold uppercase tracking-wide text-ink-soft/70">
          {t.topNote}
        </p>
      )}
    </div>
  );
}
