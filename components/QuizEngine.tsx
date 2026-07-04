"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { QuizItem } from "@/lib/types";
import { useStore } from "@/lib/store";
import { sampleWeight, weightedSample } from "@/lib/srs";
import { Seal } from "./Seal";
import { Confetti } from "./Delight";

interface Props {
  items: QuizItem[];
  mode: string;
  length?: number;
  onExit: () => void;
}

export function QuizEngine({ items, mode, length = 15, onExit }: Props) {
  const progress = useStore((s) => s.progress);
  const record = useStore((s) => s.record);
  const saveSession = useStore((s) => s.saveSession);

  // Build the session once, weighting toward weak/new items.
  const session = useMemo(
    () =>
      weightedSample(
        items,
        (it) => sampleWeight(progress[`${it.itemType}:${it.itemKey}`]),
        Math.min(length, items.length),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [wrong, setWrong] = useState<QuizItem[]>([]);
  const [done, setDone] = useState(false);

  const current = session[idx];

  const choose = useCallback(
    (choice: string) => {
      if (picked) return;
      const correct = choice === current.answer;
      setPicked(choice);
      record(current.itemType, current.itemKey, correct);
      if (correct) {
        setScore((s) => s + 1);
        setStreak((s) => {
          const n = s + 1;
          setBest((b) => Math.max(b, n));
          return n;
        });
      } else {
        setStreak(0);
        setWrong((w) => [...w, current]);
      }
    },
    [picked, current, record],
  );

  const next = useCallback(() => {
    if (idx + 1 >= session.length) {
      saveSession(mode, score, session.length);
      setDone(true);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  }, [idx, session.length, saveSession, mode, score]);

  // Keyboard: 1–9 to answer, Enter/Space to advance.
  useEffect(() => {
    if (done) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Enter" || e.key === " ") {
        if (picked) {
          e.preventDefault();
          next();
        }
        return;
      }
      const n = parseInt(e.key, 10);
      if (!picked && n >= 1 && n <= current.choices.length) {
        e.preventDefault();
        choose(current.choices[n - 1]);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [done, picked, current, choose, next]);

  if (done) {
    const pct = Math.round((score / session.length) * 100);
    const cheer =
      pct === 100
        ? "Perfect! 満点！"
        : pct >= 80
          ? "Great going! すごい！"
          : pct >= 50
            ? "Solid — keep drilling."
            : "Every rep counts. がんばって！";
    return (
      <div className="card relative animate-pop overflow-hidden p-8 text-center">
        {pct >= 70 && <Confetti />}
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-yamabuki-soft to-yamabuki text-3xl shadow-lift">
          {pct >= 80 ? "🏆" : pct >= 50 ? "✨" : "🌱"}
        </div>
        <p className="eyebrow mt-4">Session complete</p>
        <p
          className="mt-2 font-display text-6xl font-black"
          style={{ color: pct >= 50 ? "#4655C4" : "#E5484D" }}
        >
          {pct}%
        </p>
        <p className="mt-1 font-display text-lg font-bold text-sumi">{cheer}</p>
        <p className="mt-1 text-sm text-sumi-soft">
          {score} / {session.length} correct · best streak {best} 🔥
        </p>

        {wrong.length > 0 && (
          <div className="mx-auto mt-6 max-w-md rounded-xl border border-washi-edge bg-washi p-4 text-left">
            <p className="mb-2 text-sm font-semibold text-shu">Review these:</p>
            <ul className="space-y-1.5">
              {wrong.map((w) => (
                <li key={w.id} className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="jp font-medium">{w.question}</span>
                  <span className="text-sumi-soft">{w.answer}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-7 flex justify-center gap-3">
          <button className="btn-primary" onClick={onExit}>
            Back to practice
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* progress + streak */}
      <div className="mb-5 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-washi-edge">
          <div
            className="h-full rounded-full bg-ai transition-all duration-300"
            style={{ width: `${(idx / session.length) * 100}%` }}
          />
        </div>
        <span className="text-xs tabular-nums text-sumi-faint">
          {idx + 1}/{session.length}
        </span>
        {streak >= 2 && (
          <span className="animate-fade-up rounded-full bg-yamabuki/15 px-2 py-0.5 text-xs font-semibold tabular-nums text-yamabuki">
            🔥 {streak}
          </span>
        )}
      </div>

      <div className="card relative overflow-hidden p-8">
        <Seal show={picked === current.answer} />

        <p className="eyebrow">{current.prompt}</p>
        <div key={idx} className="mt-4 mb-8 animate-fade-up text-center">
          <p className="jp font-display text-5xl font-bold leading-tight text-sumi sm:text-6xl">
            {current.question}
          </p>
          {current.questionSub && (
            <p className="mt-2 text-sm text-sumi-faint">{current.questionSub}</p>
          )}
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {current.choices.map((c, i) => {
            const isAnswer = c === current.answer;
            const isPicked = c === picked;
            let cls =
              "border-washi-edge bg-washi-card hover:border-ai-soft hover:bg-ai-wash";
            if (picked) {
              if (isAnswer) cls = "border-wakakusa bg-wakakusa-wash text-wakakusa";
              else if (isPicked) cls = "border-shu bg-shu-wash text-shu animate-shake";
              else cls = "border-washi-edge bg-washi-card opacity-50";
            }
            return (
              <button
                key={c}
                onClick={() => choose(c)}
                disabled={!!picked}
                className={`jp flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-base font-medium transition-all duration-150 ${
                  !picked ? "active:scale-[0.97]" : ""
                } ${cls}`}
              >
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border text-xs font-semibold ${
                    picked && isAnswer
                      ? "border-wakakusa text-wakakusa"
                      : picked && isPicked
                        ? "border-shu text-shu"
                        : "border-washi-edge text-sumi-faint"
                  }`}
                >
                  {i + 1}
                </span>
                <span>{c}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-7 flex items-center justify-between">
          <button className="text-sm text-sumi-faint hover:text-sumi" onClick={onExit}>
            End session
          </button>
          {picked ? (
            <button className="btn-primary animate-fade-up" onClick={next}>
              {idx + 1 >= session.length ? "See results" : "Next →"}
            </button>
          ) : (
            <span className="hidden text-xs text-sumi-faint sm:block">
              Press 1–{current.choices.length} to answer
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
