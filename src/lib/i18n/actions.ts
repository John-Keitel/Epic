"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { localeCookieName, resolveLocaleTag } from "./config";

export async function setLocale(locale: string) {
  const resolved = resolveLocaleTag(locale);
  if (!resolved) return;

  const cookieStore = await cookies();
  cookieStore.set(localeCookieName, resolved, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  revalidatePath("/", "layout");
}
