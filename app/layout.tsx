import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { home } from "@/lib/content";
import "./globals.css";

// Noto Sans KR via next/font/google — reliable Hangul coverage without local downloads.
// (Pretendard was planned but requires downloading woff2 files; Noto Sans KR is a
// solid Korean-first default and ships via next/font optimization.)
const pretendard = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pretendard",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: home.site_title,
    template: `%s · ${home.site_title}`,
  },
  description: home.tagline,
  openGraph: {
    title: home.site_title,
    description: home.tagline,
    type: "website",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: home.site_title,
    description: home.tagline,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className="bg-background font-sans text-foreground antialiased">
        <a
          href="#featured"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
