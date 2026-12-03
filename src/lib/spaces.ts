import type { SupabaseClient } from "@supabase/supabase-js";
import type { Space } from "@/lib/types";

export interface SpaceStyle {
  bg: string;
  text: string;
  ring: string;
  banner: string;
  solid: string;
}

const DEFAULT_STYLE: SpaceStyle = {
  bg: "bg-cream-deep",
  text: "text-ink",
  ring: "ring-line",
  banner: "from-cream-deep via-cream to-white",
  solid: "bg-ink",
};

export const SPACE_STYLES: Record<string, SpaceStyle> = {
  "front-porch": {
    bg: "bg-sky/10",
    text: "text-sky",
    ring: "ring-sky/20",
    banner: "from-sky/15 via-sky/5 to-white",
    solid: "bg-sky",
  },
  campfire: {
    bg: "bg-coral/10",
    text: "text-coral",
    ring: "ring-coral/20",
    banner: "from-coral/15 via-sun/10 to-white",
    solid: "bg-coral",
  },
  "break-room": {
    bg: "bg-sun/20",
    text: "text-ink",
    ring: "ring-sun/30",
    banner: "from-sun/25 via-cream to-white",
    solid: "bg-sun",
  },
  "ask-epic": {
    bg: "bg-teal/10",
    text: "text-teal",
    ring: "ring-teal/20",
    banner: "from-teal/15 via-teal/5 to-white",
    solid: "bg-teal",
  },
  "ive-been-there": {
    bg: "bg-coral/10",
    text: "text-coral",
    ring: "ring-coral/20",
    banner: "from-coral/15 via-cream to-white",
    solid: "bg-coral",
  },
};

export function spaceStyle(slug: string): SpaceStyle {
  return SPACE_STYLES[slug] ?? DEFAULT_STYLE;
}

export interface SpaceGuide {
  tagline: string;
  about: string;
  rules: string[];
}

const DEFAULT_GUIDE: SpaceGuide = {
  tagline: "A room for the conversation that fits the moment.",
  about:
    "Take your time, read the room, and add what would make someone else's day a little lighter.",
  rules: [
    "Lead with kindness. Assume good intent.",
    "Protect families and the people we serve — no names or identifying details.",
    "No sales pitches, recruiting, or self-promotion.",
    "Keep politics and partisan debates out of this room.",
  ],
};

export const SPACE_GUIDES: Record<string, SpaceGuide> = {
  "front-porch": {
    tagline: "Pull up a chair and say hello.",
    about:
      "This is where the community starts. Introduce yourself, share how your week is going, or post a small win. Every role in funeral service is welcome here — the front office, the embalming room, the crematory, and everywhere between.",
    rules: [
      "Introduce yourself and make the next new face feel at home.",
      "Share as much or as little as you're comfortable with.",
      "Photos are welcome when they don't identify a family or the deceased.",
      "No sales pitches, recruiting, or self-promotion.",
    ],
  },
  campfire: {
    tagline: "Stories worth passing on.",
    about:
      "Some moments in this work stay with us. This room is for the stories, memories, and hard-won lessons that shaped the way you practice — shared with care for the people involved.",
    rules: [
      "Tell the story without identifying details about families or the deceased.",
      "Honor the dead and the living in equal measure.",
      "Ask before sharing someone else's story.",
      "Sensitive content belongs behind a clear content note.",
    ],
  },
  "break-room": {
    tagline: "Life outside the service matters too.",
    about:
      "Pets, playlists, hobbies, bad puns, and the little things that help you reset after a long day. Not every conversation has to be about the work.",
    rules: [
      "Keep it light and welcoming.",
      "No politics or partisan debates.",
      "Memes and photos are welcome — keep them kind.",
      "No sales pitches or recruiting.",
    ],
  },
  "ask-epic": {
    tagline: "Real experience from people who get it.",
    about:
      "Practical questions, honest answers, and peer advice from professionals who have been there. No question is too small, and no one expects you to know everything on day one.",
    rules: [
      "Ask the question you're actually wrestling with.",
      "Share what worked — and what didn't.",
      "Don't give medical, legal, or financial advice as fact.",
      "Respect that every firm and region does things differently.",
    ],
  },
  "ive-been-there": {
    tagline: "You don't have to carry it alone.",
    about:
      "Difficult days, heavy moments, and the lessons that came after. This is a supportive room for asking for help from someone who truly understands — and for offering it back when you can.",
    rules: [
      "Respond with empathy before advice.",
      "Protect confidentiality — no names or identifying details.",
      "No judgment for how someone is coping.",
      "If someone is in crisis, encourage professional support and use the Help page.",
    ],
  },
};

export function spaceGuide(slug: string): SpaceGuide {
  return SPACE_GUIDES[slug] ?? DEFAULT_GUIDE;
}

const SPACE_COLUMNS =
  "id, slug, name, description, icon, sort_order, is_active" as const;

export async function getSpaceBySlug(supabase: SupabaseClient, slug: string) {
  const { data } = await supabase
    .from("spaces")
    .select(SPACE_COLUMNS)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  return (data as Space | null) ?? null;
}

export async function getSpaceMembership(
  supabase: SupabaseClient,
  spaceId: string,
  userId: string,
) {
  const { data, error } = await supabase
    .from("space_members")
    .select("space_id")
    .eq("space_id", spaceId)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) return { joined: false, available: false };
  return { joined: Boolean(data), available: true };
}

export async function getSpaceMemberCount(
  supabase: SupabaseClient,
  spaceId: string,
) {
  const { count, error } = await supabase
    .from("space_members")
    .select("user_id", { count: "exact", head: true })
    .eq("space_id", spaceId);

  if (error) return null;
  return count ?? 0;
}

export async function getSpaceMemberCounts(
  supabase: SupabaseClient,
  spaceIds: string[],
) {
  const counts = new Map<string, number>();
  if (spaceIds.length === 0) return counts;

  const { data, error } = await supabase
    .from("space_members")
    .select("space_id")
    .in("space_id", spaceIds);

  if (error) return counts;
  for (const row of data ?? []) {
    counts.set(row.space_id, (counts.get(row.space_id) ?? 0) + 1);
  }
  return counts;
}

export async function getJoinedSpaceIds(
  supabase: SupabaseClient,
  userId: string,
) {
  const ids = new Set<string>();
  const { data, error } = await supabase
    .from("space_members")
    .select("space_id")
    .eq("user_id", userId);

  if (error) return { ids, available: false };
  for (const row of data ?? []) ids.add(row.space_id);
  return { ids, available: true };
}

export async function getSpacePostCount(
  supabase: SupabaseClient,
  spaceId: string,
) {
  const { count } = await supabase
    .from("posts")
    .select("id", { count: "exact", head: true })
    .eq("space_id", spaceId)
    .eq("is_removed", false);

  return count ?? 0;
}

export async function getSpaceContributors(
  supabase: SupabaseClient,
  spaceId: string,
  limit = 24,
) {
  const { data } = await supabase
    .from("posts")
    .select("author_id")
    .eq("space_id", spaceId)
    .eq("is_removed", false);

  const counts = new Map<string, number>();
  for (const row of data ?? []) {
    counts.set(row.author_id, (counts.get(row.author_id) ?? 0) + 1);
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id, count]) => ({ id, count }));
}
