"use client";

import { useState } from "react";
import Link from "next/link";
import { grammarPoints } from "@/data/grammar";
import type { GrammarDrill, GrammarPoint } from "@/lib/types";
import { useStore } from "@/lib/store";

function norm(s: string) {
  return s.trim().toLowerCase().replace(/\s+/g, "").replace(/[。、.]/g, "");
}

function DrillRow({ d, pointKey }: { d: GrammarDrill; pointKey: string }) {
  const record = useStore((s) => s.record);
  const [val, setVal] = useState("");
  const [state, setState] = useState<"idle" | "right" | "wrong">("idle");
  const [revealed, setRevealed] = useState(false);

  const accepted = [d.answer, ...(d.accept ?? [])].map(norm);

  function check() {
    if (!val.trim()) return;
    const ok = accepted.includes(norm(val));
    setState(ok ? "right" : "wrong");
    record("grammar", pointKey, ok);
  }

  const [before, after] = d.sentence.split("___");

  return (
    <div className="rounded-xl border border-washi-edge bg-washi p-4">
      <p className="mb-2 text-xs font-medium text-sumi-faint">{d.prompt}</p>
      <p className="jp mb-3 text-lg">
        <span>{before}</span>
        <span
          className={`mx-1 inline-flex min-w-[3rem] justify-center rounded-md border-b-2 px-2 ${
            state === "right"
              ? "border-wakakusa bg-wakakusa-wash text-wakakusa"
              : state === "wrong"
                ? "border-shu bg-shu-wash text-shu"
                : "border-ai-soft bg-ai-wash text-ai"
          }`}
        >
          {revealed || state === "right" ? d.answer : "＿＿"}
        </span>
        <span>{after}</span>
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <input
          value={val}
          onChange={(e) => {
            setVal(e.target.value);
            setState("idle");
          }}
          onKeyDown={(e) => e.key === "Enter" && check()}
          placeholder="type your answer"
          className="jp w-40 rounded-xl border-2 border-washi-edge bg-washi-card px-3 py-1.5 text-sm outline-none transition-colors focus:border-ai focus:ring-2 focus:ring-ai-wash"
        />
        <button onClick={check} className="btn-primary px-4 py-1.5 text-sm">
          Check
        </button>
        <button
          onClick={() => setRevealed((r) => !r)}
          className="text-sm text-sumi-faint hover:text-sumi"
        >
          {revealed ? "hide" : "reveal"}
        </button>
        {state === "right" && <span className="text-sm font-medium text-wakakusa">正解！</span>}
        {state === "wrong" && <span className="text-sm font-medium text-shu">もう一度</span>}
      </div>
      {(revealed || state !== "idle") && d.explain && (
        <p className="mt-2 text-xs text-sumi-soft">{d.explain}</p>
      )}
    </div>
  );
}

function PointSection({ gp }: { gp: GrammarPoint }) {
  return (
    <section id={gp.key} className="scroll-mt-20 card p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-ai-soft to-ai font-display text-lg font-black text-white shadow-sm">
          {String(gp.order).padStart(2, "0")}
        </span>
        <div>
          <h2 className="jp font-display text-2xl font-bold">{gp.title}</h2>
          <p className="text-sm text-sumi-faint">{gp.subtitle}</p>
        </div>
      </div>

      <p className="mt-4 leading-relaxed text-sumi-soft">{gp.summary}</p>

      <ul className="mt-4 space-y-1.5">
        {gp.bullets.map((b, i) => (
          <li key={i} className="jp flex gap-2 text-sm leading-relaxed">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-shu" />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <h3 className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wider text-sumi-faint">
        Examples
      </h3>
      <div className="divide-y divide-washi-edge">
        {gp.examples.map((ex, i) => (
          <div key={i} className="py-2.5">
            <p className="jp text-lg leading-snug">{ex.jp}</p>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-x-3">
              <span className="text-sm text-sumi-faint">{ex.romaji}</span>
              <span className="text-sm text-sumi-soft">— {ex.en}</span>
              {ex.focus && (
                <span className="jp rounded bg-yamabuki/15 px-1.5 text-xs font-medium text-yamabuki">
                  {ex.focus}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <h3 className="mb-3 mt-6 text-xs font-semibold uppercase tracking-wider text-sumi-faint">
        Try it
      </h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {gp.drills.map((d, i) => (
          <DrillRow key={i} d={d} pointKey={gp.key} />
        ))}
      </div>
    </section>
  );
}

export default function GrammarPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow">Sentence patterns</p>
        <h1 className="jp font-display text-4xl font-bold">ぶんぽう</h1>
        <p className="mt-2 max-w-lg text-sumi-soft">
          The building blocks of Lesson 1. Read the pattern, work through the examples,
          then fill in the blanks to lock it in.
        </p>
      </header>

      {/* jump nav */}
      <nav className="flex flex-wrap gap-2">
        {grammarPoints.map((gp) => (
          <a
            key={gp.key}
            href={`#${gp.key}`}
            className="jp rounded-full border-2 border-washi-edge bg-washi-card px-3.5 py-1.5 text-sm font-semibold text-sumi-soft transition-all hover:-translate-y-0.5 hover:border-ai-soft hover:text-ai active:scale-95"
          >
            {gp.title}
          </a>
        ))}
      </nav>

      <div className="space-y-6">
        {grammarPoints.map((gp) => (
          <PointSection key={gp.key} gp={gp} />
        ))}
      </div>

      <div className="flex justify-center">
        <Link href="/practice?mode=grammar" className="btn-primary">
          Quiz grammar →
        </Link>
      </div>
    </div>
  );
}
