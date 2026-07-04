/**
 * Course map. Only Lesson 1 is built out today; the rest are listed so the
 * home page reads like a real course and new chapters can slot in later.
 */
export interface Chapter {
  no: number;
  href: string | null; // null → not built yet
  jp: string; // lesson title in Japanese
  romaji: string;
  title: string; // English title
  blurb: string;
  status: "ready" | "soon";
}

export const chapters: Chapter[] = [
  {
    no: 1,
    href: "/lesson/1",
    jp: "はじめまして",
    romaji: "Hajimemashite",
    title: "New Encounters",
    blurb:
      "Introduce yourself, ask who someone is, read your first hiragana, and use XはYです.",
    status: "ready",
  },
  {
    no: 2,
    href: null,
    jp: "かいもの",
    romaji: "Kaimono",
    title: "Shopping",
    blurb: "Demonstratives これ・それ・あれ, prices, and asking for things.",
    status: "soon",
  },
  {
    no: 3,
    href: null,
    jp: "デートの約束",
    romaji: "Dēto no yakusoku",
    title: "Making a Date",
    blurb: "Verb conjugation, the ます-form, and talking about daily activities.",
    status: "soon",
  },
  {
    no: 4,
    href: null,
    jp: "初めてのデート",
    romaji: "Hajimete no dēto",
    title: "The First Date",
    blurb: "Past tense, existence with あります・います, and telling time.",
    status: "soon",
  },
];

export const chapter1 = chapters[0];
