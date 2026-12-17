import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Logo } from "@/components/logo";
import { SignOutButton } from "@/components/sign-out-button";
import { getDictionary } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";

export async function SiteHeader() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const dict = await getDictionary();

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo />

        <nav
          aria-label={dict.header.mainNav}
          className="hidden items-center gap-6 text-sm font-bold text-ink lg:flex"
        >
          <Link href="/#community" className="hover:text-coral">
            {dict.header.nav.community}
          </Link>
          <Link href="/#stories" className="hover:text-coral">
            {dict.header.nav.stories}
          </Link>
          <Link href="/#gatherings" className="hover:text-coral">
            {dict.header.nav.gatherings}
          </Link>
          <Link href="/guidelines" className="hover:text-coral">
            {dict.header.nav.about}
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          {user ? (
            <>
              <SignOutButton />
              <Link href="/home" className="btn btn-primary text-sm">
                {dict.header.explore}
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-bold text-ink hover:text-coral"
              >
                {dict.header.signIn}
              </Link>
              <Link href="/join" className="btn btn-primary text-sm">
                {dict.header.comeSitWithUs}
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
