"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TERMS_VERSION } from "@/lib/constants";
import { getDictionary } from "@/lib/i18n/server";
import {
  IMAGE_BUCKET,
  parseImagePaths,
  removeStoredImages,
} from "@/lib/post-images";
import type { Profile, ReactionKind } from "@/lib/types";

export type ActionResult = { error?: string; success?: string } | null;

const REACTION_KINDS: ReactionKind[] = ["heart", "torch", "clap"];

async function requireMember() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const dict = await getDictionary();

  if (!user) throw new Error(dict.actions.signInRequired);

  const { data: profile } = await supabase
    .from("my_profile")
    .select("*")
    .maybeSingle();

  if (!profile) throw new Error(dict.actions.profileNotReady);

  return { supabase, user, profile: profile as Profile };
}

async function requireActingMember() {
  const session = await requireMember();
  if (session.profile.status !== "active") {
    const dict = await getDictionary();
    throw new Error(dict.actions.membershipInactive);
  }
  return session;
}

function message(error: unknown, fallback: string) {
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}

async function removeUserImages(
  supabase: Awaited<ReturnType<typeof createClient>>,
  userId: string,
) {
  const { data, error } = await supabase.storage
    .from(IMAGE_BUCKET)
    .list(userId, { limit: 1000 });
  if (error) {
    console.error("Failed to list user images", { message: error.message });
    return;
  }

  const paths = (data ?? [])
    .filter((file) => Boolean(file.id && file.name))
    .map((file) => `${userId}/${file.name}`);
  await removeStoredImages(supabase, paths);
}

export async function createPost(
  _prev: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  let postId: string | null = null;
  let spaceSlug = "";
  const a = (await getDictionary()).actions;

  try {
    const { supabase, user } = await requireActingMember();
    const spaceId = String(formData.get("space_id") ?? "");
    spaceSlug = String(formData.get("space_slug") ?? "");
    const title = String(formData.get("title") ?? "").trim();
    const body = String(formData.get("body") ?? "").trim();
    const imagePaths = parseImagePaths(formData.get("image_paths"), user.id);

    if (!imagePaths) return { error: a.genericError };
    if (!spaceId) return { error: a.chooseSpace };
    if (body.length < 2) return { error: a.postTooShort };
    if (body.length > 5000) return { error: a.postTooLong };
    if (title.length > 120) return { error: a.titleTooLong };

    const { data, error } = await supabase
      .from("posts")
      .insert({
        space_id: spaceId,
        author_id: user.id,
        title: title || null,
        body,
        image_paths: imagePaths,
      })
      .select("id")
      .single();

    if (error) return { error: a.postSaveFailed };
    postId = data.id;
  } catch (error) {
    return { error: message(error, a.genericError) };
  }

  revalidatePath("/home");
  revalidatePath("/spaces");
  if (spaceSlug) revalidatePath(`/spaces/${spaceSlug}`);
  redirect(`/posts/${postId}`);
}

export async function createGathering(
  _prev: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const a = (await getDictionary()).actions;

  try {
    const { supabase, user } = await requireActingMember();
    const title = String(formData.get("title") ?? "").trim();
    const details = String(formData.get("details") ?? "").trim();
    const location = String(formData.get("location") ?? "").trim();
    const startsAtRaw = String(formData.get("starts_at") ?? "");
    const startsAt = startsAtRaw ? new Date(startsAtRaw) : null;

    if (!title) return { error: a.gatheringTitleRequired };
    if (title.length > 120) return { error: a.gatheringTitleTooLong };
    if (!startsAt || Number.isNaN(startsAt.getTime())) {
      return { error: a.gatheringDateRequired };
    }
    if (startsAt.getTime() <= Date.now()) {
      return { error: a.gatheringDatePast };
    }
    if (details.length > 2000) return { error: a.gatheringDetailsTooLong };
    if (location.length > 120) return { error: a.gatheringLocationTooLong };

    const { error } = await supabase.from("gatherings").insert({
      author_id: user.id,
      title,
      details: details || null,
      location: location || null,
      starts_at: startsAt.toISOString(),
    });

    if (error) return { error: a.gatheringSaveFailed };
  } catch (error) {
    return { error: message(error, a.genericError) };
  }

  revalidatePath("/gatherings");
  revalidatePath("/");
  redirect("/gatherings");
}

