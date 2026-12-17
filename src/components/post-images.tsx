import Image from "next/image";
import { fill } from "@/lib/i18n/format";
import { getDictionary } from "@/lib/i18n/server";

export async function PostImages({
  urls,
  compact = false,
}: {
  urls: string[];
  compact?: boolean;
}) {
  if (urls.length === 0) return null;
  const dict = await getDictionary();

  return (
    <div
      className={`mt-3 grid gap-2 ${
        urls.length === 1 ? "grid-cols-1" : "grid-cols-2"
      } ${compact ? "max-w-md" : ""}`}
    >
      {urls.map((url, index) => (
        <a
          key={url}
          href={url}
          target="_blank"
          rel="noreferrer"
          className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-line bg-cream/50 transition hover:border-teal"
        >
          <Image
            src={url}
            alt={fill(dict.images.attachedAlt, { index: index + 1 })}
            width={1200}
            height={900}
            unoptimized
            className="h-full w-full object-contain"
          />
        </a>
      ))}
    </div>
  );
}
