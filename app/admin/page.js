"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { gooeyToast } from "goey-toast";
import Logo from "@/components/Logo";
import {
  Music,
  Plus,
  Trash2,
  Edit2,
  ExternalLink,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  Sparkles,
  Play,
  Pause,
  RefreshCw,
  Radio,
  Lock,
  Unlock,
  Eye,
  Check,
  Disc,
} from "lucide-react";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [isSubmittingAuth, setIsSubmittingAuth] = useState(false);

  const [activeTab, setActiveTab] = useState("songs");
  const [songs, setSongs] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loadingSongs, setLoadingSongs] = useState(true);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [requestFilter, setRequestFilter] = useState("all");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [currentSongId, setCurrentSongId] = useState(null);

  const [songForm, setSongForm] = useState({
    englishTitle: "",
    artist: "",
    videoId: "",
    duration: 240,
    thumbnail: "",
  });

  const [youtubeInput, setYoutubeInput] = useState("");
  const [fetchingYt, setFetchingYt] = useState(false);
  const [savingSong, setSavingSong] = useState(false);
  const [previewVideoId, setPreviewVideoId] = useState(null);

  // ==========================================
  // GOOEY TOAST
  // ==========================================

  const showToast = (message, type = "success", description = "") => {
    const options = {
      description: description || undefined,
      duration: 3500,
      preset: "bouncy",
      bounce: 0.6,
      fillColor: "#171c19",
      borderColor: "rgba(244,234,213,0.25)",
      showTimestamp: false,
    };

    if (type === "error") {
      gooeyToast.error(message, options);
    } else {
      gooeyToast.success(message, options);
    }
  };

  // ==========================================
  // AUTHENTICATION
  // ==========================================

  useEffect(() => {
    const token = sessionStorage.getItem("bt_admin_token");

    if (token) {
      fetch(`/api/admin/auth?token=${encodeURIComponent(token)}`)
        .then((r) => r.json())
        .then((data) => {
          if (data.success && data.authenticated) {
            setIsAuthenticated(true);
          } else {
            sessionStorage.removeItem("bt_admin_token");
            setIsAuthenticated(false);
          }
        })
        .catch(() => {
          sessionStorage.removeItem("bt_admin_token");
        });
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!passwordInput.trim()) {
      setAuthError("Please enter your admin password.");
      showToast("Password required", "error");
      return;
    }

    setIsSubmittingAuth(true);
    setAuthError("");

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwordInput.trim() }),
      });

      const data = await res.json();

      if (res.ok && data.success && data.token) {
        sessionStorage.setItem("bt_admin_token", data.token);
        setIsAuthenticated(true);
        setPasswordInput("");
        setAuthError("");

        showToast(
          "Welcome back!",
          "success",
          "Admin studio unlocked successfully."
        );
      } else {
        const message = data.error || "Incorrect password. Access denied.";
        setAuthError(message);
        showToast("Access denied", "error", message);
      }
    } catch (err) {
      setAuthError("Failed to authenticate. Please check connection.");
      showToast("Login failed", "error", "Please check your connection.");
    } finally {
      setIsSubmittingAuth(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("bt_admin_token");

    showToast(
      "Studio locked",
      "success",
      "You have been logged out."
    );
  };

  // ==========================================
  // FETCH SONGS
  // ==========================================

  const fetchSongs = async () => {
    setLoadingSongs(true);

    try {
      const res = await fetch("/api/songs");
      const data = await res.json();

      if (res.ok && data.success) {
        setSongs(data.songs || []);
      } else {
        showToast(
          data.error || "Failed to load songs",
          "error"
        );
      }
    } catch (err) {
      console.error("Error fetching songs:", err);
      showToast("Failed to load songs", "error");
    } finally {
      setLoadingSongs(false);
    }
  };

  // ==========================================
  // FETCH REQUESTS
  // ==========================================

  const fetchRequests = async () => {
    setLoadingRequests(true);

    try {
      const res = await fetch("/api/requests");
      const data = await res.json();

      if (res.ok && data.success) {
        setRequests(data.requests || []);
      } else {
        showToast(
          data.error || "Failed to load requests",
          "error"
        );
      }
    } catch (err) {
      console.error("Error fetching requests:", err);
      showToast("Failed to load requests", "error");
    } finally {
      setLoadingRequests(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchSongs();
      fetchRequests();
    }
  }, [isAuthenticated]);

  // ==========================================
  // YOUTUBE AUTO FETCHER
  // ==========================================

  const handleFetchYoutubeMeta = async () => {
    if (!youtubeInput.trim()) {
      showToast(
        "YouTube URL required",
        "error",
        "Please enter a YouTube URL or Video ID."
      );
      return;
    }

    setFetchingYt(true);

    try {
      const res = await fetch(
        `/api/youtube-meta?url=${encodeURIComponent(
          youtubeInput.trim()
        )}`
      );

      const data = await res.json();

      if (res.ok && data.success && data.videoId) {
        setSongForm((prev) => ({
          ...prev,
          videoId: data.videoId,
          thumbnail: data.thumbnail,
          englishTitle: prev.englishTitle || data.title || "",
          artist: prev.artist || data.author || "",
        }));

        showToast(
          "YouTube details fetched!",
          "success",
          "Song title, artist and thumbnail are ready."
        );
      } else {
        showToast(
          data.error || "Could not fetch YouTube details",
          "error"
        );
      }
    } catch (err) {
      showToast(
        "YouTube fetch failed",
        "error",
        "Error connecting to YouTube metadata service."
      );
    } finally {
      setFetchingYt(false);
    }
  };

  // ==========================================
  // ADD SONG MODAL
  // ==========================================

  const handleOpenAddModal = (prefill = null) => {
    setModalMode("add");
    setCurrentSongId(null);
    setPreviewVideoId(null);
    setYoutubeInput(prefill?.videoId || "");

    const maxIdNum = songs.reduce((max, s) => {
      const num = parseInt(s.id, 10);
      return !isNaN(num) && num > max ? num : max;
    }, 0);

    const suggestedId = String(maxIdNum + 1).padStart(3, "0");

    setSongForm({
      id: prefill?.id || suggestedId,
      newId: prefill?.id || suggestedId,
      englishTitle:
        prefill?.englishTitle || prefill?.songName || "",
      artist: prefill?.artist || "",
      videoId: prefill?.videoId || "",
      duration: prefill?.duration || 240,
      thumbnail: prefill?.thumbnail || "",
    });

    setIsModalOpen(true);
  };

  // ==========================================
  // EDIT SONG MODAL
  // ==========================================

  const handleOpenEditModal = (song) => {
    setModalMode("edit");
    setCurrentSongId(song.id);
    setPreviewVideoId(song.videoId);
    setYoutubeInput(song.videoId);

    setSongForm({
      id: song.id,
      newId: song.id,
      englishTitle: song.englishTitle,
      artist: song.artist,
      videoId: song.videoId,
      duration: song.duration,
      thumbnail: song.thumbnail,
    });

    setIsModalOpen(true);
  };

  // ==========================================
  // SAVE SONG
  // ==========================================

  const handleSaveSong = async (e) => {
    e.preventDefault();

    if (!songForm.videoId || !songForm.englishTitle) {
      showToast(
        "Missing song information",
        "error",
        "Song title and YouTube video ID are required."
      );
      return;
    }

    if (savingSong) return;

    setSavingSong(true);

    try {
      const method = modalMode === "add" ? "POST" : "PUT";

      const payload =
        modalMode === "add"
          ? songForm
          : {
              ...songForm,
              id: currentSongId,
              newId: songForm.newId || currentSongId,
            };

      const res = await fetch("/api/songs", {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        showToast(
          modalMode === "add"
            ? "Song added successfully!"
            : "Song updated successfully!",
          "success",
          modalMode === "add"
            ? "Your new song is now in the collection."
            : "Your song changes have been saved."
        );

        setIsModalOpen(false);
        await fetchSongs();
      } else {
        showToast(
          data.error || "Failed to save song",
          "error"
        );
      }
    } catch (err) {
      showToast(
        "Unable to save song",
        "error",
        err.message || "Please try again."
      );
    } finally {
      setSavingSong(false);
    }
  };

  // ==========================================
  // DELETE SONG
  // ==========================================

  const handleDeleteSong = async (id, title) => {
    if (
      !window.confirm(
        `Are you sure you want to remove "${title}" from the collection?`
      )
    ) {
      return;
    }

    try {
      const res = await fetch(
        `/api/songs?id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );

      const data = await res.json();

      if (res.ok && data.success) {
        showToast(
          "Song deleted successfully!",
          "success",
          "Removed from the archive."
        );

        await fetchSongs();
      } else {
        showToast(
          data.error || "Failed to delete song",
          "error"
        );
      }
    } catch (err) {
      showToast(
        "Error deleting song",
        "error",
        err.message || "Please try again."
      );
    }
  };

  // ==========================================
  // UPDATE REQUEST STATUS
  // ==========================================

  const handleUpdateRequestStatus = async (id, status) => {
    try {
      const res = await fetch("/api/requests", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, status }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        showToast(
          `Request ${status}!`,
          "success",
          `Song request has been marked as ${status}.`
        );

        await fetchRequests();
      } else {
        showToast(
          data.error || "Failed to update request",
          "error"
        );
      }
    } catch (err) {
      showToast(
        "Error updating request",
        "error",
        err.message || "Please try again."
      );
    }
  };

  // ==========================================
  // DELETE REQUEST
  // ==========================================

  const handleDeleteRequest = async (id) => {
    if (!window.confirm("Delete this request from the queue?")) {
      return;
    }

    try {
      const res = await fetch(
        `/api/requests?id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );

      const data = await res.json();

      if (res.ok && data.success) {
        showToast(
          "Request deleted!",
          "success",
          "Removed from the request queue."
        );

        await fetchRequests();
      } else {
        showToast(
          data.error || "Failed to delete request",
          "error"
        );
      }
    } catch (err) {
      showToast(
        "Error deleting request",
        "error",
        err.message || "Please try again."
      );
    }
  };

  // ==========================================
  // FILTERS
  // ==========================================

  const filteredSongs = songs.filter((s) => {
    const q = searchQuery.toLowerCase();

    return (
      s.englishTitle?.toLowerCase().includes(q) ||
      s.artist?.toLowerCase().includes(q) ||
      String(s.id || "").includes(q) ||
      s.videoId?.toLowerCase().includes(q)
    );
  });

  const filteredRequests = requests.filter((r) => {
    if (requestFilter === "all") return true;
    return r.status === requestFilter;
  });

  const pendingRequestsCount = requests.filter(
    (r) => r.status === "pending"
  ).length;

  const formatDuration = (seconds) => {
    if (!seconds) return "0:00";

    const mins = Math.floor(Number(seconds) / 60);
    const secs = Math.floor(Number(seconds) % 60);

    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // ==========================================
  // LOGIN SCREEN
  // ==========================================

  if (!isAuthenticated) {
    return (
      <div className="admin-page min-h-screen bg-[#f4ead5] flex items-center justify-center p-4 font-sans text-black">
        <div className="w-full max-w-md bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-black/15 shadow-xl text-center">
          <div className="flex justify-center mb-5">
            <Logo size={56} />
          </div>

          <h1 className="text-xl sm:text-2xl font-black tracking-tight mb-1.5">
            LONELY · ADMIN CMS
          </h1>

          <p className="text-xs sm:text-sm text-black/60 mb-6">
            Enter the admin password to access the studio control room.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Admin Password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full text-center tracking-wider text-base font-bold py-3.5 pl-4 pr-11 bg-white border border-black/20 rounded-2xl focus:outline-none focus:border-black transition-all shadow-inner"
                autoFocus
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-black/40 hover:text-black transition-colors p-1"
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <Eye className="w-4 h-4 text-black" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
              </button>
            </div>

            {authError && (
              <p className="text-xs text-red-600 font-bold mt-1.5 animate-shake">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmittingAuth}
              className="w-full bg-black text-[#f4ead5] py-3.5 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-black/85 disabled:opacity-50 active:scale-95 transition-all shadow-md cursor-pointer mt-2"
            >
              {isSubmittingAuth
                ? "VERIFYING SECURITY..."
                : "UNLOCK STUDIO"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-black/10 flex justify-between items-center text-xs text-black/50">
            <Link
              href="/songs"
              className="hover:text-black transition-colors font-medium"
            >
              ← Return to Archive
            </Link>

            <span className="flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Env Secured
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // ADMIN DASHBOARD
  // ==========================================

  return (
    <div className="admin-page min-h-screen bg-[#f4ead5] text-black font-sans pb-24">
      <header className="sticky top-0 z-30 bg-[#f4ead5]/90 backdrop-blur-md border-b border-black/10 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo size={36} />

          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-sm sm:text-base tracking-tight leading-none">
                LONELY
              </h1>

              <span className="bg-black text-[#f4ead5] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                ADMIN CMS
              </span>
            </div>

            <p className="text-[10px] text-black/50 hidden sm:block mt-0.5">
              Archive & Song Requests Control Center
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/songs"
            className="text-xs font-semibold text-black/70 hover:text-black transition-colors px-3 py-1.5 rounded-full hover:bg-black/5 flex items-center gap-1.5"
            target="_blank"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">View Public Site</span>
          </Link>

          <button
            onClick={handleLogout}
            className="text-xs font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 px-3.5 py-1.5 rounded-full transition-all cursor-pointer"
          >
            Lock / Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 sm:pt-8">
        {/* QUICK STATS */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="bg-white/80 border border-black/10 p-4 rounded-2xl shadow-sm">
            <span className="text-[11px] font-bold text-black/50 uppercase tracking-wider block mb-1">
              Active Songs
            </span>

            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black">
                {songs.length}
              </span>

              <span className="text-xs text-black/60 font-medium">
                tracks
              </span>
            </div>
          </div>

          <div
            onClick={() => setActiveTab("requests")}
            className="bg-white/80 border border-black/10 p-4 rounded-2xl shadow-sm cursor-pointer hover:border-black/30 transition-all"
          >
            <span className="text-[11px] font-bold text-black/50 uppercase tracking-wider block mb-1">
              Pending Requests
            </span>

            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-amber-600">
                {pendingRequestsCount}
              </span>

              <span className="text-xs text-amber-600/80 font-medium">
                new
              </span>
            </div>
          </div>

          <div className="bg-white/80 border border-black/10 p-4 rounded-2xl shadow-sm">
            <span className="text-[11px] font-bold text-black/50 uppercase tracking-wider block mb-1">
              Total Requests
            </span>

            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black">
                {requests.length}
              </span>

              <span className="text-xs text-black/60 font-medium">
                received
              </span>
            </div>
          </div>

          <div className="bg-white/80 border border-black/10 p-4 rounded-2xl shadow-sm">
            <span className="text-[11px] font-bold text-black/50 uppercase tracking-wider block mb-1">
              Storage Engine
            </span>

            <div className="flex items-center gap-2 mt-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />

              <span className="text-xs sm:text-sm font-bold text-emerald-700">
                JSON DB Online
              </span>
            </div>
          </div>
        </div>

        {/* TABS */}

        <div className="flex items-center justify-between border-b border-black/15 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab("songs")}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === "songs"
                  ? "bg-black text-[#f4ead5] shadow-md"
                  : "bg-white/60 text-black/70 hover:bg-white hover:text-black border border-black/10"
              }`}
            >
              <Music className="w-3.5 h-3.5" />
              Songs Archive ({songs.length})
            </button>

            <button
              onClick={() => setActiveTab("requests")}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 relative ${
                activeTab === "requests"
                  ? "bg-black text-[#f4ead5] shadow-md"
                  : "bg-white/60 text-black/70 hover:bg-white hover:text-black border border-black/10"
              }`}
            >
              <Disc className="w-3.5 h-3.5" />
              Song Requests ({requests.length})

              {pendingRequestsCount > 0 && (
                <span className="bg-amber-500 text-black text-[10px] font-black px-1.5 py-0.2 rounded-full">
                  {pendingRequestsCount}
                </span>
              )}
            </button>
          </div>

          {activeTab === "songs" && (
            <button
              onClick={() => handleOpenAddModal()}
              className="bg-black text-[#f4ead5] hover:bg-black/85 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Song</span>
            </button>
          )}
        </div>

        {/* SONGS TAB */}

        {activeTab === "songs" && (
          <div>
            <div className="mb-4 relative">
              <Search className="w-4 h-4 text-black/40 absolute left-3.5 top-1/2 -translate-y-1/2" />

              <input
                type="text"
                placeholder="Search songs by title, artist, ID, or YouTube ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/80 border border-black/15 rounded-2xl text-xs sm:text-sm text-black placeholder:text-black/40 focus:outline-none focus:border-black transition-all shadow-sm"
              />
            </div>

            {loadingSongs ? (
              <div className="py-16 text-center text-black/50 font-medium">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-black/40" />
                Loading songs database...
              </div>
            ) : filteredSongs.length === 0 ? (
              <div className="py-16 text-center bg-white/50 rounded-3xl border border-black/10 p-8">
                <p className="text-sm font-semibold text-black/60">
                  No songs match your search query.
                </p>
              </div>
            ) : (
              <div className="bg-white/80 rounded-3xl border border-black/15 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-black/10 bg-black/[0.03] text-[11px] font-bold text-black/60 uppercase tracking-wider">
                        <th className="py-3 px-4"># ID</th>
                        <th className="py-3 px-3">Thumbnail</th>
                        <th className="py-3 px-4">Song Titles</th>
                        <th className="py-3 px-4">Artist / Singer</th>
                        <th className="py-3 px-4">Duration</th>
                        <th className="py-3 px-4">YouTube ID</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-black/10 text-xs sm:text-sm">
                      {filteredSongs.map((song) => (
                        <tr
                          key={song.id}
                          className="hover:bg-black/[0.02] transition-colors group"
                        >
                          <td className="py-3 px-4 font-mono font-bold text-black/50">
                            {song.id}
                          </td>

                          <td className="py-3 px-3">
                            <div className="relative w-12 h-9 rounded-lg overflow-hidden border border-black/15 bg-black">
                              <img
                                src={
                                  song.thumbnail ||
                                  `https://i.ytimg.com/vi/${song.videoId}/hqdefault.jpg`
                                }
                                alt={song.englishTitle}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.currentTarget.onerror = null;
                                  e.currentTarget.src = `https://i.ytimg.com/vi/${song.videoId}/mqdefault.jpg`;
                                }}
                              />
                            </div>
                          </td>

                          <td className="py-3 px-4">
                            <div className="font-bold text-black">
                              {song.englishTitle}
                            </div>
                          </td>

                          <td className="py-3 px-4 font-medium text-black/80">
                            {song.artist}
                          </td>

                          <td className="py-3 px-4 font-mono text-xs text-black/70">
                            {formatDuration(song.duration)}
                          </td>

                          <td className="py-3 px-4">
                            <a
                              href={`https://www.youtube.com/watch?v=${song.videoId}`}
                              target="_blank"
                              rel="noreferrer"
                              className="font-mono text-xs text-blue-600 hover:underline inline-flex items-center gap-1"
                            >
                              {song.videoId}
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </td>

                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleOpenEditModal(song)}
                                className="p-2 hover:bg-black/5 text-black/70 hover:text-black rounded-full transition-colors cursor-pointer"
                                title="Edit song"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() =>
                                  handleDeleteSong(
                                    song.id,
                                    song.englishTitle
                                  )
                                }
                                className="p-2 hover:bg-red-50 text-red-500 hover:text-red-700 rounded-full transition-colors cursor-pointer"
                                title="Delete song"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* REQUESTS TAB */}

        {activeTab === "requests" && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              {["all", "pending", "approved", "rejected"].map(
                (filter) => (
                  <button
                    key={filter}
                    onClick={() => setRequestFilter(filter)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                      requestFilter === filter
                        ? "bg-black text-[#f4ead5]"
                        : "bg-white/60 text-black/70 hover:bg-white border border-black/10"
                    }`}
                  >
                    {filter}
                  </button>
                )
              )}
            </div>

            {loadingRequests ? (
              <div className="py-16 text-center text-black/50 font-medium">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-black/40" />
                Loading song requests...
              </div>
            ) : filteredRequests.length === 0 ? (
              <div className="py-16 text-center bg-white/50 rounded-3xl border border-black/10 p-8">
                <p className="text-sm font-semibold text-black/60">
                  No requests found for this filter.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredRequests.map((req) => (
                  <div
                    key={req.id}
                    className="bg-white/80 p-4 sm:p-5 rounded-2xl border border-black/15 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-base text-black">
                          {req.songName}
                        </h3>

                        <span
                          className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${
                            req.status === "pending"
                              ? "bg-amber-100 text-amber-800 border border-amber-300"
                              : req.status === "approved"
                              ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                              : "bg-red-100 text-red-800 border border-red-300"
                          }`}
                        >
                          {req.status}
                        </span>
                      </div>

                      <p className="text-xs text-black/70">
                        <span className="font-semibold">Artist:</span>{" "}
                        {req.artist || "—"}
                      </p>

                      <p className="text-[11px] text-black/50">
                        Sent by:{" "}
                        <span className="font-medium text-black/80">
                          {req.senderName || "Anonymous"}
                        </span>{" "}
                        · {new Date(req.createdAt).toLocaleDateString()} at{" "}
                        {new Date(req.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() =>
                          handleOpenAddModal({
                            englishTitle: req.songName,
                            artist: req.artist,
                          })
                        }
                        className="bg-black text-[#f4ead5] hover:bg-black/85 px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                        title="Add this song to archive"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Collection</span>
                      </button>

                      {req.status === "pending" && (
                        <>
                          <button
                            onClick={() =>
                              handleUpdateRequestStatus(
                                req.id,
                                "approved"
                              )
                            }
                            className="bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 p-2 rounded-full transition-colors cursor-pointer"
                            title="Mark as Approved"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() =>
                              handleUpdateRequestStatus(
                                req.id,
                                "rejected"
                              )
                            }
                            className="bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 p-2 rounded-full transition-colors cursor-pointer"
                            title="Mark as Rejected"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}

                      <button
                        onClick={() => handleDeleteRequest(req.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-colors cursor-pointer"
                        title="Delete request"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* ADD / EDIT MODAL */}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#f4ead5] w-full max-w-xl rounded-3xl border border-black/20 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-black/15">
              <div>
                <h2 className="text-lg sm:text-xl font-bold">
                  {modalMode === "add"
                    ? "Add New Song"
                    : `Edit Song (#${currentSongId})`}
                </h2>

                <p className="text-xs text-black/60">
                  Fill in song details or paste a YouTube link to
                  auto-fill metadata.
                </p>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 hover:bg-black/10 rounded-full text-black transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* YOUTUBE FETCHER */}

            <div className="bg-white/70 p-4 rounded-2xl border border-black/15 mb-5">
              <label className="block text-[11px] font-bold text-black uppercase tracking-wider mb-1.5">
                ⚡ YouTube Auto-Fetcher (URL / Video ID)
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. https://www.youtube.com/watch?v=kffacxfA7G4"
                  value={youtubeInput}
                  onChange={(e) => setYoutubeInput(e.target.value)}
                  className="flex-1 px-3 py-2 bg-white border border-black/20 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-black"
                />

                <button
                  type="button"
                  onClick={handleFetchYoutubeMeta}
                  disabled={fetchingYt}
                  className="bg-black text-[#f4ead5] px-4 py-2 rounded-xl text-xs font-bold hover:bg-black/85 disabled:opacity-50 transition-all cursor-pointer shrink-0"
                >
                  {fetchingYt ? "Fetching..." : "Fetch Info"}
                </button>
              </div>
            </div>

            <form onSubmit={handleSaveSong} className="space-y-4">
              {/* SONG ID */}

              <div>
                <label className="block text-xs font-bold mb-1">
                  Song ID / Track Number (e.g. 001, 017) *
                </label>

                <input
                  type="text"
                  placeholder="e.g. 017"
                  value={
                    modalMode === "add"
                      ? songForm.id
                      : songForm.newId
                  }
                  onChange={(e) =>
                    setSongForm({
                      ...songForm,
                      id:
                        modalMode === "add"
                          ? e.target.value
                          : songForm.id,
                      newId: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-white border border-black/20 rounded-xl text-xs sm:text-sm font-mono focus:outline-none focus:border-black"
                  required
                />

                <span className="text-[10px] text-black/50 mt-0.5 block">
                  {modalMode === "add"
                    ? "Custom ID for this song (or keep the auto-suggested ID)."
                    : "You can rename or reorder the Song ID here."}
                </span>
              </div>

              {/* SONG TITLE */}

              <div>
                <label className="block text-xs font-bold mb-1">
                  Song Title *
                </label>

                <input
                  type="text"
                  placeholder="e.g. Kya Mujhe Pyaar Hai"
                  value={songForm.englishTitle}
                  onChange={(e) =>
                    setSongForm({
                      ...songForm,
                      englishTitle: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 bg-white border border-black/20 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-black"
                  required
                />
              </div>

              {/* ARTIST AND VIDEO ID */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    Artist / Singer *
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. KK / Yo Yo Honey Singh"
                    value={songForm.artist}
                    onChange={(e) =>
                      setSongForm({
                        ...songForm,
                        artist: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 bg-white border border-black/20 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-black"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    YouTube Video ID *
                  </label>

                  <input
                    type="text"
                    placeholder="11-character ID (e.g. 1fvy37l3xio)"
                    value={songForm.videoId}
                    onChange={(e) =>
                      setSongForm({
                        ...songForm,
                        videoId: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 bg-white border border-black/20 rounded-xl text-xs sm:text-sm font-mono focus:outline-none focus:border-black"
                    required
                  />
                </div>
              </div>

              {/* DURATION AND THUMBNAIL */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">
                    Duration (in Seconds)
                  </label>

                  <input
                    type="number"
                    placeholder="240"
                    value={songForm.duration}
                    onChange={(e) =>
                      setSongForm({
                        ...songForm,
                        duration: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 bg-white border border-black/20 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-black"
                  />

                  <span className="text-[10px] text-black/50 mt-0.5 block">
                    Formatted: {formatDuration(songForm.duration)}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    Thumbnail Image URL
                  </label>

                  <input
                    type="text"
                    placeholder="Auto-generated from YouTube"
                    value={songForm.thumbnail}
                    onChange={(e) =>
                      setSongForm({
                        ...songForm,
                        thumbnail: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 bg-white border border-black/20 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              {/* PREVIEW */}

              {songForm.videoId && (
                <div className="p-3 bg-white/60 rounded-xl border border-black/15 flex items-center gap-3">
                  <img
                    src={
                      songForm.thumbnail ||
                      `https://i.ytimg.com/vi/${songForm.videoId}/hqdefault.jpg`
                    }
                    alt="Preview"
                    className="w-16 h-12 object-cover rounded-lg border border-black/10 shrink-0"
                  />

                  <div className="text-xs">
                    <p className="font-bold text-black">
                      YouTube Stream Ready: {songForm.videoId}
                    </p>

                    <a
                      href={`https://www.youtube.com/watch?v=${songForm.videoId}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 hover:underline text-[11px] inline-flex items-center gap-1"
                    >
                      Open in YouTube to test audio{" "}
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>
              )}

              {/* SUBMIT */}

              <div className="flex justify-end gap-3 pt-4 border-t border-black/15">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-black/20 text-xs font-bold hover:bg-black/5 transition-colors cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={savingSong}
                  className="bg-black text-[#f4ead5] px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-black/85 disabled:opacity-50 shadow-md active:scale-95 transition-all cursor-pointer"
                >
                  {savingSong
                    ? "Saving..."
                    : modalMode === "add"
                    ? "Save to Archive"
                    : "Update Song"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