export async function deleteGathering(
  _prev: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const a = (await getDictionary()).actions;

  try {
    const { supabase, user, profile } = await requireMember();
    const gatheringId = String(formData.get("gathering_id") ?? "");
    if (!gatheringId) return { error: a.gatheringNotFound };

    const { data: gathering } = await supabase
      .from("gatherings")
      .select("id, author_id")
      .eq("id", gatheringId)
      .maybeSingle();

    if (!gathering) return { error: a.gatheringNotFound };

    const isStaff =
      profile.community_role === "moderator" ||
      profile.community_role === "admin";
    if (gathering.author_id !== user.id && !isStaff) {
      return { error: a.gatheringNotFound };
    }

    const { error } = await supabase
      .from("gatherings")
      .delete()
      .eq("id", gatheringId);

    if (error) return { error: a.gatheringDeleteFailed };
  } catch (error) {
    return { error: message(error, a.genericError) };
  }

  revalidatePath("/gatherings");
  revalidatePath("/");
  return null;
}

export async function deletePost(
  _prev: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  let redirectTo = "/home";
  const a = (await getDictionary()).actions;

  try {
    const { supabase, user } = await requireMember();
    const postId = String(formData.get("post_id") ?? "");
    const requestedRedirect = String(formData.get("redirect_to") ?? "/home");

    redirectTo =
      requestedRedirect.startsWith("/") && !requestedRedirect.startsWith("//")
        ? requestedRedirect
        : "/home";

    if (!postId) return { error: a.postNotFound };

    const { data: post } = await supabase
      .from("posts")
      .select("id, image_paths, space:spaces(slug)")
      .eq("id", postId)
      .eq("author_id", user.id)
      .maybeSingle();

    if (!post) return { error: a.postNotFound };

    const { error } = await supabase
      .from("posts")
      .delete()
      .eq("id", postId)
      .eq("author_id", user.id);

    if (error) {
      return { error: a.postDeleteFailed };
    }

    const postRow = post as unknown as {
      image_paths?: string[] | null;
      space?: { slug?: string } | null;
    };
    await removeStoredImages(supabase, postRow.image_paths);
    const space = postRow.space;
    if (redirectTo.startsWith("/posts/")) {
      redirectTo = space?.slug ? `/spaces/${space.slug}` : "/home";
    }

    revalidatePath("/home");
    revalidatePath("/spaces");
    revalidatePath("/members");
    revalidatePath("/notifications");
    if (space?.slug) revalidatePath(`/spaces/${space.slug}`, "layout");
    revalidatePath(redirectTo);
  } catch (error) {
    return { error: message(error, a.genericError) };
  }

  redirect(redirectTo);
}

export async function addComment(
  _prev: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const a = (await getDictionary()).actions;
  try {
    const { supabase, user } = await requireActingMember();
    const postId = String(formData.get("post_id") ?? "");
    const body = String(formData.get("body") ?? "").trim();
    const imagePaths = parseImagePaths(formData.get("image_paths"), user.id);

    if (!imagePaths) return { error: a.genericError };
    if (!postId) return { error: a.discussionNotFound };
    if (body.length < 1) return { error: a.replyEmpty };
    if (body.length > 2000) return { error: a.replyTooLong };

    const { error } = await supabase.from("comments").insert({
      post_id: postId,
      author_id: user.id,
      body,
      image_paths: imagePaths,
    });

    if (error) return { error: a.replySaveFailed };
  } catch (error) {
    return { error: message(error, a.genericError) };
  }

  revalidatePath(`/posts/${formData.get("post_id")}`);
  revalidatePath("/home");
  return { success: a.replyPosted };
}

export async function toggleReaction(formData: FormData) {
  const postId = String(formData.get("post_id") ?? "");
  const kind = String(formData.get("kind") ?? "") as ReactionKind;
  const path = String(formData.get("path") ?? "/home");

  if (!postId || !REACTION_KINDS.includes(kind)) return;

  const { supabase, user } = await requireActingMember();

  const { data: existing } = await supabase
    .from("reactions")
    .select("id")
    .eq("post_id", postId)
    .eq("user_id", user.id)
    .eq("kind", kind)
    .maybeSingle();

  if (existing) {
    await supabase.from("reactions").delete().eq("id", existing.id);
  } else {
    await supabase.from("reactions").insert({
      post_id: postId,
      user_id: user.id,
      kind,
    });
  }

  revalidatePath(path);
}

