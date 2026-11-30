import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { getSettings } from "@/lib/store";
import "./globals.css";

export const viewport: Viewport = { themeColor: "#0a0a09", width: "device-width", initialScale: 1, viewportFit: "cover" };

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  // Use the host the visitor actually came in on, so the LINE preview image always resolves
  // (works on the free vercel.app address now and on a custom domain later).
  const h = await headers();
  const host = h.get("x-forwarded-host") || h.get("host") || "localhost:3000";
  const proto = h.get("x-forwarded-proto") || (host.startsWith("localhost") ? "http" : "https");
  const base = `${proto}://${host}`;
  return {
    metadataBase: new URL(base),
    title: s.og.title,
    description: s.og.description,
    icons: { icon: "/logo-icon.png" },
    openGraph: { title: s.og.title, description: s.og.description, type: "profile", locale: "zh_TW" },
    twitter: { card: "summary_large_image", title: s.og.title, description: s.og.description },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@300;400;500&family=Noto+Sans+TC:wght@300;400;500&family=IBM+Plex+Mono:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
