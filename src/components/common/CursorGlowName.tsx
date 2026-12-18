"use client";

import { useRef, useState } from "react";
import { syne } from "@/app/fonts";

interface CursorGlowNameProps {
  text: string;
  className?: string;
  glowRadius?: number;
  halo?: boolean;
}

export const CursorGlowName = ({
  text,
  className = "",
  glowRadius = 120,
  halo = false,
}: CursorGlowNameProps) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  };

  return (
    <span
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className={`relative inline-block select-none ${syne.className} ${className}`}
      style={
        {
          "--mx": "50%",
          "--my": "50%",
          "--glow-radius": `${glowRadius}px`,
        } as React.CSSProperties
      }
    >
      {/* Optional soft ambient light bloom behind the cursor */}
      {halo && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -inset-y-4 rounded-full transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background:
              "radial-gradient(circle calc(var(--glow-radius) * 1.15) at var(--mx) var(--my), rgba(255,255,255,0.22), rgba(212,212,212,0.08) 45%, transparent 72%)",
            filter: "blur(18px)",
          }}
        />
      )}

      {/* Base monochrome brushed-grey text */}
      <span
        className="relative block"
        style={{
          backgroundImage:
            "linear-gradient(120deg, #737373 0%, #c4c4c4 45%, #8a8a8a 100%)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
        }}
      >
        {text}
      </span>

      {/* Cursor-masked glowing white highlight layer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 block transition-opacity duration-200"
        style={{
          opacity: isHovered ? 1 : 0,
          color: "#ffffff",
          textShadow:
            "0 0 12px rgba(255,255,255,0.85), 0 0 28px rgba(255,255,255,0.45), 0 0 48px rgba(212,212,212,0.28)",
          WebkitMaskImage:
            "radial-gradient(circle var(--glow-radius) at var(--mx) var(--my), #000 0%, rgba(0,0,0,0.65) 45%, transparent 100%)",
          maskImage:
            "radial-gradient(circle var(--glow-radius) at var(--mx) var(--my), #000 0%, rgba(0,0,0,0.65) 45%, transparent 100%)",
        }}
      >
        {text}
      </span>
    </span>
  );
};
