import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Noto_Sans_JP, Shippori_Mincho } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { EVENT_INFO } from "@/data/event";
import { site } from "@/data/site";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/layout.css";
import "@/styles/sections.css";
import "@/styles/pages.css";

const display = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-display-family",
  preload: false,
});

const gothic = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-gothic-family",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: EVENT_INFO.title,
    template: `%s | ${EVENT_INFO.title}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#0f4f55",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ja" className={`${display.variable} ${gothic.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          本文へ
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
