"use client";

import { useState } from "react";
import Link from "next/link";
import { notifyToast } from "@/lib/toast";
import { Disc, Music, CheckCircle2, Radio } from "lucide-react";
import Logo from "@/components/Logo";
import { usePlayer } from "@/context/PlayerContext";

export default function RequestSongPage() {
  const { currentTimeStr, listenersCount } = usePlayer();

  const [requestForm, setRequestForm] = useState({
    songName: "",
    artist: "",
    senderName: "",
  });
  const [requestStatus, setRequestStatus] = useState("idle"); // idle | sending | success

  const handleSongRequestSubmit = async (e) => {
    e.preventDefault();
    if (!requestForm.songName.trim()) return;

    setRequestStatus("sending");
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestForm),
      });
      const data = await res.json();
      if (data.success) {
        setTimeout(() => {
          setRequestStatus("success");
          notifyToast(
            "success",
            "Request sent",
            "Your song is on its way into the archive."
          );
        }, 1200);
      } else {
        notifyToast(
          "error",
          "Request failed",
          data.error || "Failed to send request"
        );
        setRequestStatus("idle");
      }
    } catch (err) {
      console.error(err);
      setTimeout(() => {
        setRequestStatus("success");
        notifyToast(
          "success",
          "Request sent",
          "Your song is on its way into the archive."
        );
      }, 1200);
    }
  };

  const handleReset = () => {
    setRequestStatus("idle");
    setRequestForm({ songName: "", artist: "", senderName: "" });
  };

  return (
    <div className="request-page relative w-full min-h-screen bg-[#f4ead5] text-black font-sans pb-32 sm:pb-36 select-none sm:select-auto">
      {/* Top Header Navigation */}
      <header className="relative z-20 w-full px-4 sm:px-8 md:px-10 pt-4 sm:pt-6 pb-3 text-black">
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
            SONGS
          </Link>

          <Link
            href="/request"
            className="text-black/70 hover:text-black transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer font-bold"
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
      <main className="relative px-4 sm:px-12 md:px-20 pt-4 sm:pt-8">
        {/* Sticky Top-Left Brand Logo (Hidden on mobile, visible on tablet/desktop) */}
        <div className="hidden sm:block absolute top-4 left-4 sm:top-8 sm:left-10 md:left-12 bottom-24 pointer-events-none">
          <div className="sticky top-6 sm:top-10 pointer-events-auto">
            <Link
              href="/"
              title="Return to Home"
              className="w-7 h-7 sm:w-8.5 sm:h-8.5 rounded-full overflow-hidden flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer block select-none"
            >
              <Logo className="w-full h-full" />
            </Link>
          </div>
        </div>

        {/* Centered Editorial Request Container */}
        <div className="max-w-[560px] sm:max-w-[590px] mx-auto text-left pt-2 sm:pt-4">
          {/* Header Title & Subtitle */}
          <div>
            <h1 className="text-xl sm:text-2xl md:text-[26px] font-black tracking-tight text-black">
              गाना भेजें
            </h1>
            <h2 className="text-xs sm:text-[13px] font-extrabold tracking-tight text-black mt-1">
              कोई ऐसा गाना जो यहाँ होना चाहिए?
            </h2>
            <div className="text-xs sm:text-[13px] leading-relaxed text-black/80 font-normal mt-2 space-y-0.5">
              <p>That one song you play when the room feels too quiet,</p>
              <p>या जिसे सुनते ही 2000s वाला पूरा दौर याद आ जाता है</p>
            </div>
          </div>

          {/* Divider Line */}
          <div className="border-t border-black/15 my-5 sm:my-6" />

          {/* Form Content */}
          {requestStatus === "success" ? (
            <div className="py-8 text-center space-y-4 bg-white/40 border border-black/10 rounded-2xl p-6 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-black">
                  Request Sent Into The Void! 💌
                </h3>
                <p className="text-xs sm:text-sm text-black/75 max-w-[320px] mx-auto mt-1">
                  तुम्हारा गाना अगली बार इस collection का हिस्सा हो सकता है!
                </p>
              </div>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleReset}
                  className="text-xs font-bold uppercase tracking-wider text-black underline underline-offset-4 cursor-pointer"
                >
                  Send Another Request
                </button>
                <span className="text-black/40">•</span>
                <Link
                  href="/songs"
                  className="text-xs font-bold uppercase tracking-wider text-black underline underline-offset-4"
                >
                  Explore Songs 🎵
                </Link>
              </div>
            </div>
          ) : requestStatus === "sending" ? (
            <div className="py-12 text-center space-y-4 bg-white/40 border border-black/10 rounded-2xl p-6 shadow-sm">
              <div className="relative w-12 h-12 mx-auto flex items-center justify-center">
                <Disc className="w-10 h-10 text-black animate-spin-slow" />
                <Radio className="w-5 h-5 text-black absolute animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-black animate-pulse">
                  Sending it out quietly... 📡
                </h3>
                <p className="text-xs text-black/65 mt-1">
                  Sending your song request to the LONELY archive
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSongRequestSubmit} className="space-y-5 sm:space-y-6">
              {/* Row 1: Song Name & Artist / Singer (2 Columns) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8">
                {/* Col 1: Song Name */}
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold text-black mb-1">
                    गाने का नाम | Song name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Desi Kalakaar"
                    value={requestForm.songName}
                    onChange={(e) =>
                      setRequestForm({ ...requestForm, songName: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-black/25 focus:border-black py-1 text-xs sm:text-sm text-black placeholder:text-black/35 focus:outline-none transition-colors"
                  />
                </div>

                {/* Col 2: Artist / Singer */}
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold text-black mb-1">
                    Artist / Singer
                  </label>
                  <input
                    type="text"
                    placeholder="जैसे - KK"
                    value={requestForm.artist}
                    onChange={(e) =>
                      setRequestForm({ ...requestForm, artist: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-black/25 focus:border-black py-1 text-xs sm:text-sm text-black placeholder:text-black/35 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Row 2: Your Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8">
                {/* Col 1: Your Name */}
                <div>
                  <label className="block text-[11px] sm:text-xs font-bold text-black mb-1">
                     तुम्हारा नाम | Your name
                  </label>
                  <input
                    type="text"
                    placeholder="Optional"
                    value={requestForm.senderName}
                    onChange={(e) =>
                      setRequestForm({ ...requestForm, senderName: e.target.value })
                    }
                    className="w-full bg-transparent border-b border-black/25 focus:border-black py-1 text-xs sm:text-sm text-black placeholder:text-black/35 focus:outline-none transition-colors"
                  />
                </div>
                <div className="hidden sm:block" />
              </div>

              {/* Footer Note */}
              <div className="pt-2">
                <p className="text-xs sm:text-[13px] text-black font-semibold">
                  तुम्हारा गाना अगली बार इस collection का हिस्सा हो सकता है
                </p>
              </div>

              {/* Submit Button (Right-aligned black pill) */}
              <div className="flex justify-end pt-2 sm:pt-3">
                <button
                  type="submit"
                  className="bg-black text-[#f4ead5] px-6 sm:px-7 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-black/85 active:scale-95 transition-all shadow-md cursor-pointer"
                >
                  SEND REQUEST
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
