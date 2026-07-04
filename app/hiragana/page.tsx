"use client";

import { useState } from "react";
import Link from "next/link";
import { gojuon, dakuten, handakuten, yoon, hiraganaNotes } from "@/data/hiragana";
import type { Kana } from "@/lib/types";

function KanaCell({ k, reveal }: { k: Kana; reveal: boolean }) {
  const [flipped, setFlipped] = useState(false);
  const show = reveal || flipped;
  return (
    <button
      onClick={() => setFlipped((f) => !f)}
      className="group flex aspect-square flex-col items-center justify-center rounded-2xl border-2 border-washi-edge bg-washi-card transition-all duration-150 hover:-translate-y-0.5 hover:border-sora-soft hover:bg-sora-wash hover:shadow-card active:scale-95 active:translate-y-0"
      aria-label={`${k.kana}, ${k.romaji}`}
    >
      <span className="jp font-display text-2xl font-bold text-sumi sm:text-3xl">{k.kana}</span>
      <span
        className={`mt-0.5 text-xs transition-opacity ${
          show ? "text-ai opacity-100" : "opacity-0 group-hover:opacity-40"
        }`}
      >
        {k.romaji}
      </span>
    </button>
  );
}

function Grid({ items, reveal, cols }: { items: Kana[]; reveal: boolean; cols: string }) {
  return <div className={`grid gap-2 ${cols}`}>{items.map((k) => <KanaCell key={k.kana} k={k} reveal={reveal} />)}</div>;
}

export default function HiraganaPage() {
  const [reveal, setReveal] = useState(true);

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Reading & Writing</p>
          <h1 className="jp font-display text-4xl font-bold">ひらがな</h1>
          <p className="mt-2 max-w-lg text-sumi-soft">
            Lesson 1 introduces the full hiragana syllabary. Tap any character to flip
            it, or hide all readings and test yourself.
          </p>
        </div>
        <button
          onClick={() => setReveal((r) => !r)}
          className={reveal ? "btn-ghost" : "btn-primary"}
        >
          {reveal ? "Hide readings" : "Show readings"}
        </button>
      </header>

      <section>
        <h2 className="mb-3 font-display text-xl font-bold">Basic syllabary · 五十音</h2>
        <Grid items={gojuon} reveal={reveal} cols="grid-cols-5" />
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="mb-3 font-display text-xl font-bold">Voiced · 濁音</h2>
          <Grid items={dakuten} reveal={reveal} cols="grid-cols-5" />
          <h2 className="mb-3 mt-6 font-display text-xl font-bold">Half-voiced · 半濁音</h2>
          <Grid items={handakuten} reveal={reveal} cols="grid-cols-5" />
        </section>
        <section>
          <h2 className="mb-3 font-display text-xl font-bold">Contracted · 拗音</h2>
          <Grid items={yoon} reveal={reveal} cols="grid-cols-3 sm:grid-cols-6 lg:grid-cols-3" />
        </section>
      </div>

      <section className="card p-6">
        <h2 className="mb-4 font-display text-xl font-bold">Reading notes</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {hiraganaNotes.map((n) => (
            <div key={n.title} className="rounded-xl border border-washi-edge bg-washi p-4">
              <p className="jp font-semibold text-ai">{n.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-sumi-soft">{n.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-center">
        <Link href="/practice?mode=hiragana" className="btn-primary">
          Drill hiragana →
        </Link>
      </div>
    </div>
  );
}
