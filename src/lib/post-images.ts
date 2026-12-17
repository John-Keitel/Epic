import type { SupabaseClient } from "@supabase/supabase-js";

export const IMAGE_BUCKET = "post-images";
export const MAX_IMAGES = 4;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
] as const;

const IMAGE_TYPE_EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export function extensionForImageType(type: string): string | null {
  return IMAGE_TYPE_EXTENSIONS[type] ?? null;
}

export function isAcceptedImageType(type: string): boolean {
  return Boolean(extensionForImageType(type));
}

export function parseImagePaths(raw: unknown, userId: string): string[] | null {
  if (raw === null || raw === undefined || raw === "") return [];
  if (typeof raw !== "string") return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }

  if (!Array.isArray(parsed) || parsed.length > MAX_IMAGES) return null;

  const escapedUserId = userId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pathPattern = new RegExp(
    `^${escapedUserId}/[0-9a-f-]{36}\\.(?:jpg|png|webp|gif)$`,
    "i",
  );
  const paths: string[] = [];
  const seen = new Set<string>();

  for (const value of parsed) {
    if (typeof value !== "string" || !pathPattern.test(value) || seen.has(value)) {
      return null;
    }
    seen.add(value);
    paths.push(value);
  }

  return paths;
}

export async function removeStoredImages(
  supabase: SupabaseClient,
  paths: string[] | null | undefined,
) {
  if (!paths || paths.length === 0) return;

  const { error } = await supabase.storage.from(IMAGE_BUCKET).remove(paths);
  if (error) {
    console.error("Failed to remove stored images", { message: error.message });
  }
}