export async function toggleSpaceMembership(formData: FormData) {
  const { supabase, user } = await requireActingMember();
  const spaceId = String(formData.get("space_id") ?? "");
  const spaceSlug = String(formData.get("space_slug") ?? "");
  const joined = String(formData.get("joined") ?? "") === "true";

  if (!spaceId) return;

  if (joined) {
    await supabase
      .from("space_members")
      .delete()
      .eq("space_id", spaceId)
      .eq("user_id", user.id);
  } else {
    await supabase.from("space_members").upsert(
      { space_id: spaceId, user_id: user.id },
      { onConflict: "space_id,user_id", ignoreDuplicates: true },
    );
  }

  revalidatePath("/spaces");
  revalidatePath("/home");
  if (spaceSlug) {
    revalidatePath(`/spaces/${spaceSlug}`, "layout");
  }
}

export async function reportContent(
  _prev: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const a = (await getDictionary()).actions;
  try {
    const { supabase, user } = await requireActingMember();
    const targetType = String(formData.get("target_type") ?? "");
    const targetId = String(formData.get("target_id") ?? "");
    const reason = String(formData.get("reason") ?? "").trim();
    const details = String(formData.get("details") ?? "").trim();

    if (!["post", "comment", "member"].includes(targetType)) {
      return { error: a.reportTypeUnsupported };
    }
    if (!targetId || !reason) return { error: a.reportReasonRequired };
    if (details.length > 1000) return { error: a.reportDetailsTooLong };

    const { error } = await supabase.from("reports").insert({
      reporter_id: user.id,
      target_type: targetType,
      target_id: targetId,
      reason,
      details: details || null,
    });

    if (error) return { error: a.reportFailed };
  } catch (error) {
    return { error: message(error, a.genericError) };
  }

  revalidatePath("/admin");
  return { success: a.reportSuccess };
}

export async function completeOnboarding(
  _prev: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  let handle = "";
  const a = (await getDictionary()).actions;

  try {
    const { supabase, user, profile } = await requireActingMember();

    const displayName = String(formData.get("display_name") ?? "").trim();
    const roleTitle = String(formData.get("role_title") ?? "").trim();
    const region = String(formData.get("region") ?? "").trim();
    const bio = String(formData.get("bio") ?? "").trim();

    if (displayName.length < 1) return { error: a.displayNameRequired };
    if (displayName.length > 60) return { error: a.displayNameTooLong };
    if (bio.length > 500) return { error: a.bioTooLong };

    const { error } = await supabase
      .from("profiles")
      .update({
        display_name: displayName,
        role_title: roleTitle || null,
        region: region || null,
        bio: bio || null,
        show_role: formData.get("show_role") === "on",
        show_region: formData.get("show_region") === "on",
        show_bio: formData.get("show_bio") === "on",
      })
      .eq("id", user.id);

    if (error) return { error: a.profileSaveFailed };

    await supabase.from("terms_acceptance").upsert(
      { user_id: user.id, version: TERMS_VERSION },
      { onConflict: "user_id,version", ignoreDuplicates: true },
    );

    handle = profile.handle;
  } catch (error) {
    return { error: message(error, a.genericError) };
  }

  revalidatePath("/home");
  revalidatePath(`/members/${handle}`);
  redirect("/home");
}

export async function updateProfile(
  _prev: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const a = (await getDictionary()).actions;
  try {
    const { supabase, user, profile } = await requireActingMember();

    const displayName = String(formData.get("display_name") ?? "").trim();
    const roleTitle = String(formData.get("role_title") ?? "").trim();
    const region = String(formData.get("region") ?? "").trim();
    const bio = String(formData.get("bio") ?? "").trim();

    if (displayName.length < 1) return { error: a.displayNameRequired };
    if (displayName.length > 60) return { error: a.displayNameTooLong };
    if (bio.length > 500) return { error: a.bioTooLong };

    const { error } = await supabase
      .from("profiles")
      .update({
        display_name: displayName,
        role_title: roleTitle || null,
        region: region || null,
        bio: bio || null,
        show_role: formData.get("show_role") === "on",
        show_region: formData.get("show_region") === "on",
        show_bio: formData.get("show_bio") === "on",
      })
      .eq("id", user.id);

    if (error) return { error: a.profileSaveFailed };

    revalidatePath(`/members/${profile.handle}`);
    revalidatePath("/members");
    revalidatePath("/home");
    return { success: a.profileUpdated };
  } catch (error) {
    return { error: message(error, a.genericError) };
  }
}

export async function deleteAccount(): Promise<ActionResult> {
  const supabase = await createClient();
  const a = (await getDictionary()).actions;

  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return { error: a.signInRequired };

    try {
      await removeUserImages(supabase, user.id);
    } catch (cleanupError) {
      console.error("Failed to clean up account images", cleanupError);
    }

    const { error } = await supabase.rpc("delete_own_account");

    if (error) {
      console.error("delete_own_account RPC failed", {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint,
      });
      return { error: a.accountDeleteFailed };
    }
  } catch (error) {
    console.error("deleteAccount failed", error);
    return { error: a.genericError };
  }

  await supabase.auth.signOut({ scope: "local" });
  revalidatePath("/", "layout");
  redirect("/");
}

