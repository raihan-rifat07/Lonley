"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

import { SONGS_DATA } from "@/lib/songsData";
import { notifyToast } from "@/lib/toast";

const PlayerContext = createContext(null);

const EMPTY_SONG = {
  id: "empty",
  englishTitle: "No Songs Available",
  artist: "LONELY",
  videoId: "",
  duration: 248,
  thumbnail: "",
};

function normalizeSong(song, index) {
  if (!song) return null;

  const fallback = SONGS_DATA.find(
    (item) =>
      String(item.id) === String(song.id) ||
      (song.videoId && item.videoId === song.videoId)
  ) || SONGS_DATA[index];

  const videoId = song.videoId || fallback?.videoId || "";

  return {
    ...fallback,
    ...song,
    videoId,
    duration: Number(song.duration || fallback?.duration || 248),
    thumbnail:
      song.thumbnail ||
      song.thumbnailUrl ||
      song.cover ||
      song.coverImage ||
      song.image ||
      song.imageUrl ||
      song.artwork ||
      fallback?.thumbnail ||
      (videoId
        ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
        : ""),
  };
}

export function PlayerProvider({ children }) {
  const [songs, setSongs] = useState(() =>
    Array.isArray(SONGS_DATA) ? SONGS_DATA : []
  );

  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  const currentSong =
    songs[currentTrackIndex] ||
    songs[0] ||
    EMPTY_SONG;

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeStr, setCurrentTimeStr] = useState("01:10 AM");
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(248);
  const [listenersCount, setListenersCount] = useState(98);
  const [isPlayerReady, setIsPlayerReady] = useState(false);

  const playerRef = useRef(null);
  const songsRef = useRef(songs);
  const currentTrackIndexRef = useRef(0);
  const isPlayingRef = useRef(false);
  const isPlayerReadyRef = useRef(false);
  const playerInitializedRef = useRef(false);

  // Keep refs synchronized
  useEffect(() => {
    songsRef.current = songs;
  }, [songs]);

  useEffect(() => {
    currentTrackIndexRef.current = currentTrackIndex;
  }, [currentTrackIndex]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    isPlayerReadyRef.current = isPlayerReady;
  }, [isPlayerReady]);

  // Fetch songs from API
  const refreshSongs = useCallback(async () => {
    try {
      const res = await fetch("/api/songs", {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error(`Songs API error: ${res.status}`);
      }

      const data = await res.json();

      if (data.success && Array.isArray(data.songs)) {
        const normalizedSongs = data.songs
          .map((song, index) => normalizeSong(song, index))
          .filter(Boolean);

        setSongs(normalizedSongs);
        songsRef.current = normalizedSongs;

        if (normalizedSongs.length === 0) {
          setCurrentTrackIndex(0);
          currentTrackIndexRef.current = 0;
          setIsPlaying(false);
          isPlayingRef.current = false;
          setProgress(0);
          setDuration(248);

          if (playerRef.current && isPlayerReadyRef.current) {
            try {
              playerRef.current.stopVideo();
            } catch (error) {
              console.warn("Could not stop YouTube player:", error);
            }
          }
        } else {
          const currentId =
            songsRef.current[currentTrackIndexRef.current]?.id;

          const newIndex = normalizedSongs.findIndex(
            (song) => String(song.id) === String(currentId)
          );

          const safeIndex = newIndex >= 0 ? newIndex : 0;

          setCurrentTrackIndex(safeIndex);
          currentTrackIndexRef.current = safeIndex;
          setDuration(normalizedSongs[safeIndex]?.duration || 248);
        }
      }
    } catch (error) {
      console.warn("Using fallback SONGS_DATA:", error);
      notifyToast(
        "warning",
        "Live archive unreachable",
        "Showing the saved collection while the live archive is down."
      );
    }
  }, []);

  useEffect(() => {
    refreshSongs();
  }, [refreshSongs]);

  // Play selected song
  const playTrackByIndex = useCallback((index) => {
    const list = songsRef.current;

    if (!Array.isArray(list) || list.length === 0) return;
    if (index < 0 || index >= list.length) return;

    const nextSong = list[index];

    if (!nextSong?.videoId) {
      console.warn("Song has no YouTube video ID.");
      notifyToast(
        "warning",
        "No audio for this song",
        `"${nextSong?.englishTitle || "This track"}" has no YouTube video yet.`
      );
      return;
    }

    setCurrentTrackIndex(index);
    currentTrackIndexRef.current = index;

    setProgress(0);
    setDuration(nextSong.duration || 240);

    if (playerRef.current && isPlayerReadyRef.current) {
      try {
        playerRef.current.loadVideoById(nextSong.videoId);
        setIsPlaying(true);
        isPlayingRef.current = true;
      } catch (error) {
        console.error("Error loading video:", error);
        notifyToast(
          "error",
          "Couldn't start playback",
          "The player failed to load this track. Try another song."
        );
      }
    }
  }, []);

  // Next track
  const handleNextTrack = useCallback(() => {
    const list = songsRef.current;

    if (!list || list.length === 0) return;

    const nextIndex =
      (currentTrackIndexRef.current + 1) % list.length;

    playTrackByIndex(nextIndex);
  }, [playTrackByIndex]);

  // Previous track
  const handlePrevTrack = useCallback(() => {
    const list = songsRef.current;

    if (!list || list.length === 0) return;

    const previousIndex =
      (currentTrackIndexRef.current - 1 + list.length) % list.length;

    playTrackByIndex(previousIndex);
  }, [playTrackByIndex]);

  // Initialize YouTube player
  useEffect(() => {
    let cancelled = false;

    const loadYTPlayer = () => {
      if (cancelled) return;

      if (
        !window.YT ||
        !window.YT.Player ||
        playerInitializedRef.current
      ) {
        return;
      }

      playerInitializedRef.current = true;

      try {
        playerRef.current = new window.YT.Player(
          "global-youtube-audio-player",
          {
            height: "1",
            width: "1",
            videoId: "",
            playerVars: {
              autoplay: 0,
              controls: 0,
              disablekb: 1,
              fs: 0,
              modestbranding: 1,
              playsinline: 1,
              enablejsapi: 1,
              origin: window.location.origin,
            },
            events: {
              onReady: (event) => {
                setIsPlayerReady(true);
                isPlayerReadyRef.current = true;

                const list = songsRef.current;

                if (list.length > 0) {
                  const song =
                    list[currentTrackIndexRef.current] || list[0];

                  if (song?.videoId) {
                    event.target.cueVideoById(song.videoId);
                  }
                }
              },

              onStateChange: (event) => {
                if (!window.YT) return;

                if (
                  event.data === window.YT.PlayerState.PLAYING
                ) {
                  setIsPlaying(true);
                  isPlayingRef.current = true;

                  const actualDuration =
                    event.target.getDuration();

                  if (actualDuration > 0) {
                    setDuration(Math.floor(actualDuration));
                  }
                } else if (
                  event.data === window.YT.PlayerState.PAUSED
                ) {
                  setIsPlaying(false);
                  isPlayingRef.current = false;
                } else if (
                  event.data === window.YT.PlayerState.ENDED
                ) {
                  const list = songsRef.current;

                  if (list.length > 0) {
                    const nextIndex =
                      (currentTrackIndexRef.current + 1) %
                      list.length;

                    const nextSong = list[nextIndex];

                    setCurrentTrackIndex(nextIndex);
                    currentTrackIndexRef.current = nextIndex;
                    setProgress(0);
                    setDuration(nextSong.duration || 240);

                    if (nextSong.videoId) {
                      event.target.loadVideoById(
                        nextSong.videoId
                      );

                      setIsPlaying(true);
                      isPlayingRef.current = true;
                    }
                  } else {
                    setIsPlaying(false);
                    isPlayingRef.current = false;
                  }
                }
              },

              onError: (error) => {
                console.warn(
                  "YouTube player error:",
                  error
                );

                setIsPlaying(false);
                isPlayingRef.current = false;

                notifyToast(
                  "error",
                  "Couldn't play this track",
                  "Skipping to the next song in the archive."
                );

                const list = songsRef.current;

                if (list.length > 1) {
                  setTimeout(() => {
                    const currentList = songsRef.current;

                    if (currentList.length > 1) {
                      handleNextTrack();
                    }
                  }, 1000);
                }
              },
            },
          }
        );
      } catch (error) {
        playerInitializedRef.current = false;
        console.error("YouTube initialization error:", error);
      }
    };

    if (window.YT?.Player) {
      loadYTPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );

      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        document.head.appendChild(tag);
      }

      const previousCallback =
        window.onYouTubeIframeAPIReady;

      window.onYouTubeIframeAPIReady = () => {
        if (typeof previousCallback === "function") {
          previousCallback();
        }

        loadYTPlayer();
      };
    }

    return () => {
      cancelled = true;
    };
  }, [handleNextTrack]);

  // Progress updates
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      if (
        playerRef.current &&
        typeof playerRef.current.getCurrentTime === "function"
      ) {
        try {
          const current = playerRef.current.getCurrentTime();
          const total = playerRef.current.getDuration();

          if (typeof current === "number" && !isNaN(current)) {
            setProgress(Math.floor(current));
          }

          if (
            typeof total === "number" &&
            !isNaN(total) &&
            total > 0
          ) {
            setDuration(Math.floor(total));
          }
        } catch (error) {
          // Ignore temporary player errors
        }
      }
    }, 400);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Play / Pause
  const togglePlayPause = useCallback(() => {
    const list = songsRef.current;

    if (!list.length) return;
    if (!playerRef.current || !isPlayerReadyRef.current) return;

    try {
      if (isPlayingRef.current) {
        playerRef.current.pauseVideo();
        setIsPlaying(false);
        isPlayingRef.current = false;
      } else {
        const song =
          list[currentTrackIndexRef.current] || list[0];

        if (!song?.videoId) return;

        playerRef.current.playVideo();
        setIsPlaying(true);
        isPlayingRef.current = true;
      }
    } catch (error) {
      console.error("togglePlayPause error:", error);
    }
  }, []);

  // Seek
  const handleSeek = useCallback(
    (newTime) => {
      const targetTime = Math.max(
        0,
        Math.min(Number(newTime) || 0, duration)
      );

      setProgress(targetTime);

      if (
        playerRef.current &&
        typeof playerRef.current.seekTo === "function"
      ) {
        try {
          playerRef.current.seekTo(targetTime, true);
        } catch (error) {
          // Ignore seek errors
        }
      }
    },
    [duration]
  );

  // Format time
  const formatTime = useCallback((seconds) => {
    if (!seconds || isNaN(seconds)) return "0:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins}:${String(secs).padStart(2, "0")}`;
  }, []);

  // Broadcast channel listeners
  useEffect(() => {
    const randomOffset = Math.floor(Math.random() * 101);

    if (typeof BroadcastChannel === "undefined") {
      setListenersCount(1 + randomOffset);
      return;
    }

    let channel;

    try {
      channel = new BroadcastChannel(
        "lonely_listeners_channel"
      );

      const tabId = Math.random().toString(36).substring(7);
      const knownTabs = new Set([tabId]);

      const ping = () => {
        channel.postMessage({ type: "ping", tabId });
      };

      channel.onmessage = (event) => {
        if (event.data?.type === "ping") {
          if (!knownTabs.has(event.data.tabId)) {
            knownTabs.add(event.data.tabId);
            channel.postMessage({ type: "pong", tabId });
          }

          setListenersCount(
            knownTabs.size + randomOffset
          );
        } else if (event.data?.type === "pong") {
          knownTabs.add(event.data.tabId);

          setListenersCount(
            knownTabs.size + randomOffset
          );
        }
      };

      ping();

      const interval = setInterval(ping, 3000);

      setListenersCount(1 + randomOffset);

      return () => {
        clearInterval(interval);
        channel.close();
      };
    } catch (error) {
      setListenersCount(1 + randomOffset);
    }
  }, []);

  // Organic listener fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      const delta = Math.floor(Math.random() * 5) - 2;

      setListenersCount((previous) =>
        Math.max(1, previous + delta)
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Live clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      let hours = now.getHours();
      const minutes = now.getMinutes();

      const ampm = hours >= 12 ? "PM" : "AM";

      hours = hours % 12;
      hours = hours || 12;

      const hoursStr =
        hours < 10 ? `0${hours}` : `${hours}`;

      const minutesStr =
        minutes < 10 ? `0${minutes}` : `${minutes}`;

      setCurrentTimeStr(
        `${hoursStr}:${minutesStr} ${ampm}`
      );
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <PlayerContext.Provider
      value={{
        songs,
        refreshSongs,
        currentTrackIndex,
        currentSong,
        isPlaying,
        currentTimeStr,
        progress,
        duration,
        listenersCount,
        isPlayerReady,
        playTrackByIndex,
        togglePlayPause,
        handleSeek,
        handlePrevTrack,
        handleNextTrack,
        formatTime,
      }}
    >
      {/* Hidden Global YouTube Audio Player */}
      <div className="absolute top-0 left-0 w-1 h-1 opacity-0 pointer-events-none overflow-hidden">
        <div id="global-youtube-audio-player" />
      </div>

      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error(
      "usePlayer must be used within a PlayerProvider"
    );
  }

  return context;
}
