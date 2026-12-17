import Link from "next/link";
import { ShieldCheck, Users, MessageSquare, FileWarning, ArrowUpRight } from "lucide-react";
import { PostImages } from "@/components/post-images";
import { moderationAction, resolveReport } from "@/lib/actions";
import { requireStaff } from "@/lib/auth";
import { daysAgoISO, timeAgo } from "@/lib/format";
import { getImageUrlMap, resolveImageUrls } from "@/lib/image-urls";
import { localizedReportReason } from "@/lib/i18n/content";
import { fill } from "@/lib/i18n/format";
import { getI18n } from "@/lib/i18n/server";
import type { ReportStatus } from "@/lib/types";

interface AdminReport {
  id: string;
  reporter_id: string;
  target_type: "post" | "comment" | "member";
  target_id: string;
  reason: string;
  details: string | null;
  status: ReportStatus;
  created_at: string;
  reporter: { display_name: string; handle: string } | null;
}

export default async function AdminPage() {
  const { supabase } = await requireStaff();
  const { locale, dict } = await getI18n();
  const t = dict.admin;

  const [membersCount, postsWeek, commentsCount, openReports] =
    await Promise.all([
      supabase
        .from("profiles")
        .select("id", { count: "exact", head: true })
        .eq("status", "active"),
      supabase
        .from("posts")
        .select("id", { count: "exact", head: true })
        .eq("is_removed", false)
        .gte("created_at", daysAgoISO(7)),
      supabase
        .from("comments")
        .select("id", { count: "exact", head: true })
        .eq("is_removed", false),
      supabase
        .from("reports")
        .select("id", { count: "exact", head: true })
        .in("status", ["open", "reviewing"]),
    ]);

  const { data: reportsRaw } = await supabase
    .from("reports")
    .select(
      `id, reporter_id, target_type, target_id, reason, details, status, created_at,
       reporter:profiles!reports_reporter_id_fkey (display_name, handle)`,
    )
    .in("status", ["open", "reviewing"])
    .order("created_at", { ascending: true })
    .limit(50);

  const reports = (reportsRaw ?? []) as unknown as AdminReport[];

  const postIds = reports
    .filter((report) => report.target_type === "post")
    .map((report) => report.target_id);
  const commentIds = reports
    .filter((report) => report.target_type === "comment")
    .map((report) => report.target_id);
  const memberIds = reports
    .filter((report) => report.target_type === "member")
    .map((report) => report.target_id);

  const [targetPosts, targetComments, targetMembers] = await Promise.all([
    postIds.length
      ? supabase
          .from("posts")
          .select("id, title, body, image_paths, author_id, is_removed")
          .in("id", postIds)
      : Promise.resolve({ data: [] as { id: string; title: string | null; body: string; image_paths: string[]; author_id: string; is_removed: boolean }[] }),
    commentIds.length
      ? supabase
          .from("comments")
          .select("id, post_id, body, image_paths, author_id, is_removed")
          .in("id", commentIds)
      : Promise.resolve({ data: [] as { id: string; post_id: string; body: string; image_paths: string[]; author_id: string; is_removed: boolean }[] }),
    memberIds.length
      ? supabase
          .from("profiles")
          .select("id, handle, display_name, status")
          .in("id", memberIds)
      : Promise.resolve({ data: [] as { id: string; handle: string; display_name: string; status: string }[] }),
  ]);

  const postsById = new Map((targetPosts.data ?? []).map((row) => [row.id, row]));
  const commentsById = new Map((targetComments.data ?? []).map((row) => [row.id, row]));
  const membersById = new Map((targetMembers.data ?? []).map((row) => [row.id, row]));
  const imageUrlMap = await getImageUrlMap(supabase, [
    ...(targetPosts.data ?? []).flatMap((row) => row.image_paths ?? []),
    ...(targetComments.data ?? []).flatMap((row) => row.image_paths ?? []),
  ]);

  const { data: recentMembers } = await supabase
    .from("profiles")
    .select("id, handle, display_name, community_role, status, created_at")
    .order("created_at", { ascending: false })
    .limit(8);

  const metrics = [
    { label: t.metrics.activeMembers, value: membersCount.count ?? 0, icon: Users },
    { label: t.metrics.postsThisWeek, value: postsWeek.count ?? 0, icon: MessageSquare },
    { label: t.metrics.replies, value: commentsCount.count ?? 0, icon: ShieldCheck },
    { label: t.metrics.openReports, value: openReports.count ?? 0, icon: FileWarning },
  ];

  return (
    <div className="space-y-5">
      <header>
        <p className="text-xs font-extrabold uppercase tracking-widest text-coral">
          {t.eyebrow}
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-ink">
          {t.title}
        </h1>
        <p className="mt-1 max-w-2xl text-ink-soft">{t.subtitle}</p>
      </header>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metrics.map(({ label, value, icon: Icon }) => (
          <div key={label} className="card p-4">
            <Icon className="h-5 w-5 text-teal" aria-hidden />
            <p className="mt-2 font-display text-3xl font-extrabold text-ink">
              {value}
            </p>
            <p className="text-xs font-bold uppercase tracking-wide text-ink-soft/80">
              {label}
            </p>
          </div>
        ))}
      </div>

      <section className="card p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-ink">
            {t.queueTitle}
          </h2>
          <span className="rounded-full bg-coral/10 px-2.5 py-1 text-xs font-extrabold text-coral">
            {fill(t.waiting, { count: reports.length })}
          </span>
        </div>

        {reports.length === 0 ? (
          <p className="mt-3 text-sm text-ink-soft">{t.queueEmpty}</p>
        ) : (
          <ul className="mt-4 space-y-4">
            {reports.map((report) => {
              const post =
                report.target_type === "post"
                  ? postsById.get(report.target_id)
                  : undefined;
              const comment =
                report.target_type === "comment"
                  ? commentsById.get(report.target_id)
                  : undefined;
              const member =
                report.target_type === "member"
                  ? membersById.get(report.target_id)
                  : undefined;

              return (
                <li key={report.id} className="rounded-2xl border border-line bg-cream/50 p-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-ink-soft">
                    <span className="rounded-full bg-coral/10 px-2 py-0.5 uppercase tracking-wide text-coral">
                      {t.types[report.target_type]}
                    </span>
                    <span className="rounded-full bg-ink/5 px-2 py-0.5 uppercase tracking-wide">
                      {t.reportStatuses[report.status]}
                    </span>
                    <span>{timeAgo(report.created_at, dict.time, locale)}</span>
                    <span className="ml-auto">
                      {fill(t.reportedBy, {
                        name: report.reporter?.display_name ?? t.memberFallback,
                      })}
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-bold text-ink">
                    {localizedReportReason(report.reason, dict)}
                  </p>
                  {report.details ? (
                    <p className="mt-1 text-sm text-ink-soft">{report.details}</p>
                  ) : null}

                  <div className="mt-2 rounded-xl bg-white/70 p-3 text-sm text-ink-soft ring-1 ring-line">
                    {post ? (
                      <>
                        {post.title ? (
                          <p className="font-bold text-ink">{post.title}</p>
                        ) : null}
                        <p className="line-clamp-3 whitespace-pre-wrap">{post.body}</p>
                        <PostImages
                          urls={resolveImageUrls(post.image_paths, imageUrlMap)}
                          compact
                        />
                        <Link
                          href={`/posts/${post.id}`}
                          className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-sky hover:underline"
                        >
                          {t.openPost} <ArrowUpRight className="h-3 w-3" aria-hidden />
                        </Link>
                      </>
                    ) : comment ? (
                      <>
                        <p className="line-clamp-3 whitespace-pre-wrap">{comment.body}</p>
                        <PostImages
                          urls={resolveImageUrls(comment.image_paths, imageUrlMap)}
                          compact
                        />
                        <Link
                          href={`/posts/${comment.post_id}`}
                          className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-sky hover:underline"
                        >
                          {t.openDiscussion} <ArrowUpRight className="h-3 w-3" aria-hidden />
                        </Link>
                      </>
                    ) : member ? (
                      <p>
                        <Link
                          href={`/members/${member.handle}`}
                          className="font-bold text-sky hover:underline"
                        >
                          {member.display_name}
                        </Link>{" "}
                        ·{" "}
                        {fill(t.statusLabel, {
                          status:
                            t.statuses[member.status as keyof typeof t.statuses] ??
                            member.status,
                        })}
                      </p>
                    ) : (
                      <p className="italic">{t.unavailable}</p>
                    )}
                  </div>

                  <form action={moderationAction} className="mt-3 space-y-2">
                    <input type="hidden" name="target_type" value={report.target_type} />
                    <input type="hidden" name="target_id" value={report.target_id} />
                    <input type="hidden" name="report_id" value={report.id} />
                    <input type="hidden" name="return_path" value="/admin" />
                    <input
                      name="reason"
                      required
                      maxLength={300}
                      placeholder={t.reasonPlaceholder}
                      className="field text-sm"
                    />
                    <div className="flex flex-wrap gap-2">
                      {report.target_type === "post" ||
                      report.target_type === "comment" ? (
                        <>
                          <button
                            type="submit"
                            name="action"
                            value="remove"
                            className="btn btn-primary btn-sm"
                          >
                            {t.remove}
                          </button>
                          <button
                            type="submit"
                            name="action"
                            value="restore"
                            className="btn btn-secondary btn-sm"
                          >
                            {t.restore}
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="submit"
                            name="action"
                            value="restrict"
                            className="btn btn-primary btn-sm"
                          >
                            {t.restrict}
                          </button>
                          <button
                            type="submit"
                            name="action"
                            value="reinstate"
                            className="btn btn-secondary btn-sm"
                          >
                            {t.reinstate}
                          </button>
                        </>
                      )}
                      <button
                        type="submit"
                        name="action"
                        value="warn"
                        className="btn btn-ghost btn-sm text-ink-soft"
                      >
                        {t.warn}
                      </button>
                    </div>
                  </form>

                  <form action={resolveReport} className="mt-2 flex gap-2">
                    <input type="hidden" name="report_id" value={report.id} />
                    <button
                      type="submit"
                      name="status"
                      value="resolved"
                      className="btn btn-ghost btn-sm text-teal"
                    >
                      {t.resolved}
                    </button>
                    <button
                      type="submit"
                      name="status"
                      value="dismissed"
                      className="btn btn-ghost btn-sm text-ink-soft"
                    >
                      {t.dismiss}
                    </button>
                  </form>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="card p-5">
        <h2 className="font-display text-xl font-bold text-ink">{t.newestMembers}</h2>
        <ul className="mt-3 divide-y divide-line">
          {(recentMembers ?? []).map((member) => (
            <li key={member.id} className="flex flex-wrap items-center gap-2 py-2 text-sm">
              <Link
                href={`/members/${member.handle}`}
                className="font-bold text-ink hover:text-coral"
              >
                {member.display_name}
              </Link>
              <span className="text-ink-soft">@{member.handle}</span>
              <span className="ml-auto flex items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-ink/5 px-2 py-0.5 uppercase tracking-wide text-ink-soft">
                  {t.roles[member.community_role as keyof typeof t.roles] ??
                    member.community_role}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 uppercase tracking-wide ${
                    member.status === "active"
                      ? "bg-teal/10 text-teal"
                      : "bg-coral/10 text-coral"
                  }`}
                >
                  {t.statuses[member.status as keyof typeof t.statuses] ??
                    member.status}
                </span>
                <span className="text-ink-soft/70">
                  {timeAgo(member.created_at, dict.time, locale)}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
