import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { CommentForm } from "@/components/comment-form";
import { DeletePostButton } from "@/components/delete-post-button";
import { PostImages } from "@/components/post-images";
import { ReactionBar } from "@/components/reaction-bar";
import { ReportForm } from "@/components/report-form";
import { blockMember } from "@/lib/actions";
import { requireViewer } from "@/lib/auth";
import { getImageUrlMap, resolveImageUrls } from "@/lib/image-urls";
import { timeAgo } from "@/lib/format";
import { localizedSpaceName } from "@/lib/i18n/content";
import { fill } from "@/lib/i18n/format";
import { getI18n } from "@/lib/i18n/server";
import { getReactionSummaries } from "@/lib/queries";
import type { Comment, Post } from "@/lib/types";

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { supabase, user, profile } = await requireViewer();
  if (!user || !profile) return null;
  const { locale, dict } = await getI18n();
  const p = dict.posts;

  const { data: postRaw } = await supabase
    .from("posts")
    .select(
      `id, space_id, author_id, title, body, image_paths, is_removed, created_at, updated_at,
       author:profiles!posts_author_id_fkey (id, handle, display_name, avatar_url),
       space:spaces (slug, name)`,
    )
    .eq("id", id)
    .maybeSingle();

  if (!postRaw) notFound();
  const post = postRaw as unknown as Post;
  if (post.is_removed) notFound();

  const { data: commentsRaw } = await supabase
    .from("comments")
    .select(
      `id, post_id, author_id, body, image_paths, is_removed, created_at,
       author:profiles!comments_author_id_fkey (id, handle, display_name, avatar_url)`,
    )
    .eq("post_id", id)
    .eq("is_removed", false)
    .order("created_at", { ascending: true });

  const comments = (commentsRaw ?? []) as unknown as Comment[];
  const [reactions, imageUrlMap] = await Promise.all([
    getReactionSummaries(supabase, [post.id], user.id),
    getImageUrlMap(supabase, [
      ...(post.image_paths ?? []),
      ...comments.flatMap((comment) => comment.image_paths ?? []),
    ]),
  ]);
  const path = `/posts/${post.id}`;
  const author = post.author;
  const spaceName = post.space
    ? localizedSpaceName(post.space.slug, post.space.name, dict)
    : null;

  return (
    <div className="space-y-4">
      <Link
        href={post.space ? `/spaces/${post.space.slug}` : "/home"}
        className="inline-flex items-center gap-1 text-sm font-bold text-ink-soft hover:text-coral"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {spaceName ?? p.backToHome}
      </Link>

      <article className="card p-5 sm:p-6">
        <header className="flex items-center gap-3">
          <Avatar name={author?.display_name ?? p.memberFallback} size="lg" />
          <div>
            <Link
              href={author ? `/members/${author.handle}` : "#"}
              className="font-display text-xl font-bold text-ink hover:text-coral"
            >
              {author?.display_name ?? p.formerMember}
            </Link>
            <p className="text-sm text-ink-soft">
              {author ? `@${author.handle}` : ""}
            </p>
            <p className="text-xs font-semibold text-ink-soft/70">
              {timeAgo(post.created_at, dict.time, locale)}
              {post.space ? (
                <>
                  {" · "}
                  <Link href={`/spaces/${post.space.slug}`} className="hover:underline">
                    {spaceName}
                  </Link>
                </>
              ) : null}
            </p>
          </div>
        </header>

        {post.title ? (
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-ink">
            {post.title}
          </h1>
        ) : null}
        <p className="mt-3 whitespace-pre-wrap break-words text-lg leading-relaxed text-ink-soft">
          {post.body}
        </p>
        <PostImages urls={resolveImageUrls(post.image_paths, imageUrlMap)} />

        <footer className="mt-5 flex flex-wrap items-center gap-4 border-t border-line/70 pt-3">
          <ReactionBar
            postId={post.id}
            path={path}
            summary={reactions.get(post.id) ?? []}
          />
          <div className="ml-auto flex items-center gap-4">
            {post.author_id === user.id ? (
              <DeletePostButton postId={post.id} redirectTo={path} />
            ) : null}
            {author && author.id !== user.id ? (
              <form action={blockMember}>
                <input type="hidden" name="blocked_id" value={author.id} />
                <input type="hidden" name="path" value={path} />
                <button
                  type="submit"
                  className="text-xs font-bold text-ink-soft/70 hover:text-coral-dark"
                >
                  {fill(p.blockNamed, { name: author.display_name.split(" ")[0] })}
                </button>
              </form>
            ) : null}
            <ReportForm targetType="post" targetId={post.id} />
          </div>
        </footer>
      </article>

      <section className="card p-5 sm:p-6">
        <h2 className="font-display text-xl font-bold text-ink">
          {comments.length === 0
            ? p.replies.empty
            : comments.length === 1
              ? fill(p.replies.one, { count: comments.length })
              : fill(p.replies.other, { count: comments.length })}
        </h2>

        <ol className="mt-4 space-y-4">
          {comments.map((comment) => (
            <li key={comment.id} className="flex gap-3">
              <Avatar
                name={comment.author?.display_name ?? p.memberFallback}
                size="sm"
              />
              <div className="min-w-0 flex-1 rounded-2xl bg-cream/70 px-4 py-3">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <Link
                    href={
                      comment.author ? `/members/${comment.author.handle}` : "#"
                    }
                    className="text-sm font-bold text-ink hover:text-coral"
                  >
                    {comment.author?.display_name ?? p.formerMember}
                  </Link>
                  <span className="text-xs font-semibold text-ink-soft/70">
                    {timeAgo(comment.created_at, dict.time, locale)}
                  </span>
                  <span className="ml-auto flex items-center gap-3">
                    {comment.author && comment.author.id !== user.id ? (
                      <form action={blockMember}>
                        <input
                          type="hidden"
                          name="blocked_id"
                          value={comment.author.id}
                        />
                        <input type="hidden" name="path" value={path} />
                        <button
                          type="submit"
                          className="text-[11px] font-bold text-ink-soft/60 hover:text-coral-dark"
                        >
                          {p.block}
                        </button>
                      </form>
                    ) : null}
                    <ReportForm targetType="comment" targetId={comment.id} />
                  </span>
                </div>
                <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-relaxed text-ink-soft">
                  {comment.body}
                </p>
                <PostImages
                  urls={resolveImageUrls(comment.image_paths, imageUrlMap)}
                  compact
                />
              </div>
            </li>
          ))}
        </ol>

        {profile.status === "active" ? (
          <CommentForm postId={post.id} userId={user.id} />
        ) : (
          <p className="mt-4 text-sm font-semibold text-ink-soft">
            {p.replyPaused}
          </p>
        )}
      </section>
    </div>
  );
}
