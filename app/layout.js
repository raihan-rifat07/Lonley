import "./globals.css";
import { PlayerProvider } from "@/context/PlayerContext";
import FloatingPlayer from "@/components/FloatingPlayer";
import CustomCursor from "@/components/CustomCursor";

export const metadata = {
  title: "ब्लूटूथ ऐरा | Bluetooth Era",
  description: "When sharing a song meant Bluetooth",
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
          href="https://fonts.googleapis.com/css2?family=Gajraj+One&family=Hind:wght@700;800&family=Noto+Sans+Devanagari:wght@700;800;900&family=Rozha+One&family=Teko:wght@700&family=Yantra+Ratios:wght@800;900&family=Outfit:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full w-full bg-black text-white m-0 p-0">
        <PlayerProvider>
          <CustomCursor />
          {children}
          <FloatingPlayer />
        </PlayerProvider>
      </body>
    </html>
  );
}
