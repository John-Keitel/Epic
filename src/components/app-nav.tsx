"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CalendarDays,
  Coffee,
  Home,
  Settings,
  Shield,
  Users,
  Compass,
} from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import type { Profile } from "@/lib/types";

const DESKTOP = [
  { href: "/home", labelKey: "home", icon: Home },
  { href: "/spaces", labelKey: "spaces", icon: Compass },
  { href: "/members", labelKey: "members", icon: Users },
  { href: "/gatherings", labelKey: "gatherings", icon: CalendarDays },
  { href: "/notifications", labelKey: "notifications", icon: Bell },
  { href: "/settings", labelKey: "settings", icon: Settings },
] as const;

const MOBILE = [
  { href: "/home", labelKey: "home", icon: Home },
  { href: "/spaces", labelKey: "spaces", icon: Compass },
  { href: "/members", labelKey: "members", icon: Users },
  { href: "/gatherings", labelKey: "gatherings", icon: CalendarDays },
  { href: "/notifications", labelKey: "alerts", icon: Bell },
  { href: "/settings", labelKey: "me", icon: Settings },
] as const;

export function AppNav({
  profile,
  unreadCount,
}: {
  profile: Profile;
  unreadCount: number;
}) {
  const pathname = usePathname();
  const { dict } = useI18n();
  const isStaff =
    profile.community_role === "moderator" || profile.community_role === "admin";

  const active = (href: string) =>
    href === "/home" ? pathname === "/home" : pathname.startsWith(href);

  return (
    <>
      <nav
        aria-label={dict.nav.mainLabel}
        className="hidden flex-col gap-1 md:flex"
      >
        {DESKTOP.map(({ href, labelKey, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
              active(href)
                ? "bg-ink text-cream"
                : "text-ink-soft hover:bg-cream-deep hover:text-ink"
            }`}
          >
            <span className="flex items-center gap-3">
              <Icon className="h-5 w-5" aria-hidden />
              {dict.nav[labelKey]}
            </span>
            {href === "/notifications" && unreadCount > 0 ? (
              <span className="rounded-full bg-coral px-2 py-0.5 text-xs font-extrabold text-white">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            ) : null}
          </Link>
        ))}

        {isStaff ? (
          <Link
            href="/admin"
            className={`mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
              active("/admin")
                ? "bg-coral text-white"
                : "text-coral hover:bg-coral/10"
            }`}
          >
            <Shield className="h-5 w-5" aria-hidden />
            {dict.nav.moderation}
          </Link>
        ) : null}
      </nav>

      <nav
        aria-label={dict.nav.mainLabel}
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t border-line bg-cream/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        {MOBILE.map(({ href, labelKey, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`relative flex flex-col items-center gap-1 py-2.5 text-[11px] font-bold ${
              active(href) ? "text-coral" : "text-ink-soft"
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden />
            {dict.nav[labelKey]}
            {href === "/notifications" && unreadCount > 0 ? (
              <span className="absolute right-1/4 top-1 h-2 w-2 rounded-full bg-coral" />
            ) : null}
          </Link>
        ))}
      </nav>

      <div className="hidden md:block">
        <Link
          href={`/members/${profile.handle}`}
          className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-ink-soft hover:bg-cream-deep"
        >
          <Coffee className="h-4 w-4" aria-hidden />
          @{profile.handle}
        </Link>
      </div>
    </>
  );
}
