"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { useMastery } from "@/lib/useMastery";
import { StatBar, Ring } from "@/components/Progress";
import { Blobs } from "@/components/Delight";

const objectives = [
  "Greet people and introduce yourself (はじめまして).",
  "Say what and who someone is with XはYです.",
  "Ask and answer questions using か・だれ・なん.",
  "Link nouns with の (Mary's, a student of Japanese).",
  "Read every hiragana Lesson 1 introduces.",
];

const modules = [
  {
    href: "/hiragana",
    jp: "あ",
    title: "Hiragana",
    subtitle: "ひらがな",
    blurb: "The full syllabary — chart, reading notes, and flip-to-check drills.",
    key: "hiragana" as const,
    ring: "from-sora-soft to-sora",
    bar: "from-sora-soft to-sora",
    tile: "bg-sora-wash text-sora",
  },
  {
    href: "/vocabulary",
    jp: "語",
    title: "Vocabulary",
    subtitle: "たんご",
    blurb: "Greetings, people, countries, time and numbers — flashcards by theme.",
    key: "vocab" as const,
    ring: "from-sakura-soft to-sakura",
    bar: "from-sakura-soft to-sakura",
    tile: "bg-sakura-wash text-sakura",
  },
  {
    href: "/grammar",
    jp: "文",
    title: "Grammar",
    subtitle: "ぶんぽう",
    blurb: "XはYです, questions, and の — explained with plenty of examples.",
    key: "grammar" as const,
    ring: "from-wakakusa-soft to-wakakusa",
    bar: "from-wakakusa-soft to-wakakusa",
    tile: "bg-wakakusa-wash text-wakakusa",
  },
];

export default function Lesson1() {
  const m = useMastery();
  const ready = useStore((s) => s.ready);
  const sessions = useStore((s) => s.sessions);

  return (
    <div className="space-y-10">
      <p className="text-sm font-medium text-sumi-faint">
        <Link href="/" className="hover:text-ai">
          JP Genki
        </Link>{" "}
        <span className="mx-1">/</span>{" "}
        <span className="text-sumi-soft">Chapter 1</span>
      </p>

      {/* Lesson header */}
      <section className="relative overflow-hidden rounded-4xl border border-washi-edge bg-washi-card p-6 shadow-card sm:p-10">
        <Blobs />
        <div className="relative grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
          <div>
            <span className="pill bg-ai-wash text-ai">Lesson 1 · New Encounters</span>
            <h1 className="jp mt-3 font-display text-5xl font-black sm:text-6xl">
              はじめまして
            </h1>
            <p className="mt-3 max-w-xl text-sumi-soft">
              Learn to introduce yourself, ask who someone is, and read your first
              hiragana — then drill it until it sticks.
            </p>
          </div>
          {ready && (
            <div className="flex items-center gap-3 justify-self-start sm:flex-col sm:justify-self-end">
              <Ring done={m.overall.done} total={m.overall.total} size={96} />
              <p className="text-sm font-medium text-sumi-soft">
                {m.overall.done}/{m.overall.total} mastered
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Objectives */}
      <section className="card p-6 sm:p-7">
        <h2 className="font-display text-lg font-bold">🎯 What you&apos;ll learn</h2>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {objectives.map((o) => (
            <li key={o} className="flex items-start gap-3 text-sm leading-relaxed text-sumi-soft">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-wakakusa-wash text-[11px] font-bold text-wakakusa">
                ✓
              </span>
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Study modules */}
      <section>
        <h2 className="mb-4 font-display text-2xl font-bold">📖 Study</h2>
        <div className="stagger grid gap-4 sm:grid-cols-3">
          {modules.map((mod, i) => (
            <Link
              key={mod.href}
              href={mod.href}
              style={{ ["--i" as string]: i }}
              className="card-tactile group flex flex-col p-6"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`jp grid h-14 w-14 place-items-center rounded-2xl font-display text-3xl font-bold ${mod.tile}`}
                >
                  {mod.jp}
                </span>
                {ready && m[mod.key].done === m[mod.key].total && m[mod.key].total > 0 && (
                  <span className="pill bg-wakakusa-wash text-wakakusa">Mastered</span>
                )}
              </div>
              <p className="mt-4 font-display text-lg font-bold">{mod.title}</p>
              <p className="jp -mt-0.5 text-sm text-sumi-faint">{mod.subtitle}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-sumi-soft">{mod.blurb}</p>
              {ready && (
                <div className="mt-4">
                  <StatBar done={m[mod.key].done} total={m[mod.key].total} tone={mod.bar} />
                </div>
              )}
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-ai">
                Open <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Practice + recent */}
      <section>
        <h2 className="mb-4 font-display text-2xl font-bold">🎮 Drill</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            href="/practice"
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-ai-soft via-ai to-ai-deep p-6 text-white shadow-lift transition-all duration-200 hover:-translate-y-1 active:scale-[0.985] sm:col-span-2"
          >
            <span
              aria-hidden
              className="jp pointer-events-none absolute -right-4 -top-6 select-none font-display text-[8rem] leading-none text-white/10"
            >
              練
            </span>
            <div className="relative">
              <p className="jp font-display text-2xl font-bold">れんしゅう</p>
              <p className="mt-1 font-display text-lg font-bold">Mixed practice</p>
              <p className="mt-2 max-w-sm text-sm text-white/85">
                Multiple-choice weighted toward whatever you keep getting wrong. Answer
                with the number keys, build a streak, and stamp a seal on every win.
              </p>
            </div>
            <span className="relative mt-6 inline-flex items-center gap-1 text-sm font-bold">
              Start a session
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>

          <div className="card flex flex-col p-6">
            <p className="eyebrow">Recent sessions</p>
            {ready && sessions.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {sessions.slice(0, 5).map((s, i) => {
                  const pct = Math.round((s.score / s.total) * 100);
                  return (
                    <li key={i} className="flex items-center justify-between text-sm">
                      <span className="capitalize text-sumi-soft">
                        {s.mode.replace("-", " ")}
                      </span>
                      <span
                        className={`pill tabular-nums ${
                          pct >= 80
                            ? "bg-wakakusa-wash text-wakakusa"
                            : pct >= 50
                              ? "bg-yamabuki-wash text-yamabuki"
                              : "bg-shu-wash text-shu"
                        }`}
                      >
                        {s.score}/{s.total}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-sumi-faint">
                No sessions yet — your wins will show up here. 🌱
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
