import type { ItemType } from "./types";

export interface ProgressState {
  correct: number;
  incorrect: number;
  box: number; // 0..5, higher = more confident
  lastSeen: number;
}

export const MAX_BOX = 5;

export function emptyProgress(): ProgressState {
  return { correct: 0, incorrect: 0, box: 0, lastSeen: 0 };
}

/** Update a single item's box after an answer (Leitner: right promotes, wrong resets low). */
export function applyResult(p: ProgressState, correct: boolean): ProgressState {
  if (correct) {
    return {
      correct: p.correct + 1,
      incorrect: p.incorrect,
      box: Math.min(MAX_BOX, p.box + 1),
      lastSeen: Date.now(),
    };
  }
  return {
    correct: p.correct,
    incorrect: p.incorrect + 1,
    box: Math.max(0, Math.floor(p.box / 2)),
    lastSeen: Date.now(),
  };
}

/** An item is "mastered" once it reaches the top box. */
export function isMastered(p: ProgressState | undefined): boolean {
  return !!p && p.box >= MAX_BOX;
}

/**
 * Weight used when sampling items for a practice session. Lower boxes and
 * never-seen items get sampled more often, so weak spots resurface.
 */
export function sampleWeight(p: ProgressState | undefined): number {
  if (!p || p.lastSeen === 0) return 6; // brand new — prioritise
  return MAX_BOX + 1 - p.box; // box 0 → 6, box 5 → 1
}

export function progressKey(userId: string, type: ItemType, itemKey: string): string {
  return `${userId}:${type}:${itemKey}`;
}

/** Weighted random pick without replacement. */
export function weightedSample<T>(
  items: T[],
  weightOf: (t: T) => number,
  count: number,
): T[] {
  const pool = items.map((item) => ({ item, w: Math.max(0.0001, weightOf(item)) }));
  const picked: T[] = [];
  const n = Math.min(count, pool.length);
  for (let i = 0; i < n; i++) {
    const total = pool.reduce((s, e) => s + e.w, 0);
    let r = Math.random() * total;
    let idx = 0;
    for (let j = 0; j < pool.length; j++) {
      r -= pool[j].w;
      if (r <= 0) {
        idx = j;
        break;
      }
    }
    picked.push(pool[idx].item);
    pool.splice(idx, 1);
  }
  return picked;
}
