"use client";

import { useState } from "react";
import Link from "next/link";
import { vocabulary, vocabCategories, numbers } from "@/data/vocabulary";
import type { VocabEntry } from "@/lib/types";

function FlashCard({ v }: { v: VocabEntry }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      onClick={() => setFlipped((f) => !f)}
      className="group h-32 w-full text-left [perspective:1000px]"
      aria-label={`${v.kana}, ${v.romaji} — tap to reveal meaning`}
    >
      <div className={`flip-3d relative h-full w-full ${flipped ? "is-flipped" : ""}`}>
        {/* Front — Japanese */}
        <div className="flip-face card absolute inset-0 flex flex-col justify-between p-4 transition-shadow group-hover:shadow-lift">
          <span className="jp font-display text-2xl font-bold text-sumi">{v.kana}</span>
          <div className="flex items-end justify-between">
            <span className="text-xs font-medium text-sumi-faint">{v.romaji}</span>
            <span className="pill bg-ai-wash px-2 py-0.5 text-[10px] text-ai">JP</span>
          </div>
        </div>
        {/* Back — meaning */}
        <div className="flip-face flip-back absolute inset-0 flex flex-col justify-between rounded-3xl border border-ai-soft bg-gradient-to-br from-ai-wash to-sakura-wash p-4 shadow-lift">
          <span className="font-display text-base font-bold text-ai-deep">{v.english}</span>
          <div className="flex items-end justify-between gap-2">
            <span className="jp text-xs text-sumi-soft">
              {v.kanji ?? v.note ?? ""}
            </span>
            <span className="pill bg-white/70 px-2 py-0.5 text-[10px] text-sakura">EN</span>
          </div>
        </div>
      </div>
    </button>
  );
}

export default function VocabularyPage() {
  const [cat, setCat] = useState<string>("greetings");
  const filtered = vocabulary.filter((v) => v.category === cat);

  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow">Words & phrases</p>
        <h1 className="jp font-display text-4xl font-bold">たんご</h1>
        <p className="mt-2 max-w-lg text-sumi-soft">
          Every word from Lesson 1, grouped by theme. Tap a card to flip between the
          Japanese and its meaning.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {vocabCategories.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all active:scale-95 ${
              cat === c.id
                ? "bg-gradient-to-b from-ai-soft to-ai text-white shadow-sm"
                : "border-2 border-washi-edge bg-washi-card text-sumi-soft hover:border-ai-soft hover:text-ai"
            }`}
          >
            {c.label}
            <span className="jp ml-1.5 text-xs opacity-60">{c.jp}</span>
          </button>
        ))}
      </div>

      <div className="stagger grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((v, i) => (
          <div key={v.key} style={{ ["--i" as string]: i % 8 }}>
            <FlashCard v={v} />
          </div>
        ))}
      </div>

      {cat === "numbers" && (
        <section className="card p-6">
          <h2 className="mb-4 font-display text-xl font-bold">Numbers 0–100</h2>
          <div className="grid grid-cols-3 gap-x-6 gap-y-2 sm:grid-cols-4 md:grid-cols-5">
            {numbers.map((n) => (
              <div key={n.value} className="flex items-baseline gap-2 border-b border-washi-edge py-1.5">
                <span className="w-8 font-display text-lg font-bold text-ai tabular-nums">
                  {n.value}
                </span>
                <span className="jp text-sm font-medium">{n.kana}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-sumi-faint">
            Readings shift in context: 4 → よん/し, 7 → なな/しち, 9 → きゅう/く. For
            phone numbers, read every digit and use の for the dashes.
          </p>
        </section>
      )}

      <div className="flex justify-center">
        <Link href="/practice?mode=vocab" className="btn-primary">
          Quiz this vocabulary →
        </Link>
      </div>
    </div>
  );
}
