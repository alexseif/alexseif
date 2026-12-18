"use client";

import React from "react";
import { useChristmas } from "./ChristmasProvider";

interface BulbSpec {
  color: string;
  glow: string;
  dropPx: number;
  durationSec: number;
  delaySec: number;
}

const PALETTE = [
  { color: "#F5D061", glow: "rgba(245, 208, 97, 0.72)" },
  { color: "#B8860B", glow: "rgba(184, 134, 11, 0.72)" },
  { color: "#B22234", glow: "rgba(178, 34, 52, 0.68)" },
  { color: "#E09F3E", glow: "rgba(224, 159, 62, 0.7)" },
  { color: "#2D6A4F", glow: "rgba(45, 106, 79, 0.72)" },
  { color: "#F5D061", glow: "rgba(245, 208, 97, 0.72)" },
];

const BULBS: BulbSpec[] = Array.from({ length: 24 }, (_, idx) => {
  const tone = PALETTE[idx % PALETTE.length];
  const wave = Math.sin((idx / 23) * Math.PI * 6);
  const dropPx = Math.round(4 + Math.abs(wave) * 5);
  return {
    color: tone.color,
    glow: tone.glow,
    dropPx,
    durationSec: 2.8 + ((idx * 7) % 19) * 0.11,
    delaySec: ((idx * 13) % 24) * 0.14,
  };
});

export function HeaderFairyLights() {
  const { isActive } = useChristmas();

  if (!isActive) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none print:hidden absolute left-0 right-0 top-full h-5 overflow-visible z-40"
    >
      {/* Subtle draped wire curve */}
      <svg
        viewBox="0 0 1200 18"
        preserveAspectRatio="none"
        className="w-full h-[14px] block"
      >
        <path
          d="M 0,1 Q 100,13 200,2 Q 300,13 400,2 Q 500,13 600,2 Q 700,13 800,2 Q 900,13 1000,2 Q 1100,13 1200,1"
          fill="none"
          stroke="rgba(184, 134, 11, 0.24)"
          strokeWidth="1"
        />
      </svg>

      {/* Evenly distributed micro-LED bulbs */}
      <div className="absolute inset-x-0 top-0 max-w-7xl mx-auto px-3 sm:px-6 flex items-start justify-between">
        {BULBS.map((bulb, index) => (
          <span
            key={index}
            className={`flex flex-col items-center ${
              index % 2 === 1 ? "hidden sm:flex" : "flex"
            }`}
            style={{ marginTop: `${bulb.dropPx}px` }}
          >
            <span className="w-[3px] h-[2px] bg-border/90 rounded-t-[1px]" />
            <span
              className="w-[5px] h-[7px] rounded-full christmas-bulb"
              style={{
                backgroundColor: bulb.color,
                boxShadow: `0 0 8px 1px ${bulb.glow}`,
                animationDuration: `${bulb.durationSec}s`,
                animationDelay: `${bulb.delaySec}s`,
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
