import { redirect } from "next/navigation";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/types";

type SupabaseServerClient = Awaited<ReturnType<typeof createClient>>;

async function createMissingProfile(
  supabase: SupabaseServerClient,
  user: { id: string; email?: string | null; user_metadata?: Record<string, unknown> },
) {
  const meta = user.user_metadata ?? {};
  const emailName = user.email?.split("@")[0] ?? "";

  const displayName =
    String(meta.display_name ?? emailName ?? "").trim().slice(0, 60) ||
    "EPIC member";

  const rawHandle = String(meta.handle ?? emailName ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "")
    .slice(0, 26);
  const baseHandle =
    rawHandle.length >= 3
      ? rawHandle
      : `member_${user.id.replace(/-/g, "").slice(0, 6)}`;

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const handle =
      attempt === 0
        ? baseHandle
        : `${baseHandle.slice(0, 26)}${Math.floor(1000 + Math.random() * 9000)}`;

    const { error } = await supabase.from("profiles").insert({
      id: user.id,
      handle,
      display_name: displayName,
      role_title: typeof meta.role_title === "string" ? meta.role_title : null,
      region: typeof meta.region === "string" ? meta.region : null,
    });

    if (!error) break;
    if (error.code !== "23505") return null;

    const { data: existing } = await supabase
      .from("my_profile")
      .select("*")
      .maybeSingle();
    if (existing) return existing as Profile;
  }

  const { data } = await supabase
    .from("my_profile")
    .select("*")
    .maybeSingle();

  return (data as Profile | null) ?? null;
}

export const getViewer = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { supabase, user: null, profile: null as Profile | null };
  }

  const { data: profile } = await supabase
    .from("my_profile")
    .select("*")
    .maybeSingle();

  const resolved =
    (profile as Profile | null) ?? (await createMissingProfile(supabase, user));

  return { supabase, user, profile: resolved };
});

export async function requireViewer() {
  const viewer = await getViewer();
  if (!viewer.user) redirect("/login");
  return viewer;
}

export async function requireStaff() {
  const viewer = await requireViewer();
  const isStaff =
    viewer.profile?.community_role === "moderator" ||
    viewer.profile?.community_role === "admin";
  if (!isStaff) redirect("/home");
  return viewer;
}

export async function requireAdmin() {
  const viewer = await requireViewer();
  if (viewer.profile?.community_role !== "admin") redirect("/home");
  return viewer;
}
