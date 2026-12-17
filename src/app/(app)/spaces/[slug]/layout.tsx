import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SpaceHeader } from "@/components/space-header";
import { requireViewer } from "@/lib/auth";
import { getDictionary } from "@/lib/i18n/server";
import {
  getSpaceBySlug,
  getSpaceMemberCount,
  getSpaceMembership,
  getSpacePostCount,
} from "@/lib/spaces";

export default async function SpaceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { supabase, user, profile } = await requireViewer();
  if (!user || !profile) return null;

  const space = await getSpaceBySlug(supabase, slug);
  if (!space) notFound();
  const dict = await getDictionary();

  const [postCount, memberCount, membership] = await Promise.all([
    getSpacePostCount(supabase, space.id),
    getSpaceMemberCount(supabase, space.id),
    getSpaceMembership(supabase, space.id, user.id),
  ]);

  return (
    <div className="space-y-5">
      <Link
        href="/spaces"
        className="inline-flex items-center gap-1 text-sm font-bold text-ink-soft hover:text-coral"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {dict.space.allSpacesBack}
      </Link>

      <SpaceHeader
        space={space}
        joined={membership.joined}
        membershipAvailable={membership.available}
        memberCount={memberCount}
        postCount={postCount}
        canJoin={profile.status === "active"}
      />

      {children}
    </div>
  );
}
