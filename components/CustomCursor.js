"use client";

import { useEffect, useRef, useState } from "react";

const BEATS_TRAIL = ["🎵", "🎶", "♩", "♪", "♫", "𝄞"];
const CLICK_NOTES = [
  "🎵", "🎶", "💿", "✨", "🎼",
  "♩", "♪", "♫", "🎧", "📻",
];

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const visibleRef = useRef(false);
  const mousePos = useRef({ x: -100, y: -100 });
  const lastTrailPos = useRef({ x: -100, y: -100 });
  const cursorRef = useRef(null);
  const lastTrailTime = useRef(0);
  const particlesRef = useRef([]);
  const canvasRef = useRef(null);
  const animFrameId = useRef(null);
  const isFinePointer = useRef(false);

  const spawnTrailParticle = (x, y) => {
    const randomChar =
      BEATS_TRAIL[Math.floor(Math.random() * BEATS_TRAIL.length)];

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

    const count = 9;

    for (let i = 0; i < count; i++) {
      const angle =
        (Math.PI * 2 * i) / count +
        (Math.random() * 0.3 - 0.15);

      const speed = 2.4 + Math.random() * 3.2;

      const char =
        CLICK_NOTES[Math.floor(Math.random() * CLICK_NOTES.length)];

      particlesRef.current.push({
        type: "text",
        char,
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

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");

    if (!mediaQuery.matches) return;

    isFinePointer.current = true;

    const activateCustomCursor = () => {
      if (!document.documentElement.classList.contains("has-custom-cursor")) {
        document.documentElement.classList.add("has-custom-cursor");
      }
    };

    const deactivateCustomCursor = () => {
      document.documentElement.classList.remove("has-custom-cursor");
      visibleRef.current = false;
      setVisible(false);
      setIsClicking(false);
      setIsHovering(false);
    };

    const showCursor = () => {
      activateCustomCursor();

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
    };

    const handleMouseMove = (event) => {
      const { clientX: x, clientY: y } = event;

      mousePos.current = { x, y };

      showCursor();

      const target = event.target;

      const hovering =
        target instanceof Element &&
        Boolean(
          target.closest(
            'a, button, input, textarea, select, [role="button"], .cursor-pointer'
          )
        );

      setIsHovering((previous) =>
        previous === hovering ? previous : hovering
      );

      const now = Date.now();

      const dx = x - lastTrailPos.current.x;
      const dy = y - lastTrailPos.current.y;
      const distanceSquared = dx * dx + dy * dy;

      if (
        now - lastTrailTime.current > 150 &&
        distanceSquared > 300
      ) {
        lastTrailTime.current = now;
        lastTrailPos.current = { x, y };

        spawnTrailParticle(x, y);
      }
    };

    const handleMouseDown = (event) => {
      setIsClicking(true);
      spawnClickBurst(event.clientX, event.clientY);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    const handleMouseLeave = (event) => {
      if (!event.relatedTarget) {
        deactivateCustomCursor();
      }
    };

    const handleWindowBlur = () => {
      deactivateCustomCursor();
    };

    const handleWindowFocus = () => {
      // Native cursor remains visible until the next mouse movement.
      deactivateCustomCursor();
    };

    const resizeCanvas = () => {
      const canvas = canvasRef.current;

      if (!canvas) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);

      const ctx = canvas.getContext("2d");

      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const animate = () => {
      if (cursorRef.current && visibleRef.current) {
        cursorRef.current.style.transform =
          `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;
      }

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");

      if (canvas && ctx) {
        ctx.clearRect(
          0,
          0,
          window.innerWidth,
          window.innerHeight
        );

        for (
          let i = particlesRef.current.length - 1;
          i >= 0;
          i--
        ) {
          const particle = particlesRef.current[i];

          particle.x += particle.vx;
          particle.y += particle.vy;
          particle.vy += particle.gravity || 0;
          particle.opacity -= particle.fadeRate || 0.024;
          particle.rotation += particle.vRot || 0;

          particle.scale = Math.max(
            0,
            particle.scale + (particle.vScale || 0)
          );

          if (particle.opacity <= 0 || particle.scale <= 0) {
            particlesRef.current.splice(i, 1);
            continue;
          }

          ctx.save();

          ctx.translate(particle.x, particle.y);
          ctx.rotate(particle.rotation);
          ctx.scale(particle.scale, particle.scale);

          ctx.globalAlpha = Math.max(
            0,
            Math.min(1, particle.opacity)
          );

          if (particle.type === "text") {
            ctx.font = `${particle.size}px sans-serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(particle.char, 0, 0);
          } else if (particle.type === "ring") {
            ctx.beginPath();

            ctx.arc(
              0,
              0,
              particle.radius,
              0,
              Math.PI * 2
            );

            ctx.strokeStyle =
              particle.color || "rgba(255,255,255,0.8)";

            ctx.lineWidth = particle.lineWidth || 1.5;
            ctx.stroke();

            particle.radius += particle.vRadius || 3.5;
          }

          ctx.restore();
        }
      }

      animFrameId.current = requestAnimationFrame(animate);
    };

    resizeCanvas();

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    window.addEventListener("mousedown", handleMouseDown, {
      passive: true,
    });

    window.addEventListener("mouseup", handleMouseUp, {
      passive: true,
    });

    window.addEventListener("resize", resizeCanvas);

    window.addEventListener("blur", handleWindowBlur);
    window.addEventListener("focus", handleWindowFocus);

    document.addEventListener("mouseleave", handleMouseLeave);

    animFrameId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("resize", resizeCanvas);

      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("focus", handleWindowFocus);

      document.removeEventListener("mouseleave", handleMouseLeave);

      document.documentElement.classList.remove("has-custom-cursor");

      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }

      particlesRef.current = [];
      visibleRef.current = false;
    };
  }, []);

  return (
    <>
      <style>{`
        @media (pointer: fine) {
          html.has-custom-cursor,
          html.has-custom-cursor body,
          html.has-custom-cursor body * {
            cursor: none !important;
          }
        }
      `}</style>

      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9998] select-none"
        aria-hidden="true"
      />

      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 pointer-events-none z-[9999] select-none transition-opacity duration-150 will-change-transform ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transform: "translate3d(-100px, -100px, 0)",
        }}
        aria-hidden="true"
      >
        <div
          className={`relative w-[50px] h-[50px] transition-transform duration-100 origin-top-left ${
            isClicking
              ? "scale-90"
              : isHovering
                ? "scale-110"
                : "scale-100"
          }`}
          style={{
            marginLeft: "-11px",
            marginTop: "-10px",
          }}
        >
          {/* Hand pointer */}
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

          {/* Rotating vinyl */}
          <div
            className={`absolute left-[24px] top-[22px] z-10 shrink-0 ${
              isHovering ? "animate-spin" : "animate-spin-slow"
            }`}
            style={{
              animationDuration: isHovering ? "1.2s" : "3.5s",
              animationTimingFunction: "linear",
            }}
          >
            <div className="relative flex h-[22px] w-[22px] items-center justify-center overflow-hidden rounded-full border border-white/60 bg-[#111111]">
              <div className="absolute inset-[2px] rounded-full border border-white/20" />
              <div className="absolute inset-[4px] rounded-full border border-white/10" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-transparent opacity-75" />
              <div className="z-10 flex h-2.5 w-2.5 items-center justify-center rounded-full border border-black/40 bg-[#f4ead5]">
                <div className="h-1 w-1 rounded-full bg-black" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
