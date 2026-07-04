"use client";

/**
 * The signature element: a vermilion 正解 (correct) seal that stamps onto the
 * card when the answer is right, echoing a Japanese personal 判子 (hanko).
 */
export function Seal({ show, label = "正解" }: { show: boolean; label?: string }) {
  if (!show) return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-4 top-4 z-10 grid h-16 w-16 place-items-center rounded-full border-[3px] border-shu font-display text-lg font-bold leading-tight text-shu opacity-0 animate-stamp"
      style={{
        boxShadow: "inset 0 0 0 2px rgba(178,58,50,0.25)",
        writingMode: "vertical-rl",
      }}
    >
      {label}
    </div>
  );
}
