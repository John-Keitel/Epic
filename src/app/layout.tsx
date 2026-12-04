import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { AuthHashHandler } from "@/components/auth-hash-handler";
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

export const metadata: Metadata = {
  title: {
    default: "EPIC — The Funeral Community Where Everyone Belongs",
    template: "%s · EPIC",
  },
  description:
    "A free, welcoming, independent online community for people who work in funeral service. No titles required. Come sit with us.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${baloo.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AuthHashHandler />
        {children}
      </body>
    </html>
  );
}
