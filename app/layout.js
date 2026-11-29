import "./globals.css";
import { Toaster } from "sonner";
import { PlayerProvider } from "@/context/PlayerContext";
import FloatingPlayer from "@/components/FloatingPlayer";
import CustomCursor from "@/components/CustomCursor";
import { AnimateUIProvider } from "@animate-ui/react/provider";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "LONELY | Songs For The Quiet Hours",
  description: "A sad-song archive for the nights you play one track on repeat.",
  icons: {
    icon: "/images/logo.svg",
    apple: "/images/logo.svg",
  },
  openGraph: {
    title: "LONELY — Songs For The Quiet Hours",
    description: "A mixtape for empty rooms. Find the songs that stay after everyone leaves.",
    siteName: "LONELY",
    url: siteUrl,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "LONELY — Songs For The Quiet Hours" }],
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
        <AnimateUIProvider>
          <PlayerProvider>
            <CustomCursor />
            {children}
            <FloatingPlayer />
            <Toaster
              position="top-right"
              theme="dark"
              richColors
              toastOptions={{
                style: {
                  background: "#1e3b2f",
                  border: "1px solid rgba(244,234,213,0.18)",
                  color: "#f4ead5",
                },
                className: "font-sans",
              }}
            />
          </PlayerProvider>
        </AnimateUIProvider>
      </body>
    </html>
  );
}
