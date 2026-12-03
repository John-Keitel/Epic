"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SpaceTabs({ slug }: { slug: string }) {
  const pathname = usePathname();
  const base = `/spaces/${slug}`;
  const tabs = [
    { href: base, label: "Feed" },
    { href: `${base}/about`, label: "About" },
    { href: `${base}/members`, label: "Members" },
  ];

  return (
    <nav
      aria-label="Space sections"
      className="flex gap-1 overflow-x-auto rounded-xl border border-line bg-white/70 p-1"
    >
      {tabs.map((tab) => {
        const active =
          tab.href === base
            ? pathname === base
            : pathname.startsWith(tab.href);

        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? "page" : undefined}
            className={`shrink-0 rounded-lg px-3.5 py-2 text-sm font-bold transition ${
              active
                ? "bg-ink text-cream"
                : "text-ink-soft hover:bg-cream-deep hover:text-ink"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
