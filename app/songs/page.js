"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import {
  ArrowUpRight,
  Disc3,
  Headphones,
  Music2,
  Play,
  Search,
  X,
} from "lucide-react";

import Logo from "@/components/Logo";
import ShaderReveal from "@/components/ShaderReveal";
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
  const [activeId, setActiveId] = useState(null);

  const filteredSongs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return songs;

    return songs.filter((song) =>
      [song.englishTitle, song.artist, song.id].some((value) =>
        String(value || "").toLowerCase().includes(query)
      )
    );
  }, [songs, searchQuery]);

  const activeSong = filteredSongs.find(
    (song) => song.id === activeId
  );

  const activeOriginalIndex = activeSong
    ? songs.findIndex((song) => song.id === activeSong.id)
    : -1;

  const playSong = (song) => {
    const index = songs.findIndex(
      (item) => item.id === song.id
    );

    if (index >= 0) {
      playTrackByIndex(index);
    }
  };

  return (
    <main className="songs-page min-h-screen w-full overflow-hidden pb-36">
      {/* HEADER */}
      <header className="site-header relative z-20 flex flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-9 sm:py-7">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            aria-label="LONELY home"
            className="brand-home"
          >
            <Logo className="h-9 w-9" />
          </Link>

          <div>
            <p className="text-[11px] font-bold tracking-[0.22em]">
              LONELY ARCHIVE
            </p>

            <p className="text-[10px] tracking-[0.12em] text-[var(--muted)]">
              SONGS FOR THE QUIET HOURS
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.13em] sm:text-xs">
          <span className="live-dot" />
          <span>{listenersCount} ALSO AWAKE</span>

          <span className="mx-2 text-[var(--muted)]">·</span>

          <span className="font-mono">{currentTimeStr}</span>
        </div>

        <nav className="flex w-full items-center justify-between gap-5 border-t border-[var(--line)] pt-4 text-[10px] font-bold tracking-[0.16em] sm:absolute sm:right-9 sm:top-7 sm:w-auto sm:border-0 sm:pt-0">
          <Link href="/" className="nav-link">
            HOME
          </Link>

          <Link
            href="/songs"
            className="nav-link nav-link-active"
          >
            SONGS
          </Link>

          <Link href="/request" className="nav-link">
            REQUEST A SONG
          </Link>

          <Link href="/#about-section" className="nav-link">
            ABOUT
          </Link>
        </nav>
      </header>

      {/* INTRO */}
      <section className="songs-intro px-5 pb-7 pt-7 sm:px-10 sm:pb-10 sm:pt-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="eyebrow mb-4"
              >
                THE AFTER HOURS COLLECTION / 001—
                {String(songs.length).padStart(2, "0")}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="archive-heading"
              >
                THE <span>SONG</span>
                <br className="hidden sm:block" />
                {" "}ARCHIVE.
              </motion.h1>

              <p className="mt-4 max-w-lg text-sm leading-6 text-[var(--muted)]">
                For the songs that stay after everyone leaves.
                Open a record, find your track, and let the night
                play on.
              </p>
            </div>

            {/* SEARCH */}
            <div className="w-full max-w-sm">
              <label className="search-field">
                <Search size={17} />

                <input
                  value={searchQuery}
                  onChange={(event) => {
                    setSearchQuery(event.target.value);
                    setActiveId(null);
                  }}
                  placeholder="Search title, artist or number"
                  aria-label="Search songs"
                />

                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}
              </label>

              <div className="mt-3 flex justify-between text-[10px] font-semibold tracking-[0.15em] text-[var(--muted)]">
                <span>{filteredSongs.length} RECORDS FOUND</span>
                <span>SCROLL TO EXPLORE ↓</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SONG ARCHIVE */}
      <section className="archive-section px-4 pb-12 sm:px-8">
        <div className="mx-auto max-w-[1600px]">
          {filteredSongs.length ? (
            <div
              className="archive-grid"
              data-active={activeId || "none"}
            >
              {filteredSongs.map((song, index) => {
                const originalIndex = songs.findIndex(
                  (item) => item.id === song.id
                );

                const isCurrent =
                  originalIndex === currentTrackIndex;

                const isActive = activeId === song.id;

                // Support common thumbnail field names.
                const fallbackImage = song.videoId
                  ? `https://i.ytimg.com/vi/${song.videoId}/hqdefault.jpg`
                  : "/images/logo.svg";

                const image =
                  song.thumbnail ||
                  song.thumbnailUrl ||
                  song.cover ||
                  song.coverImage ||
                  song.image ||
                  song.imageUrl ||
                  song.artwork ||
                  fallbackImage;

                const secondaryImage =
                  image !== fallbackImage ? fallbackImage : undefined;

                return (
                  <motion.article
                    key={song.id}
                    layout
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(index * 0.025, 0.3),
                    }}
                    className={`archive-card ${
                      isActive ? "archive-card-active" : ""
                    } ${
                      isCurrent ? "archive-card-playing" : ""
                    }`}
                    onClick={() =>
                      setActiveId(isActive ? null : song.id)
                    }
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" ||
                        event.key === " "
                      ) {
                        event.preventDefault();
                        setActiveId(isActive ? null : song.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isActive}
                    style={{ "--card-index": index }}
                  >
                    {/* LIQUID SHADER COVER */}
                    <div className="archive-card-image">
                      <ShaderReveal
                        key={`archive-${song.id}-${image}`}
                        src={image}
                        fallbackSrc={secondaryImage}
                        style={{
                          width: "100%",
                          height: "100%",
                          aspectRatio: "1 / 1",
                          borderRadius: "inherit",
                        }}
                      />

                      <div className="archive-image-shade" />
                    </div>

                    <div className="archive-card-vertical">
                      <span className="archive-number">
                        {song.id}
                      </span>

                      <span className="archive-vertical-title">
                        {song.englishTitle}
                      </span>

                      <span className="archive-vertical-year">
                        LONELY / RECORD
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          className="archive-card-detail"
                          initial={{ opacity: 0, x: 24 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 12 }}
                          transition={{ duration: 0.28 }}
                        >
                          <div className="archive-detail-top">
                            <span>RECORD NO. {song.id}</span>

                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation();
                                setActiveId(null);
                              }}
                              aria-label="Close record"
                            >
                              <X size={17} />
                            </button>
                          </div>

                          <div className="archive-detail-content">
                            {/* DETAIL COVER */}
                            <div className="archive-detail-cover">
                              <ShaderReveal
                                key={`detail-${song.id}-${image}`}
                                src={image}
                                fallbackSrc={secondaryImage}
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  aspectRatio: "1 / 1",
                                  borderRadius: "inherit",
                                }}
                              />
                            </div>

                            <div className="min-w-0">
                              <p className="eyebrow">
                                NOW IN THE ARCHIVE
                              </p>

                              <h2>{song.englishTitle}</h2>

                              <p className="archive-artist">
                                {song.artist}
                              </p>

                              <button
                                type="button"
                                className="archive-play-button"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  playSong(song);
                                }}
                              >
                                <Play
                                  size={14}
                                  fill="currentColor"
                                />

                                {isCurrent && isPlaying
                                  ? "PLAYING NOW"
                                  : "PLAY THIS SONG"}
                              </button>
                            </div>
                          </div>

                          <div className="archive-detail-bottom">
                            <span>
                              <Disc3 size={14} />

                              {isCurrent
                                ? "IN THE PLAYER"
                                : "A QUIET-HOUR FAVORITE"}
                            </span>

                            <span>
                              {song.duration
                                ? `${Math.floor(
                                    song.duration / 60
                                  )}:${String(
                                    song.duration % 60
                                  ).padStart(2, "0")}`
                                : "AUDIO"}
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {!isActive && (
                      <button
                        type="button"
                        className="archive-open"
                        aria-label={`Open ${song.englishTitle}`}
                        onClick={(event) => {
                          event.stopPropagation();
                          setActiveId(song.id);
                        }}
                      >
                        <ArrowUpRight size={17} />
                      </button>
                    )}
                  </motion.article>
                );
              })}
            </div>
          ) : (
            <div className="archive-empty">
              <Music2 size={28} />

              <p>
                Nothing found in this little archive.
              </p>

              <Link href="/request">
                REQUEST THIS SONG <ArrowUpRight size={14} />
              </Link>
            </div>
          )}

          <div className="archive-footer">
            <span>END OF THE CURRENT COLLECTION</span>

            <span>
              <Headphones size={14} />
              KEEP THE NIGHT CLOSE
            </span>
          </div>
        </div>
      </section>

      {/* REQUEST STRIP */}
      <section className="songs-request-strip mx-5 mb-10 sm:mx-10">
        <div>
          <p className="eyebrow">MISSING SOMETHING?</p>

          <h2>Some songs deserve a place here.</h2>
        </div>

        <Link href="/request">
          SEND A REQUEST <ArrowUpRight size={16} />
        </Link>
      </section>

      <div className="sr-only" aria-live="polite">
        {activeOriginalIndex >= 0
          ? `Selected ${activeSong.englishTitle}`
          : "No song selected"}
      </div>
    </main>
  );
}
