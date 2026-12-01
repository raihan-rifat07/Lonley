"use client";

import { useEffect, useRef } from "react";

// Gooey search + tabs for the admin dashboard, backed by the vendored
// vanilla lib (public/vendor/gooey-search-tabs/, loaded in app/layout.js).
// Mounted UNCONTROLLED (defaultValue / defaultActiveTab): the widget owns
// its input + active tab, and React state syncs in via setValue /
// setActiveTab / setTabs only when it drifts (e.g. the stats card switches
// tabs, or a song count changes). Typing and tab clicks flow out through
// onChange / onTabChange into the page's real searchQuery / activeTab state,
// which is what filters the songs table.
export default function AdminSearchTabs({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  songsCount,
  requestsCount,
}) {
  const mountRef = useRef(null);
  const instanceRef = useRef(null);
  const callbacksRef = useRef({ onTabChange, onSearchChange });
  callbacksRef.current = { onTabChange, onSearchChange };

  const tabsFor = (songs, requests) => [
    { label: `Songs Archive (${songs})`, value: "songs" },
    { label: `Song Requests (${requests})`, value: "requests" },
  ];

  useEffect(() => {
    const lib =
      typeof window !== "undefined" ? window.GooeySearchTabs : null;
    if (!lib || !mountRef.current) return undefined;

    const instance = lib.mount(mountRef.current, {
      tabs: tabsFor(songsCount, requestsCount),
      placeholder:
        "Search songs by title, artist, ID, or YouTube ID...",
      preset: "smooth",
      gooey: true,
      gooeyIntensity: 0.5,
      theme: "light",
      defaultActiveTab: activeTab,
      defaultValue: searchQuery,
      onSearch: (value) => callbacksRef.current.onSearchChange(value),
      onTabChange: (value) => callbacksRef.current.onTabChange(value),
      onChange: (value) => callbacksRef.current.onSearchChange(value),
      // The lib clears its input silently on collapse (Escape / close
      // button) without firing onChange — mirror that into React state,
      // or the table would stay filtered on a query the box no longer shows.
      onExpandedChange: (expanded) => {
        if (!expanded) callbacksRef.current.onSearchChange("");
      },
    });
    instanceRef.current = instance;

    return () => {
      instance.destroy();
      instanceRef.current = null;
    };
    // Mount once; later state syncs through the effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the tab labels (with live counts) in sync.
  useEffect(() => {
    instanceRef.current?.setTabs(tabsFor(songsCount, requestsCount));
  }, [songsCount, requestsCount]);

  // Tab switched elsewhere (e.g. the Pending Requests stat card).
  useEffect(() => {
    const instance = instanceRef.current;
    if (instance && instance.getActiveTab() !== activeTab) {
      instance.setActiveTab(activeTab);
    }
  }, [activeTab]);

  // Search cleared/changed elsewhere.
  useEffect(() => {
    const instance = instanceRef.current;
    if (instance && instance.getValue() !== searchQuery) {
      instance.setValue(searchQuery);
    }
  }, [searchQuery]);

  return <div ref={mountRef} className="min-w-0 flex-1" />;
}
