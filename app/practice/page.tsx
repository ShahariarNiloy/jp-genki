"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { quizModes } from "@/data/quiz";
import { QuizEngine } from "@/components/QuizEngine";

function PracticeInner() {
  const params = useSearchParams();
  const initial = params.get("mode");
  const [active, setActive] = useState<string | null>(
    initial && quizModes.some((m) => m.id === initial) ? initial : null,
  );
  const [length, setLength] = useState(15);

  const mode = quizModes.find((m) => m.id === active);

  if (mode) {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="eyebrow">Practicing</p>
            <h1 className="jp font-display text-2xl font-bold">
              {mode.jp} <span className="text-base font-normal text-sumi-faint">{mode.label}</span>
            </h1>
          </div>
        </div>
        <QuizEngine
          key={mode.id + length}
          items={mode.build()}
          mode={mode.id}
          length={length}
          onExit={() => setActive(null)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow">Test yourself</p>
        <h1 className="jp font-display text-4xl font-bold">れんしゅう</h1>
        <p className="mt-2 max-w-lg text-sumi-soft">
          Pick a focus. Questions are weighted toward the items you miss most, so each
          session targets your weak spots.
        </p>
      </header>

      <div>
        <p className="mb-2 text-sm font-medium text-sumi-soft">Session length</p>
        <div className="flex gap-2">
          {[10, 15, 25].map((n) => (
            <button
              key={n}
              onClick={() => setLength(n)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all active:scale-95 ${
                length === n
                  ? "bg-gradient-to-b from-ai-soft to-ai text-white shadow-sm"
                  : "border-2 border-washi-edge bg-washi-card text-sumi-soft hover:border-ai-soft"
              }`}
            >
              {n} questions
            </button>
          ))}
        </div>
      </div>

      <div className="stagger grid gap-4 sm:grid-cols-2">
        {quizModes.map((m, i) => (
          <button
            key={m.id}
            onClick={() => setActive(m.id)}
            style={{ ["--i" as string]: i }}
            className="card-tactile group p-6 text-left"
          >
            <div className="flex items-baseline justify-between">
              <p className="jp font-display text-2xl font-bold text-sumi">{m.jp}</p>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-ai opacity-0 transition-opacity group-hover:opacity-100">
                Start <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
            <p className="mt-1 font-display text-base font-bold">{m.label}</p>
            <p className="mt-1.5 text-sm text-sumi-soft">{m.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sumi-faint">Loading…</div>}>
      <PracticeInner />
    </Suspense>
  );
}
