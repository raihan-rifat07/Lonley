"use client";

import Image from "next/image";
import Link from "next/link";
import { Disc, Music } from "lucide-react";
import Logo from "@/components/Logo";
import { usePlayer } from "@/context/PlayerContext";

export default function Home() {
  const { currentTimeStr, listenersCount } = usePlayer();

  const handleScrollToAbout = () => {
    const aboutElem = document.getElementById("about-section");
    if (aboutElem) {
      aboutElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="relative w-full bg-black font-sans">
      {/* ========================================================================= */}
      {/* SECTION 1: HERO MUSIC PLAYER SCREEN */}
      {/* ========================================================================= */}
      <section
        id="hero-section"
        className="relative w-full h-[100dvh] min-h-[580px] overflow-hidden flex flex-col justify-between select-none"
      >
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/images/bg.png"
            alt="LONELY — scattered mixtapes and old records"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1e3b2f]/70 via-black/40 to-black/80 pointer-events-none" />
        </div>

        {/* Top Header Navigation (Mobile-Optimized Responsive Layout) */}
        <header className="relative z-20 w-full px-4 sm:px-8 md:px-10 pt-4 sm:pt-6 pb-2 text-white">
          {/* Top Row: Clock (Left) + Listeners Badge (Right on mobile, Center on desktop) */}
          <div className="flex items-center justify-between w-full">
            {/* Clock */}
            <div className="text-xs sm:text-sm font-semibold tracking-wider text-white/95 font-mono">
              {currentTimeStr}
            </div>

            {/* Listeners Badge */}
            <div className="sm:absolute sm:left-1/2 sm:-translate-x-1/2 flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-extrabold text-white tracking-wider">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#ff3ea5] shrink-0 shadow-[0_0_8px_#ff3ea5]" />
              <span className="truncate">({listenersCount}) ALSO AWAKE RIGHT NOW</span>
            </div>

            {/* Desktop-only spacer */}
            <div className="hidden sm:block w-12" />
          </div>

          {/* Navigation Links Bar (Cleanly centered & spaced on mobile & desktop) */}
          <nav className="flex items-center justify-center sm:justify-end gap-5 sm:gap-8 text-[11px] sm:text-xs font-bold tracking-widest uppercase mt-3 sm:mt-0 sm:absolute sm:top-6 sm:right-8 md:right-10">
            <Link
              href="/songs"
              className="text-white/80 hover:text-white transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              SPOTIFY
            </Link>

            <Link
              href="/songs"
              className="text-white/80 hover:text-white transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              SONGS
            </Link>

            <Link
              href="/request"
              className="text-white/80 hover:text-white transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              REQUEST A SONG
            </Link>

            <button
              onClick={handleScrollToAbout}
              className="text-white/80 hover:text-white transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              ABOUT
            </button>
          </nav>
        </header>

        {/* Main Center Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center -mt-6 sm:-mt-10 text-center px-4 pointer-events-none">
          <div className="flex flex-col items-center justify-center max-w-[280px] sm:max-w-[420px] md:max-w-[520px] w-full px-2">
            <h1
              className="w-full text-center font-black uppercase leading-none tracking-tight text-[#f4ead5] drop-shadow-md select-none"
              style={{ fontSize: "clamp(2.5rem, 12vw, 6.5rem)" }}
            >
              LONE<span className="text-[#ff3ea5]">LY</span>
            </h1>
          </div>

          <p className="text-[9px] xs:text-[10px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-[0.25em] text-white/95 uppercase mt-2 sm:mt-3 font-sans max-w-[280px] sm:max-w-none">
            SONGS FOR THE NIGHTS YOU PLAY ONE TRACK ON REPEAT
          </p>
        </div>

        {/* Hero Bottom Spacer for Mobile Player clearance */}
        <div className="h-20 sm:h-24 w-full pointer-events-none" />
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: ABOUT / CREDITS / RIGHTS PAGE */}
      {/* ========================================================================= */}
      <section
        id="about-section"
        className="relative w-full min-h-screen bg-[#f4ead5] text-black px-4 sm:px-12 md:px-20 pt-8 sm:pt-14 pb-32 sm:pb-36 font-sans border-t border-black/10"
      >
        {/* Sticky Top Left Brand Logo (Hidden on mobile, visible on tablet/desktop) */}
        <div className="hidden sm:block absolute top-6 left-4 sm:top-10 sm:left-10 md:left-12 bottom-24 pointer-events-none">
          <div className="sticky top-8 sm:top-10 pointer-events-auto">
            <button
              onClick={handleScrollToTop}
              title="Return to Top"
              className="w-7 h-7 sm:w-8.5 sm:h-8.5 rounded-full overflow-hidden flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer block select-none"
            >
              <Logo className="w-full h-full" />
            </button>
          </div>
        </div>

        {/* Centered Editorial Content Container */}
        <div className="max-w-[560px] sm:max-w-[590px] mx-auto text-left space-y-4 sm:space-y-6 pt-1 sm:pt-2">
          {/* Main Title & Subtitle */}
          <div>
            <h1 className="text-xs sm:text-[15px] font-black tracking-tight text-black uppercase">
              LONELY | SONGS FOR THE QUIET HOURS
            </h1>
            <h2 className="text-[11px] sm:text-[13px] font-extrabold tracking-wider text-black uppercase mt-0.5">
              A MIXTAPE FOR EMPTY ROOMS
            </h2>
          </div>

          {/* Intro Description */}
          <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-[13px] leading-[1.65] text-[#111111] font-normal">
            <p>
              A collection of sad songs, old mixtapes and late-night loops — for the moments when the room goes quiet and one song says it better than you can.
            </p>
            <p>
              This website is a fan-made nostalgia project celebrating melancholic, lonely-hearted music. We do not claim ownership of any music, artwork, photographs, artist names or other copyrighted material featured on the site.
            </p>
          </div>

          {/* Section: MUSIC & RIGHTS */}
          <div className="space-y-1.5 sm:space-y-2 pt-0.5">
            <h3 className="text-xs sm:text-[13px] font-extrabold tracking-wider uppercase text-black">
              MUSIC & RIGHTS
            </h3>
            <div className="space-y-2 text-xs sm:text-[13px] leading-[1.65] text-[#111111] font-normal">
              <p>
                All songs, recordings, lyrics and related rights belong to their respective artists, composers, labels, publishers and copyright holders.
              </p>
              <p>
                Music featured on this website is used for reference, archival and nostalgic purposes. No music is hosted or distributed directly by this website where possible; playback is provided through third-party platforms.
              </p>
            </div>
          </div>

          {/* Section: ARTISTS & CREDITS */}
          <div className="space-y-1.5 sm:space-y-2 pt-0.5">
            <h3 className="text-xs sm:text-[13px] font-extrabold tracking-wider uppercase text-black">
              ARTISTS & CREDITS
            </h3>
            <p className="text-xs sm:text-[13px] leading-[1.65] text-[#111111] font-normal">
              We try our best to credit the artists, composers, singers, labels and original sources behind the music featured here. If you notice a missing or incorrect credit, let us know and we&apos;ll be happy to correct it.
            </p>
          </div>

          {/* Section: SOMETHING BELONGS TO YOU? */}
          <div className="space-y-1.5 sm:space-y-2 pt-0.5">
            <h3 className="text-xs sm:text-[13px] font-extrabold tracking-wider uppercase text-black">
              SOMETHING BELONGS TO YOU?
            </h3>
            <div className="space-y-2 text-xs sm:text-[13px] leading-[1.65] text-[#111111] font-normal">
              <p>
                If you are a copyright owner or representative and believe that your work has been used here without appropriate credit or permission, please contact us.
              </p>
              <p>
                Send us the relevant details and the specific material you&apos;d like reviewed. We will look into the request and, where appropriate, remove or update the material.
              </p>
            </div>
            <div className="pt-1">
              <span className="block text-xs sm:text-[13px] font-extrabold tracking-wider uppercase text-black">
                CONTACT
              </span>
              <a
                href="mailto:vivekfr28@gmail.com"
                className="text-xs sm:text-[13px] text-[#111111] hover:text-black hover:underline inline-block mt-0.5"
              >
                vivekfr28@gmail.com
              </a>
            </div>
          </div>

          {/* Section: NOT A MUSIC SERVICE */}
          <div className="space-y-1.5 sm:space-y-2 pt-0.5">
            <h3 className="text-xs sm:text-[13px] font-extrabold tracking-wider uppercase text-black">
              NOT A MUSIC SERVICE
            </h3>
            <p className="text-xs sm:text-[13px] leading-[1.65] text-[#111111] font-normal">
              LONELY is a nostalgia project, not a music streaming or download service. We don&apos;t sell, distribute or claim ownership of the music featured on this website.
            </p>
          </div>

          {/* Copyright notice & Admin Studio Link */}
          <div className="pt-4 sm:pt-6 flex items-center justify-between text-xs sm:text-[13px] font-bold tracking-wider uppercase text-black">
            <span>© 2026 LONELY. ALL RIGHTS RESERVED.</span>
            <Link
              href="/admin"
              className="text-black/40 hover:text-black transition-colors lowercase tracking-normal font-medium text-xs"
            >
              admin cms ⚙
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
