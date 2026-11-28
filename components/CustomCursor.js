"use client";

import { useState, useEffect, useRef } from "react";

const BEATS_TRAIL = ["🎵", "🎶", "♩", "♪", "♫", "𝄞"];
const CLICK_NOTES = ["🎵", "🎶", "💿", "✨", "🎼", "♩", "♪", "♫", "🎧", "📻"];

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const mousePos = useRef({ x: -100, y: -100 });
  const lastTrailPos = useRef({ x: -100, y: -100 });
  const cursorRef = useRef(null);
  const lastTrailTime = useRef(0);
  const particlesRef = useRef([]);
  const canvasRef = useRef(null);
  const animFrameId = useRef(null);

  useEffect(() => {
    // Only enable custom cursor on devices with fine pointer (mouse/trackpad)
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    setEnabled(true);

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      // Check if hovering interactive element
      const target = e.target;
      if (
        target &&
        (target.tagName === "A" ||
          target.tagName === "BUTTON" ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.closest("button") ||
          target.closest("a") ||
          target.getAttribute("role") === "button" ||
          target.classList.contains("cursor-pointer"))
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }

      // Spawn soft, subtle music beats trail behind the CD
      const now = Date.now();
      const dx = e.clientX - lastTrailPos.current.x;
      const dy = e.clientY - lastTrailPos.current.y;
      const distSq = dx * dx + dy * dy;

      if (now - lastTrailTime.current > 150 && distSq > 300) {
        lastTrailTime.current = now;
        lastTrailPos.current = { x: e.clientX, y: e.clientY };
        spawnTrailParticle(e.clientX, e.clientY);
      }
    };

    const handleMouseDown = (e) => {
      setIsClicking(true);
      spawnClickBurst(e.clientX, e.clientY);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseEnter = () => {
      setVisible(true);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // Canvas resize setup
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    // Main animation loop for 60fps tracking & canvas particles
    const animate = () => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;
      }

      // Render canvas particles
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = particlesRef.current.length - 1; i >= 0; i--) {
          const p = particlesRef.current[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += p.gravity || 0;
          p.opacity -= p.fadeRate || 0.024;
          p.rotation += p.vRot || 0;
          p.scale = Math.max(0, p.scale + (p.vScale || 0));

          if (p.opacity <= 0 || p.scale <= 0) {
            particlesRef.current.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.scale(p.scale, p.scale);
          ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));

          if (p.type === "text") {
            ctx.font = `${p.size}px sans-serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(p.char, 0, 0);
          } else if (p.type === "ring") {
            ctx.beginPath();
            ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
            ctx.strokeStyle = p.color || "rgba(255,255,255,0.8)";
            ctx.lineWidth = p.lineWidth || 1.5;
            ctx.stroke();
            p.radius += p.vRadius || 3.5;
          }

          ctx.restore();
        }
      }

      animFrameId.current = requestAnimationFrame(animate);
    };

    animFrameId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("resize", handleResize);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [visible]);

  const spawnTrailParticle = (x, y) => {
    // Spawns a gentle, soft music beat note behind the CD
    const randomChar = BEATS_TRAIL[Math.floor(Math.random() * BEATS_TRAIL.length)];
    particlesRef.current.push({
      type: "text",
      char: randomChar,
      x: x + 24 + (Math.random() * 6 - 3),
      y: y + 26 + (Math.random() * 6 - 3),
      vx: (Math.random() - 0.5) * 0.4,
      vy: -0.7 - Math.random() * 0.7,
      opacity: 0.6,
      fadeRate: 0.026,
      size: 13 + Math.floor(Math.random() * 3),
      rotation: (Math.random() - 0.5) * 0.2,
      vRot: (Math.random() - 0.5) * 0.02,
      scale: 1,
      vScale: -0.012,
    });
  };

  const spawnClickBurst = (x, y) => {
    // 1. Expanding sound wave ripple ring
    particlesRef.current.push({
      type: "ring",
      x: x + 6,
      y: y + 6,
      vx: 0,
      vy: 0,
      radius: 4,
      vRadius: 4,
      opacity: 0.9,
      fadeRate: 0.035,
      color: "#ffffff",
      lineWidth: 2,
    });

    // 2. Burst of musical notes and vinyl icons in 360 radial directions
    const count = 9;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.3 - 0.15);
      const speed = 2.4 + Math.random() * 3.2;
      const char = CLICK_NOTES[Math.floor(Math.random() * CLICK_NOTES.length)];

      particlesRef.current.push({
        type: "text",
        char: char,
        x: x + 8,
        y: y + 8,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        gravity: 0.06,
        opacity: 1,
        fadeRate: 0.022,
        size: 14 + Math.floor(Math.random() * 8),
        rotation: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.12,
        scale: 1,
        vScale: -0.008,
      });
    }
  };

  if (!enabled) return null;

  return (
    <>
      {/* Fullscreen Canvas for Soft Beats Trail & Click Burst Effect */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9998] select-none"
      />

      {/* Main Custom Cursor (Clean Hand Pointer + Clean Rotating Vinyl CD, No Shadows, No Overlap) */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] select-none transition-opacity duration-150 will-change-transform ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transform: "translate3d(-100px, -100px, 0)",
        }}
      >
        <div
          className={`relative w-[50px] h-[50px] transition-transform duration-100 origin-top-left ${
            isClicking ? "scale-90" : isHovering ? "scale-110" : "scale-100"
          }`}
          style={{
            marginLeft: "-11px",
            marginTop: "-10px",
          }}
        >
          {/* 1. Cartoon Hand Pointer Vector (Clean flat 2D vector, no shadow) */}
          <div className="absolute left-0 top-0 z-20 shrink-0">
            <svg
              width="36"
              height="36"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.2236 10.4651C12.8053 9.52354 14.8512 10.0421 15.793 11.6237L18.3871 15.9801C18.8885 15.3753 19.5762 14.9073 20.4105 14.6798L27.0858 12.8598C28.8192 12.3876 30.6556 13.1288 31.5748 14.6725L34.6313 19.8054C37.4562 24.5504 35.9002 30.6881 31.1556 33.5137C28.3395 35.1906 25.7242 35.6728 23.1286 35.1914C20.5993 34.722 18.222 33.3584 15.8118 31.6332C13.2968 29.8328 11.8235 28.6996 10.9861 28.0235C9.9203 27.1625 9.56691 25.283 11.0375 24.2619L11.3143 24.0804C12.5047 23.3491 13.78 23.1577 15.0175 23.3514L10.065 15.0345C9.12312 13.4528 9.64183 11.407 11.2236 10.4651ZM12.5879 12.7563C12.2716 12.9447 12.1678 13.3538 12.3562 13.6702L19.8601 26.2719L18.7201 26.9507L17.7259 27.8489C16.1406 26.0933 14.3232 25.6127 12.9921 26.2108C13.8258 26.8706 15.1901 27.9089 17.3636 29.4649C19.6861 31.1273 21.6754 32.2089 23.6159 32.5689C25.4902 32.9163 27.4529 32.6149 29.7912 31.2225C33.2705 29.1504 34.4114 24.6492 32.3401 21.1697L29.2836 16.0368C28.9773 15.5223 28.3649 15.2749 27.787 15.4322L21.1117 17.2522C20.2612 17.484 19.8658 18.4625 20.3164 19.22L21.2504 20.7885L18.9592 22.1529L13.5018 12.988C13.3135 12.6718 12.9042 12.5682 12.5879 12.7563Z"
                fill="#FFFFFF"
                stroke="#000000"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* 2. Continuously Rotating Vinyl Record / CD (Cleanly placed at the side, no shadow) */}
          <div
            className={`absolute left-[24px] top-[22px] z-10 shrink-0 ${
              isHovering ? "animate-spin" : "animate-spin-slow"
            }`}
            style={{
              animationDuration: isHovering ? "1.2s" : "3.5s",
              animationTimingFunction: "linear",
            }}
          >
            <div className="w-[22px] h-[22px] rounded-full bg-[#111111] border border-white/60 flex items-center justify-center relative overflow-hidden">
              {/* Concentric Vinyl Grooves */}
              <div className="absolute inset-[2px] rounded-full border border-white/20" />
              <div className="absolute inset-[4px] rounded-full border border-white/10" />
              {/* Vinyl Specular Shine */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-transparent opacity-75 pointer-events-none" />
              {/* Center Vinyl Label */}
              <div className="w-2.5 h-2.5 rounded-full bg-[#faf8db] border border-black/40 flex items-center justify-center z-10">
                <div className="w-1 h-1 rounded-full bg-black" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
