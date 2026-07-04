"use client";

import { useStore } from "@/lib/store";
import { allKana } from "@/data/hiragana";
import { vocabulary } from "@/data/vocabulary";
import { grammarPoints } from "@/data/grammar";
import { isMastered } from "@/lib/srs";

export interface Stat {
  done: number;
  total: number;
}

export interface Mastery {
  hiragana: Stat;
  vocab: Stat;
  grammar: Stat;
  overall: Stat;
}

/** Live mastery counts for each module, derived from the SRS progress map. */
export function useMastery(): Mastery {
  const progress = useStore((s) => s.progress);
  const count = (type: string, keys: string[]) =>
    keys.filter((key) => isMastered(progress[`${type}:${key}`])).length;

  const hiragana = {
    done: count("hiragana", allKana.map((k) => k.kana)),
    total: allKana.length,
  };
  const vocab = {
    done: count("vocab", vocabulary.map((v) => v.key)),
    total: vocabulary.length,
  };
  const grammar = {
    done: count("grammar", grammarPoints.map((g) => g.key)),
    total: grammarPoints.length,
  };
  const overall = {
    done: hiragana.done + vocab.done + grammar.done,
    total: hiragana.total + vocab.total + grammar.total,
  };

  return { hiragana, vocab, grammar, overall };
}
