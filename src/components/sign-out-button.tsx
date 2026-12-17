"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";
import { createClient } from "@/lib/supabase/client";

export function SignOutButton() {
  const router = useRouter();
  const { dict } = useI18n();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={signOut}
      aria-label={dict.common.signOut}
      className="btn btn-ghost btn-sm text-ink-soft hover:text-coral"
    >
      <LogOut className="h-4 w-4" aria-hidden />
      <span className="hidden sm:inline">{dict.common.signOut}</span>
    </button>
  );
}