export async function markNotificationsRead() {
  const { supabase, user } = await requireActingMember();
  await supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("user_id", user.id)
    .eq("is_read", false);
  revalidatePath("/notifications");
}

export async function blockMember(formData: FormData) {
  const { supabase, user } = await requireActingMember();
  const blockedId = String(formData.get("blocked_id") ?? "");
  const path = String(formData.get("path") ?? "/home");

  if (!blockedId || blockedId === user.id) return;

  await supabase
    .from("blocked_members")
    .upsert(
      { blocker_id: user.id, blocked_id: blockedId },
      { onConflict: "blocker_id,blocked_id", ignoreDuplicates: true },
    );

  revalidatePath(path);
}

export async function unblockMember(formData: FormData) {
  const { supabase, user } = await requireActingMember();
  const blockedId = String(formData.get("blocked_id") ?? "");
  if (!blockedId) return;

  await supabase
    .from("blocked_members")
    .delete()
    .eq("blocker_id", user.id)
    .eq("blocked_id", blockedId);

  revalidatePath("/settings");
}

export async function moderationAction(formData: FormData) {
  const { supabase, user, profile } = await requireActingMember();
  if (profile.community_role !== "moderator" && profile.community_role !== "admin") {
    return;
  }

  const action = String(formData.get("action") ?? "");
  const targetType = String(formData.get("target_type") ?? "");
  const targetId = String(formData.get("target_id") ?? "");
  const reason = String(formData.get("reason") ?? "").trim();
  const reportId = String(formData.get("report_id") ?? "");
  const returnPath = String(formData.get("return_path") ?? "/admin");

  if (!targetId || !reason) return;

  if (action === "remove" || action === "hide" || action === "restore") {
    if (targetType === "post") {
      await supabase
        .from("posts")
        .update({
          is_removed: action !== "restore",
          removed_by: action === "restore" ? null : user.id,
        })
        .eq("id", targetId);
    } else if (targetType === "comment") {
      await supabase
        .from("comments")
        .update({
          is_removed: action !== "restore",
          removed_by: action === "restore" ? null : user.id,
        })
        .eq("id", targetId);
    }
  } else if (action === "restrict" || action === "reinstate") {
    if (targetType === "member") {
      await supabase
        .from("profiles")
        .update({ status: action === "restrict" ? "restricted" : "active" })
        .eq("id", targetId);
    }
  } else if (action === "warn") {
    const recipient =
      targetType === "member"
        ? targetId
        : targetType === "post"
          ? (
              await supabase
                .from("posts")
                .select("author_id")
                .eq("id", targetId)
                .maybeSingle()
            ).data?.author_id
          : (
              await supabase
                .from("comments")
                .select("author_id")
                .eq("id", targetId)
                .maybeSingle()
            ).data?.author_id;

    if (recipient) {
      await supabase.from("notifications").insert({
        user_id: recipient,
        actor_id: user.id,
        type: "moderation",
      });
    }
  } else {
    return;
  }

  await supabase.from("moderation_actions").insert({
    moderator_id: user.id,
    target_type: targetType,
    target_id: targetId,
    action,
    reason,
  });

  await supabase.from("audit_events").insert({
    actor_id: user.id,
    action,
    entity_type: targetType,
    entity_id: targetId,
    metadata: { reason },
  });

  if (reportId) {
    await supabase
      .from("reports")
      .update({
        status: action === "hide" || action === "remove" || action === "restrict" ? "resolved" : "reviewing",
        handled_by: user.id,
        handled_at: new Date().toISOString(),
      })
      .eq("id", reportId);
  }

  revalidatePath(returnPath);
  revalidatePath("/admin");
  revalidatePath("/home");
}

export async function resolveReport(formData: FormData) {
  const { supabase, user, profile } = await requireActingMember();
  if (profile.community_role !== "moderator" && profile.community_role !== "admin") {
    return;
  }

  const reportId = String(formData.get("report_id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!reportId || !["open", "reviewing", "resolved", "dismissed"].includes(status)) {
    return;
  }

  await supabase
    .from("reports")
    .update({
      status,
      handled_by: user.id,
      handled_at: new Date().toISOString(),
    })
    .eq("id", reportId);

  revalidatePath("/admin");
}
