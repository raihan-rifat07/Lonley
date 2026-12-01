import "./globals.css";
import "goey-toast/styles.css";

import Script from "next/script";
import { PlayerProvider } from "@/context/PlayerContext";
import FloatingPlayer from "@/components/FloatingPlayer";
import CustomCursor from "@/components/CustomCursor";
import GooeyToasterClient from "@/components/GooeyToasterClient";
import { AnimateUIProvider } from "@animate-ui/react/provider";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: "LONELY | Songs For The Quiet Hours",

  description:
    "A sad-song archive for the nights you play one track on repeat.",

  icons: {
    icon: "/images/logo.svg",
    apple: "/images/logo.svg",
  },

  openGraph: {
    title: "LONELY — Songs For The Quiet Hours",
    description:
      "A mixtape for empty rooms. Find the songs that stay after everyone leaves.",
    siteName: "LONELY",
    url: siteUrl,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "LONELY — Songs For The Quiet Hours",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "LONELY — Songs For The Quiet Hours",
    description: "A mixtape for empty rooms.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full w-full antialiased scroll-smooth">
      <head>
        <link rel="preconnect" href="https://i.ytimg.com" />
        <link rel="preconnect" href="https://www.youtube.com" />
        {/* Vendored vanilla libs (public/vendor/): sileo toasts + gooey search tabs */}
        <link rel="stylesheet" href="/vendor/sileo/sileo-toast.css" />
        <link
          rel="stylesheet"
          href="/vendor/gooey-search-tabs/gooey-search-tabs.css"
        />
        <Script
          src="/vendor/sileo/sileo-toast.js"
          strategy="beforeInteractive"
        />
        <Script
          src="/vendor/gooey-search-tabs/gooey-search-tabs.js"
          strategy="beforeInteractive"
        />
      </head>

      <body className="min-h-full w-full bg-black text-white m-0 p-0">
        <AnimateUIProvider>
          <PlayerProvider>
            <CustomCursor />

            {children}

            <FloatingPlayer />

            <GooeyToasterClient />
          </PlayerProvider>
        </AnimateUIProvider>
      </body>
    </html>
  );
}
