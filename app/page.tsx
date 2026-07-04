"use client";

import Link from "next/link";
import { chapters } from "@/data/chapters";
import { useStore } from "@/lib/store";
import { useMastery } from "@/lib/useMastery";
import { Ring } from "@/components/Progress";
import { Blobs } from "@/components/Delight";

// A playful accent per chapter so the map feels colourful, not uniform.
const accents = [
  { chip: "bg-sakura-wash text-sakura", badge: "bg-sakura text-white", glow: "group-hover:shadow-[0_24px_48px_-20px_rgba(244,115,158,0.5)]" },
  { chip: "bg-sora-wash text-sora", badge: "bg-sora text-white", glow: "" },
  { chip: "bg-yamabuki-wash text-yamabuki", badge: "bg-yamabuki text-white", glow: "" },
  { chip: "bg-wakakusa-wash text-wakakusa", badge: "bg-wakakusa text-white", glow: "" },
];

export default function Home() {
  const m = useMastery();
  const ready = useStore((s) => s.ready);
  const sessions = useStore((s) => s.sessions);
  const started = ready && m.overall.done > 0;

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-4xl border border-washi-edge bg-washi-card px-6 py-12 text-center shadow-card sm:px-10 sm:py-16">
        <Blobs />
        <div className="relative">
          <span className="pill mx-auto bg-ai-wash text-ai">
            <span className="jp">日本語</span> · Genki I · 3rd edition
          </span>
          <h1 className="jp mx-auto mt-4 font-display text-5xl font-black leading-none tracking-tight sm:text-7xl">
            JP&nbsp;Genki
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-sumi-soft">
            Learn Japanese the friendly way — read the notes, flip the cards, and
            drill each chapter until it clicks. Little wins, one lesson at a time.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/lesson/1" className="btn-primary text-base">
              {started ? "Keep learning" : "Start Chapter 1"} →
            </Link>
            <Link href="/practice" className="btn-ghost text-base">
              Quick drill
            </Link>
          </div>
        </div>
      </section>

      {/* Progress snapshot */}
      {started && (
        <section className="card-tactile flex items-center gap-5 p-5 sm:p-6">
          <Ring done={m.overall.done} total={m.overall.total} size={84} />
          <div className="min-w-0">
            <p className="font-display text-lg font-bold">Nice work — keep the streak going!</p>
            <p className="mt-0.5 text-sm text-sumi-soft">
              <span className="font-semibold text-ai">{m.overall.done}</span> of{" "}
              {m.overall.total} items mastered
              {sessions.length > 0 && (
                <>
                  {" · "}
                  <span className="font-semibold text-sakura">{sessions.length}</span>{" "}
                  sessions done
                </>
              )}
              .
            </p>
            <Link
              href="/lesson/1"
              className="mt-1.5 inline-block text-sm font-semibold text-ai hover:underline"
            >
              Continue where you left off →
            </Link>
          </div>
        </section>
      )}

      {/* Chapters */}
      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-bold">Your course map</h2>
          <span className="text-sm font-medium text-sumi-faint">1 of {chapters.length} ready</span>
        </div>
        <div className="stagger grid gap-4 sm:grid-cols-2">
          {chapters.map((ch, i) => {
            const a = accents[i % accents.length];
            const isReady = ch.status === "ready" && ch.href;
            const inner = (
              <>
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-display text-lg font-black text-white shadow-sm ${a.badge}`}
                  >
                    {ch.no}
                  </span>
                  {isReady ? (
                    <span className="pill bg-wakakusa-wash text-wakakusa">● Ready</span>
                  ) : (
                    <span className="pill bg-washi-edge text-sumi-faint">🔒 Soon</span>
                  )}
                </div>
                <p className="jp mt-4 font-display text-2xl font-bold text-sumi">{ch.jp}</p>
                <p className="mt-0.5 text-sm font-medium text-sumi-faint">{ch.romaji}</p>
                <p className="mt-2 font-display text-base font-bold">
                  Lesson {ch.no} · {ch.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-sumi-soft">{ch.blurb}</p>
                {isReady && (
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-ai">
                    Open lesson
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                )}
              </>
            );

            return isReady ? (
              <Link
                key={ch.no}
                href={ch.href!}
                style={{ ["--i" as string]: i }}
                className={`card-tactile group p-6 ${a.glow}`}
              >
                {inner}
              </Link>
            ) : (
              <div
                key={ch.no}
                style={{ ["--i" as string]: i }}
                className="card p-6 opacity-65 grayscale-[0.2]"
                aria-disabled
                title="Coming soon"
              >
                {inner}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
