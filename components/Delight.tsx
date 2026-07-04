"use client";

import { useEffect, useState } from "react";

/** Soft, slowly drifting colour blobs for hero backdrops. Purely decorative. */
export function Blobs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="animate-float absolute -left-10 -top-8 h-40 w-40 rounded-full bg-sakura/30 blur-2xl" />
      <span
        className="animate-float absolute right-0 top-10 h-48 w-48 rounded-full bg-sora/30 blur-2xl"
        style={{ animationDelay: "-3s" }}
      />
      <span
        className="animate-float absolute bottom-0 left-1/3 h-36 w-36 rounded-full bg-yamabuki/30 blur-2xl"
        style={{ animationDelay: "-6s" }}
      />
    </div>
  );
}

const COLORS = ["#F4739E", "#38A9E0", "#F0A93B", "#4EA36A", "#7C86E0"];

/** A quick confetti burst. Mounts, celebrates, and unmounts itself. */
export function Confetti({ count = 40 }: { count?: number }) {
  const [pieces, setPieces] = useState<
    { left: number; delay: number; dur: number; color: string; rot: number; size: number }[]
  >([]);

  useEffect(() => {
    // Randomised only on the client, after mount — keeps SSR deterministic.
    setPieces(
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.3,
        dur: 0.9 + Math.random() * 0.8,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rot: Math.random() * 360,
        size: 6 + Math.random() * 6,
      })),
    );
  }, [count]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-20 h-0 overflow-visible">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 rounded-[2px]"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * 1.4,
            background: p.color,
            transform: `rotate(${p.rot}deg)`,
            animation: `confetti-fall ${p.dur}s ${p.delay}s cubic-bezier(0.3,0.7,0.4,1) forwards`,
          }}
        />
      ))}
    </div>
  );
}
