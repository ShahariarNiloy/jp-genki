"use client";

import { create } from "zustand";
import type { ItemType } from "./types";
import { applyResult, emptyProgress, type ProgressState } from "./srs";
import { getUserId } from "./user";

const LS_KEY = "genki-l1-progress";

type ProgressMap = Record<string, ProgressState>;

interface Store {
  ready: boolean;
  userId: string;
  progress: ProgressMap; // keyed by `${type}:${itemKey}`
  sessions: { mode: string; score: number; total: number; at: number }[];
  init: () => Promise<void>;
  get: (type: ItemType, key: string) => ProgressState | undefined;
  record: (type: ItemType, key: string, correct: boolean) => void;
  saveSession: (mode: string, score: number, total: number) => void;
  reset: () => void;
}

function k(type: ItemType, key: string) {
  return `${type}:${key}`;
}

function loadLocal(): { progress: ProgressMap; sessions: Store["sessions"] } {
  if (typeof window === "undefined") return { progress: {}, sessions: [] };
  try {
    const raw = window.localStorage.getItem(LS_KEY);
    if (!raw) return { progress: {}, sessions: [] };
    const parsed = JSON.parse(raw);
    return { progress: parsed.progress ?? {}, sessions: parsed.sessions ?? [] };
  } catch {
    return { progress: {}, sessions: [] };
  }
}

function persistLocal(progress: ProgressMap, sessions: Store["sessions"]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LS_KEY, JSON.stringify({ progress, sessions }));
  } catch {
    /* storage full or blocked — non-fatal */
  }
}

export const useStore = create<Store>((set, get) => ({
  ready: false,
  userId: "server",
  progress: {},
  sessions: [],

  init: async () => {
    if (get().ready) return;
    const userId = getUserId();
    const local = loadLocal();
    set({ userId, ...local, ready: true });

    // Best-effort hydrate from the server; local wins if server is empty.
    try {
      const res = await fetch(`/api/progress?userId=${encodeURIComponent(userId)}`);
      if (res.ok) {
        const data = (await res.json()) as { progress?: ProgressMap };
        if (data.progress && Object.keys(data.progress).length) {
          const merged = { ...data.progress, ...get().progress };
          set({ progress: merged });
          persistLocal(merged, get().sessions);
        }
      }
    } catch {
      /* offline or no DB — local only */
    }
  },

  get: (type, key) => get().progress[k(type, key)],

  record: (type, key, correct) => {
    const id = k(type, key);
    const current = get().progress[id] ?? emptyProgress();
    const next = applyResult(current, correct);
    const progress = { ...get().progress, [id]: next };
    set({ progress });
    persistLocal(progress, get().sessions);

    // Fire-and-forget server sync.
    void fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: get().userId,
        itemType: type,
        itemKey: key,
        correct: next.correct,
        incorrect: next.incorrect,
        box: next.box,
      }),
    }).catch(() => {});
  },

  saveSession: (mode, score, total) => {
    const sessions = [{ mode, score, total, at: Date.now() }, ...get().sessions].slice(0, 50);
    set({ sessions });
    persistLocal(get().progress, sessions);
    void fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId: get().userId, session: { mode, score, total } }),
    }).catch(() => {});
  },

  reset: () => {
    set({ progress: {}, sessions: [] });
    persistLocal({}, []);
  },
}));
