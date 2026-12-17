import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n/server";

export async function Logo({
  href = "/",
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  const dict = await getDictionary();

  return (
    <Link
      href={href}
      className={`inline-flex shrink-0 items-center ${className}`}
      aria-label={dict.meta.title}
    >
      <Image
        src="/epic-logo.png"
        alt={dict.meta.title}
        width={1600}
        height={557}
        priority
        className="h-10 w-auto sm:h-12"
      />
    </Link>
  );
}
