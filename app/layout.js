import "./globals.css";
import { Toaster } from "sonner";
import { PlayerProvider } from "@/context/PlayerContext";
import FloatingPlayer from "@/components/FloatingPlayer";
import CustomCursor from "@/components/CustomCursor";

export const metadata = {
  title: "LONELY | Songs For The Quiet Hours",
  description: "A sad-song archive for the nights you play one track on repeat",
  icons: {
    icon: "/images/logo.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full w-full antialiased scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full w-full bg-black text-white m-0 p-0">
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
      </body>
    </html>
  );
}
