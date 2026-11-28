"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, X, Play, Volume2, Disc, Music } from "lucide-react";
import Logo from "@/components/Logo";
import { usePlayer } from "@/context/PlayerContext";

export default function SongsPage() {
  const {
    songs,
    currentTrackIndex,
    playTrackByIndex,
    isPlaying,
    currentTimeStr,
    listenersCount,
  } = usePlayer();

  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredSongId, setHoveredSongId] = useState(null);

  // Filter songs by search query
  const filteredSongs = songs.filter((s) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      s.hindiTitle.toLowerCase().includes(q) ||
      s.englishTitle.toLowerCase().includes(q) ||
      s.artist.toLowerCase().includes(q) ||
      s.id.includes(q)
    );
  });

  return (
    <div className="relative w-full min-h-screen bg-[#faf8db] text-black font-sans pb-32 sm:pb-36">
      {/* Top Header Navigation (Mobile Responsive) */}
      <header className="relative z-20 w-full px-4 sm:px-8 md:px-10 pt-4 sm:pt-6 pb-3 text-black ">
        {/* Top Row: Clock + Listeners badge */}
        <div className="flex items-center justify-between w-full">
          {/* Clock */}
          <div className="text-xs sm:text-sm font-semibold tracking-wider text-black/90 font-mono">
            {currentTimeStr}
          </div>

          {/* Listeners Badge */}
          <div className="sm:absolute sm:left-1/2 sm:-translate-x-1/2 flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm font-extrabold text-black tracking-wider">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#34c759] shrink-0 shadow-[0_0_6px_#34c759]" />
            <span className="truncate">({listenersCount}) LISTENERS TUNED IN</span>
          </div>

          <div className="hidden sm:block w-12" />
        </div>

        {/* Navigation Links Bar */}
        <nav className="flex items-center justify-center sm:justify-end gap-5 sm:gap-8 text-[11px] sm:text-xs font-bold tracking-widest uppercase mt-3 sm:mt-0 sm:absolute sm:top-6 sm:right-8 md:right-10">
          <Link
            href="/songs"
            className="text-black/70 hover:text-black transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            SPOTIFY
          </Link>

          <Link
            href="/songs"
            className="text-black/70 hover:text-black transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer font-bold"
          >
            SONGS
          </Link>

          <Link
            href="/request"
            className="text-black/70 hover:text-black transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            REQUEST A SONG
          </Link>

          <Link
            href="/#about-section"
            className="text-black/70 hover:text-black transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            ABOUT
          </Link>
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="relative px-4 sm:px-12 md:px-20 pt-6 sm:pt-12">
        {/* Sticky Top-Left Brand Logo (Hidden on mobile, visible on tablet/desktop) */}
        <div className="hidden sm:block absolute top-6 left-4 sm:top-12 sm:left-10 md:left-12 bottom-24 pointer-events-none">
          <div className="sticky top-6 sm:top-12 pointer-events-auto">
            <Link
              href="/"
              title="Return to Home"
              className="w-7 h-7 sm:w-8.5 sm:h-8.5 rounded-full overflow-hidden flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer block select-none"
            >
              <Logo className="w-full h-full" />
            </Link>
          </div>
        </div>

        {/* Centered Editorial Tracklist Container */}
        <div className="max-w-[620px] sm:max-w-[660px] mx-auto text-left space-y-3.5 sm:space-y-4 pt-1">
          {/* Header Title & Subtitle */}
          <div>
            <h1 className="text-sm sm:text-base font-black tracking-tight text-black uppercase">
              सारे गाने
            </h1>
            <h2 className="text-xs sm:text-[13px] font-extrabold tracking-wider text-black uppercase mt-0.5">
              THE SONGS WE USED TO SHARE
            </h2>
          </div>

          {/* Nostalgic Intro Paragraphs */}
          <div className="space-y-1 text-xs sm:text-[13px] leading-relaxed text-[#111111] font-normal">
            <p>
              ये वो गाने हैं जो कभी एक फ़ोन से दूसरे फ़ोन तक Bluetooth के रास्ते पहुँचे थे
            </p>
            <p>
              कुछ गाने यादों के लिए, कुछ late-night सुनने के लिए, और कुछ सिर्फ इसलिए क्योंकि “भाई ये वाला भेज ना ”
            </p>
          </div>

          {/* Divider Line */}
          <div className="border-t border-black/15 pt-2" />

          {/* Search Bar */}
          <div className="relative w-full">
            <div className="relative flex items-center w-full">
              <Search className="absolute left-3.5 w-3.5 h-3.5 sm:w-4 sm:h-4 text-black/45 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search songs"
                className="w-full bg-white/70 hover:bg-white focus:bg-white text-xs sm:text-sm text-black placeholder:text-black/40 pl-9 sm:pl-10 pr-4 py-2 sm:py-2.5 rounded-full border border-black/15 focus:outline-none focus:ring-1 focus:ring-black/30 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 p-1 text-black/40 hover:text-black cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Songs List */}
          <div className="pt-1 space-y-0.5">
            {filteredSongs.length > 0 ? (
              filteredSongs.map((song) => {
                const originalIndex = songs.findIndex((s) => s.id === song.id);
                const isCurrentActive = originalIndex === currentTrackIndex;
                const isHovered = hoveredSongId === song.id;

                return (
                  <div
                    key={song.id}
                    onClick={() => playTrackByIndex(originalIndex)}
                    onMouseEnter={() => setHoveredSongId(song.id)}
                    onMouseLeave={() => setHoveredSongId(null)}
                    className={`group relative flex items-center justify-between py-2 sm:py-2.5 px-2 sm:px-3 rounded-lg cursor-pointer transition-all duration-150 select-none ${
                      isCurrentActive
                        ? "bg-black/10 font-semibold"
                        : "hover:bg-black/5 active:bg-black/10"
                    }`}
                  >
                    {/* Left: Song Number / Play Status */}
                    <div className="w-7 sm:w-12 text-[11px] sm:text-[13px] font-mono text-black/75 shrink-0 flex items-center">
                      {isCurrentActive && isPlaying ? (
                        <div className="flex items-center gap-1 text-black">
                          <Volume2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 animate-pulse" />
                        </div>
                      ) : isHovered ? (
                        <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-black fill-black" />
                      ) : (
                        <span>{song.id}</span>
                      )}
                    </div>

                    {/* Middle: Titles & Hover Vinyl / Cursor indicator */}
                    <div className="flex-1 min-w-0 pr-2 sm:pr-3 relative">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span
                          className={`text-xs sm:text-sm tracking-tight truncate ${
                            isCurrentActive
                              ? "font-bold text-black"
                              : "font-semibold text-black/90 group-hover:text-black"
                          }`}
                        >
                          {song.hindiTitle}
                        </span>

                        {/* Floating Retro Disc Pointer on Hover */}
                        {isHovered && (
                          <div className="hidden sm:inline-flex items-center gap-1 animate-float pointer-events-none">
                            <Disc className="w-3.5 h-3.5 text-black animate-spin-slow" />
                            <Music className="w-2.5 h-2.5 text-black/80" />
                          </div>
                        )}
                      </div>

                      <p className="text-[9px] sm:text-[11px] text-black/60 truncate font-sans">
                        {song.englishTitle}
                      </p>
                    </div>

                    {/* Right: Artist Name */}
                    <div className="text-right text-[10px] sm:text-[13px] font-normal text-black/75 shrink-0 truncate max-w-[85px] xs:max-w-[110px] sm:max-w-[180px]">
                      {song.artist}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-8 text-xs sm:text-sm text-black/60">
                No songs found for &ldquo;{searchQuery}&rdquo;.
                <Link
                  href="/request"
                  className="block mx-auto mt-2 text-xs font-bold text-black underline underline-offset-4 cursor-pointer"
                >
                  Request this song 📡
                </Link>
              </div>
            )}
          </div>

          {/* Bottom Prompt to Request Song */}
          <div className="pt-4 sm:pt-6 text-center">
            <Link
              href="/request"
              className="text-[11px] sm:text-xs font-semibold text-black/80 hover:text-black underline underline-offset-4 tracking-wider uppercase inline-block"
            >
              + CANT FIND YOUR NOSTALGIC SONG? REQUEST IT HERE
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
