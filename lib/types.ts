export type ItemType = "hiragana" | "vocab" | "grammar";

export interface Kana {
  kana: string;
  romaji: string;
  /** Group used for the chart layout: a, ka, sa ... and 'dakuten' etc. */
  row: string;
  kind: "gojuon" | "dakuten" | "handakuten" | "yoon" | "special";
}

export interface VocabEntry {
  key: string;
  kana: string; // primary spelling used in Genki L1 (mostly kana)
  kanji?: string; // kanji form where relevant, for reference
  romaji: string;
  english: string;
  category: VocabCategory;
  note?: string;
}

export type VocabCategory =
  | "greetings"
  | "people"
  | "occupations"
  | "majors"
  | "family"
  | "school"
  | "nationality"
  | "time"
  | "question"
  | "numbers"
  | "expressions";

export interface ExampleSentence {
  jp: string; // full sentence in kana/kanji
  romaji: string;
  en: string;
  /** Optional highlighted fragment to draw the eye to the pattern. */
  focus?: string;
}

export interface GrammarPoint {
  key: string;
  order: number;
  title: string; // e.g. "X は Y です"
  subtitle: string; // short English gloss
  summary: string; // 2–4 sentence plain-English explanation
  bullets: string[]; // key rules to remember
  examples: ExampleSentence[];
  /** Fill-in-the-blank / build-a-sentence drills tied to this point. */
  drills: GrammarDrill[];
}

export interface GrammarDrill {
  prompt: string; // English or a cue
  /** The sentence with a blank marked as ___ */
  sentence: string;
  answer: string; // the missing piece
  accept?: string[]; // alternative accepted answers (romaji, variants)
  explain?: string;
}

export interface QuizItem {
  id: string;
  itemType: ItemType;
  itemKey: string;
  question: string;
  questionSub?: string; // romaji or hint under the question
  choices: string[];
  answer: string; // must be one of choices
  prompt: string; // e.g. "What does this mean?"
}
