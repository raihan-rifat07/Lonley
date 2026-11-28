"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Pause, SkipBack, SkipForward, Music } from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";

export default function FloatingPlayer() {
  const {
    currentSong,
    isPlaying,
    progress,
    duration,
    isPlayerReady,
    togglePlayPause,
    handleSeek,
    handlePrevTrack,
    handleNextTrack,
    formatTime,
  } = usePlayer();

  const [imgSrc, setImgSrc] = useState(null);
  const [imgError, setImgError] = useState(false);

  if (!currentSong) return null;

  const currentThumbnail =
    imgSrc || currentSong.thumbnail || `https://i.ytimg.com/vi/${currentSong.videoId}/hqdefault.jpg`;

  const totalDuration = duration || 240;
  const progressPercent = totalDuration > 0 ? (progress / totalDuration) * 100 : 0;

  return (
    <div className="fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 md:w-[32%] max-w-[500px] sm:max-w-[540px] md:max-w-[560px] select-none">
      <div className="bg-black/95 text-white rounded-full px-3 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between shadow-2xl border border-white/15 backdrop-blur-xl">
        {/* Left: Thumbnail + Titles + Inline Progress Row */}
        <div className="flex items-center min-w-0 flex-1 pr-2 sm:pr-3">
          {/* Song Thumbnail */}
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden flex-shrink-0 border border-white/20 shadow-md bg-black/60 flex items-center justify-center">
            {!imgError ? (
              <Image
                src={currentThumbnail}
                alt={currentSong.englishTitle}
                fill
                sizes="(max-width: 640px) 36px, 40px"
                unoptimized
                className="object-cover scale-110"
                onError={() => {
                  if (!imgSrc) {
                    setImgSrc(`https://i.ytimg.com/vi/${currentSong.videoId}/mqdefault.jpg`);
                  } else {
                    setImgError(true);
                  }
                }}
              />
            ) : (
              <Music className="w-4 h-4 text-white/70 animate-pulse" />
            )}
          </div>

          {/* Song Metadata & Inline Progress */}
          <div className="flex flex-col justify-center ml-2.5 sm:ml-3 min-w-0 flex-1">
            {/* Title */}
            <h3 className="text-[11px] sm:text-xs font-semibold text-white truncate max-w-[150px] xs:max-w-[190px] sm:max-w-[260px] leading-tight">
              {currentSong.englishTitle}
            </h3>

            {/* Artist */}
            <p className="text-[9px] sm:text-[10.5px] text-white/60 truncate max-w-[150px] xs:max-w-[190px] sm:max-w-[260px] font-sans leading-tight mt-0.5">
              {currentSong.artist}
            </p>

            {/* Inline Progress Bar + Timestamp Row */}
            <div className="flex items-center gap-2 mt-1 w-full">
              {/* Progress Line */}
              <div
                className="relative flex-1 h-3 flex items-center cursor-pointer"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const newTime = Math.round((clickX / rect.width) * totalDuration);
                  handleSeek(newTime);
                }}
              >
                {/* Background track line */}
                <div className="w-full h-[2px] bg-white/25 rounded-full relative">
                  {/* Active filled line */}
                  <div
                    className="h-full bg-white rounded-full relative"
                    style={{ width: `${progressPercent}%` }}
                  >
                    {/* Scrub Thumb Dot */}
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-white absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 shadow-[0_0_4px_rgba(255,255,255,0.9)]" />
                  </div>
                </div>
              </div>

              {/* Timestamp */}
              <span className="text-[8px] sm:text-[9.5px] text-white/70 font-mono shrink-0 whitespace-nowrap">
                {formatTime(progress)} / {formatTime(duration)}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Playback Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 pl-1 shrink-0">
          <button
            onClick={handlePrevTrack}
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer rounded-full flex items-center justify-center"
            title="Previous Track"
          >
            <SkipBack className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white shrink-0" strokeWidth={2} fill="none" />
          </button>

          <button
            onClick={togglePlayPause}
            disabled={!isPlayerReady}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-black flex items-center justify-center hover:opacity-90 active:scale-95 transition-opacity shadow-md cursor-pointer shrink-0 ${
              !isPlayerReady ? "opacity-60 cursor-not-allowed" : ""
            }`}
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black shrink-0" strokeWidth={2.4} fill="none" />
            ) : (
              <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black shrink-0 ml-0.5" strokeWidth={2.4} fill="none" />
            )}
          </button>

          <button
            onClick={handleNextTrack}
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer rounded-full flex items-center justify-center"
            title="Next Track"
          >
            <SkipForward className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white shrink-0" strokeWidth={2} fill="none" />
          </button>
        </div>
      </div>
    </div>
  );
}
