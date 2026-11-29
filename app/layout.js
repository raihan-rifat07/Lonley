import "./globals.css";

import { Toaster } from "sonner";
import { PlayerProvider } from "@/context/PlayerContext";
import FloatingPlayer from "@/components/FloatingPlayer";
import CustomCursor from "@/components/CustomCursor";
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
      </head>

      <body className="min-h-full w-full bg-black text-white m-0 p-0">

        {/* LONELY GOOEY SVG FILTER */}
        <svg
          className="gooey-filter-defs"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter
              id="lonely-gooey"
              x="-30%"
              y="-30%"
              width="160%"
              height="160%"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="7"
                result="blur"
              />

              <feColorMatrix
                in="blur"
                mode="matrix"
                values="
                  1 0 0 0 0
                  0 1 0 0 0
                  0 0 1 0 0
                  0 0 0 20 -9
                "
                result="goo"
              />

              <feBlend in="SourceGraphic" in2="goo" />
            </filter>
          </defs>
        </svg>

        <AnimateUIProvider>
          <PlayerProvider>

            <CustomCursor />

            {children}

            <FloatingPlayer />

            {/* GOOEY SONNER TOAST */}
            <Toaster
              position="top-right"
              theme="dark"
              richColors
              closeButton
              visibleToasts={4}
              expand={true}
              className="gooey-toaster"
              toastOptions={{
                className: "gooey-toast font-sans",
                duration: 3500,
                style: {
                  background: "rgba(20, 25, 22, 0.96)",
                  border: "1px solid rgba(244,234,213,0.18)",
                  color: "#f4ead5",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                },
              }}
            />

          </PlayerProvider>
        </AnimateUIProvider>

      </body>
    </html>
  );
}
