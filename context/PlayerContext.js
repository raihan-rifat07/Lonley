"use client";

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import { SONGS_DATA } from "@/lib/songsData";

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [songs, setSongs] = useState(SONGS_DATA);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(2); // default Kolaveri Di (id 003)
  const currentSong = songs[currentTrackIndex] || songs[0] || SONGS_DATA[0];

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimeStr, setCurrentTimeStr] = useState("01:10 AM");
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(currentSong.duration || 248);
  const [listenersCount, setListenersCount] = useState(98);
  const [isPlayerReady, setIsPlayerReady] = useState(false);

  const playerRef = useRef(null);
  const songsRef = useRef(songs);
  const currentTrackIndexRef = useRef(currentTrackIndex);
  const isPlayingRef = useRef(isPlaying);
  const isPlayerReadyRef = useRef(isPlayerReady);

  // Keep refs in sync with state across renders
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

  // Fetch dynamic songs from API
  const refreshSongs = async () => {
    try {
      const res = await fetch("/api/songs");
      const data = await res.json();
      if (data.success && Array.isArray(data.songs) && data.songs.length > 0) {
        setSongs(data.songs);
        songsRef.current = data.songs;
      }
    } catch (e) {
      console.warn("Using fallback SONGS_DATA:", e);
    }
  };

  useEffect(() => {
    refreshSongs();
  }, []);

  // Play track by index (seamless track switching)
  const playTrackByIndex = useCallback((index) => {
    const list = songsRef.current;
    if (!list || index < 0 || index >= list.length) return;

    const nextSong = list[index];
    setCurrentTrackIndex(index);
    currentTrackIndexRef.current = index;
    setProgress(0);
    setDuration(nextSong.duration || 240);

    if (playerRef.current && isPlayerReadyRef.current) {
      try {
        if (typeof playerRef.current.loadVideoById === "function") {
          playerRef.current.loadVideoById(nextSong.videoId);
          setIsPlaying(true);
          isPlayingRef.current = true;
        }
      } catch (err) {
        console.error("Error loading video:", err);
      }
    }
  }, []);

  // Seamless Next Track Handler (Always plays the correct next song on queue end)
  const handleNextTrack = useCallback(() => {
    const list = songsRef.current;
    if (!list || list.length === 0) return;
    const nextIdx = (currentTrackIndexRef.current + 1) % list.length;
    playTrackByIndex(nextIdx);
  }, [playTrackByIndex]);

  // Previous Track Handler
  const handlePrevTrack = useCallback(() => {
    const list = songsRef.current;
    if (!list || list.length === 0) return;
    const prevIdx = (currentTrackIndexRef.current - 1 + list.length) % list.length;
    playTrackByIndex(prevIdx);
  }, [playTrackByIndex]);

  // Global YouTube IFrame API audio streaming integration
  useEffect(() => {
    const loadYTPlayer = () => {
      if (window.YT && window.YT.Player && !playerRef.current) {
        playerRef.current = new window.YT.Player("global-youtube-audio-player", {
          height: "1",
          width: "1",
          videoId: songsRef.current[currentTrackIndexRef.current]?.videoId || "YR12Z8f1Dh8",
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
              const dur = event.target.getDuration();
              if (dur) setDuration(Math.floor(dur));
            },
            onStateChange: (event) => {
              if (window.YT) {
                // PLAYING
                if (event.data === window.YT.PlayerState.PLAYING) {
                  setIsPlaying(true);
                  isPlayingRef.current = true;
                  const dur = event.target.getDuration();
                  if (dur && dur > 0) setDuration(Math.floor(dur));
                }
                // PAUSED
                else if (event.data === window.YT.PlayerState.PAUSED) {
                  setIsPlaying(false);
                  isPlayingRef.current = false;
                }
                // ENDED -> Autoplay next song automatically!
                else if (event.data === window.YT.PlayerState.ENDED) {
                  const list = songsRef.current;
                  if (list && list.length > 0) {
                    const nextIdx = (currentTrackIndexRef.current + 1) % list.length;
                    const nextSong = list[nextIdx];
                    setCurrentTrackIndex(nextIdx);
                    currentTrackIndexRef.current = nextIdx;
                    setProgress(0);
                    setDuration(nextSong.duration || 240);

                    // Load & Play next song smoothly
                    if (event.target && typeof event.target.loadVideoById === "function") {
                      event.target.loadVideoById(nextSong.videoId);
                      setIsPlaying(true);
                      isPlayingRef.current = true;
                    }
                  }
                }
              }
            },
            onError: (err) => {
              console.warn("YouTube player encountered error, skipping to next track:", err);
              // In case a video is restricted or unavailable, automatically skip to next song
              setTimeout(() => {
                const list = songsRef.current;
                if (list && list.length > 0) {
                  const nextIdx = (currentTrackIndexRef.current + 1) % list.length;
                  playTrackByIndex(nextIdx);
                }
              }, 1000);
            },
          },
        });
      }
    };

    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      if (firstScriptTag && firstScriptTag.parentNode) {
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      } else {
        document.head.appendChild(tag);
      }
      window.onYouTubeIframeAPIReady = loadYTPlayer;
    } else {
      loadYTPlayer();
    }
  }, [playTrackByIndex]);

  // Update progress in real time while song is playing
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        if (playerRef.current && typeof playerRef.current.getCurrentTime === "function") {
          try {
            const curr = playerRef.current.getCurrentTime();
            const dur = playerRef.current.getDuration();
            if (typeof curr === "number" && !isNaN(curr)) {
              setProgress(Math.floor(curr));
            }
            if (typeof dur === "number" && !isNaN(dur) && dur > 0) {
              setDuration(Math.floor(dur));
            }
          } catch (e) {}
        }
      }, 400);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const togglePlayPause = useCallback(() => {
    if (!playerRef.current || !isPlayerReadyRef.current) return;
    try {
      if (isPlayingRef.current) {
        playerRef.current.pauseVideo();
        setIsPlaying(false);
        isPlayingRef.current = false;
      } else {
        playerRef.current.playVideo();
        setIsPlaying(true);
        isPlayingRef.current = true;
      }
    } catch (err) {
      console.error("togglePlayPause error:", err);
    }
  }, []);

  const handleSeek = useCallback((newTime) => {
    const targetTime = Math.max(0, Math.min(newTime, duration));
    setProgress(targetTime);
    if (playerRef.current && typeof playerRef.current.seekTo === "function") {
      try {
        playerRef.current.seekTo(targetTime, true);
      } catch (e) {}
    }
  }, [duration]);

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, "0")}`;
  };

  // Broadcast channel for connected listeners count
  useEffect(() => {
    const randomOffset = Math.floor(Math.random() * 101);

    try {
      const channel = new BroadcastChannel("bluetoothera_listeners_channel");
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
          setListenersCount(knownTabs.size + randomOffset);
        } else if (event.data?.type === "pong") {
          knownTabs.add(event.data.tabId);
          setListenersCount(knownTabs.size + randomOffset);
        }
      };

      ping();
      const interval = setInterval(ping, 3000);
      setListenersCount(1 + randomOffset);

      return () => {
        clearInterval(interval);
        channel.close();
      };
    } catch {
      setListenersCount(1 + randomOffset);
    }
  }, []);

  // Organic listener fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      const delta = Math.floor(Math.random() * 5) - 2;
      setListenersCount((prev) => Math.max(1, prev + delta));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Live time clock formatting
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes();
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12;
      const hoursStr = hours < 10 ? `0${hours}` : `${hours}`;
      const minutesStr = minutes < 10 ? `0${minutes}` : `${minutes}`;
      setCurrentTimeStr(`${hoursStr}:${minutesStr} ${ampm}`);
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
    throw new Error("usePlayer must be used within a PlayerProvider");
  }
  return context;
}
