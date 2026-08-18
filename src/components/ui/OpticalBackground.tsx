"use client";

import { useReducedMotion } from "framer-motion";

export function OpticalBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden -z-10"
      aria-hidden="true"
    >
      {/* Base grid */}
      <div className="absolute inset-0 optical-grid opacity-60" />

      {/* Radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(56,189,248,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Corner accent nodes */}
      <div className="absolute top-24 left-8 w-1 h-1 rounded-full bg-accent/60 animate-pulse-glow" />
      <div className="absolute top-48 right-12 w-1 h-1 rounded-full bg-accent-em/60 animate-pulse-glow" />
      <div className="absolute bottom-32 left-1/4 w-1 h-1 rounded-full bg-accent/40 animate-pulse-glow" />

      {/* Animated scan line */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 scan-line opacity-20" />
      )}

      {/* Subtle noise texture via CSS */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
