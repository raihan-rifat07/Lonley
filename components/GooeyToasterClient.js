"use client";

import { GooeyToaster } from "goey-toast";

export default function GooeyToasterClient() {
  return (
    <GooeyToaster
      position="top-right"
      theme="dark"
      preset="bouncy"
      bounce={0.6}
      closeButton="top-right"
      showTimestamp={false}
      showProgress
      sound
      soundVolume={0.25}
      maxQueue={4}
    />
  );
}
