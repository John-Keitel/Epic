import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { AuthHashHandler } from "@/components/auth-hash-handler";
import { I18nProvider } from "@/components/i18n-provider";
import { getDictionary, getLocale } from "@/lib/i18n/server";
import "./globals.css";

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: {
      default: dict.meta.title,
      template: "%s · EPIC",
    },
    description: dict.meta.description,
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${baloo.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <I18nProvider locale={locale} dict={dict}>
          <AuthHashHandler />
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
