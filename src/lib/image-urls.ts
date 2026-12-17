import type { SupabaseClient } from "@supabase/supabase-js";
import { IMAGE_BUCKET } from "@/lib/post-images";

const SIGNED_URL_TTL_SECONDS = 60 * 60;
const SIGN_BATCH_SIZE = 100;

export async function getImageUrlMap(
  supabase: SupabaseClient,
  paths: string[],
): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  const uniquePaths = [...new Set(paths.filter(Boolean))];

  for (let start = 0; start < uniquePaths.length; start += SIGN_BATCH_SIZE) {
    const batch = uniquePaths.slice(start, start + SIGN_BATCH_SIZE);
    const { data, error } = await supabase.storage
      .from(IMAGE_BUCKET)
      .createSignedUrls(batch, SIGNED_URL_TTL_SECONDS);

    if (error) {
      console.error("Failed to create signed image URLs", {
        message: error.message,
      });
      continue;
    }

    for (const item of data ?? []) {
      if (item.path && item.signedUrl) map.set(item.path, item.signedUrl);
    }
  }

  return map;
}

export function resolveImageUrls(
  paths: string[] | null | undefined,
  urlMap: Map<string, string>,
): string[] {
  if (!paths || paths.length === 0) return [];
  return paths
    .map((path) => urlMap.get(path))
    .filter((url): url is string => Boolean(url));
}
