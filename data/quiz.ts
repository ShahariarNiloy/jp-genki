import type { QuizItem, ItemType } from "@/lib/types";
import { allKana } from "./hiragana";
import { vocabulary } from "./vocabulary";
import { grammarPoints } from "./grammar";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function distractors<T>(pool: T[], exclude: T, n: number): T[] {
  return shuffle(pool.filter((x) => x !== exclude)).slice(0, n);
}

/** Kana → romaji recognition. */
export function hiraganaQuiz(): QuizItem[] {
  return allKana.map((k) => {
    const wrong = distractors(
      allKana.map((x) => x.romaji),
      k.romaji,
      3,
    );
    return {
      id: `hira-${k.kana}`,
      itemType: "hiragana" as ItemType,
      itemKey: k.kana,
      prompt: "Which sound is this?",
      question: k.kana,
      choices: shuffle([k.romaji, ...wrong]),
      answer: k.romaji,
    };
  });
}

/** Vocab → English meaning. */
export function vocabQuiz(): QuizItem[] {
  const meanings = vocabulary.map((v) => v.english);
  return vocabulary.map((v) => {
    const wrong = distractors(meanings, v.english, 3);
    return {
      id: `vocab-${v.key}`,
      itemType: "vocab" as ItemType,
      itemKey: v.key,
      prompt: "What does this mean?",
      question: v.kana,
      questionSub: v.romaji,
      choices: shuffle([v.english, ...wrong]),
      answer: v.english,
    };
  });
}

/** English → Japanese production (recognition of the kana form). */
export function vocabReverseQuiz(): QuizItem[] {
  const forms = vocabulary.map((v) => v.kana);
  return vocabulary.map((v) => {
    const wrong = distractors(forms, v.kana, 3);
    return {
      id: `vocabr-${v.key}`,
      itemType: "vocab" as ItemType,
      itemKey: v.key,
      prompt: "Which word means this?",
      question: v.english,
      choices: shuffle([v.kana, ...wrong]),
      answer: v.kana,
    };
  });
}

/** Grammar drills → choose the missing particle / word. */
export function grammarQuiz(): QuizItem[] {
  const items: QuizItem[] = [];
  const particlePool = ["は", "の", "か", "です", "なん", "だれ", "さい", "はん"];
  for (const gp of grammarPoints) {
    for (const d of gp.drills) {
      const wrong = distractors(
        particlePool.filter((p) => p !== d.answer),
        "",
        3,
      );
      items.push({
        id: `gram-${gp.key}-${d.sentence}`,
        itemType: "grammar" as ItemType,
        itemKey: gp.key,
        prompt: d.prompt,
        question: d.sentence.replace("___", "＿＿"),
        choices: shuffle([d.answer, ...wrong]).slice(0, 4),
        answer: d.answer,
      });
    }
  }
  return items;
}

export function allQuizItems(): QuizItem[] {
  return [
    ...hiraganaQuiz(),
    ...vocabQuiz(),
    ...vocabReverseQuiz(),
    ...grammarQuiz(),
  ];
}

export const quizModes: {
  id: string;
  label: string;
  jp: string;
  desc: string;
  build: () => QuizItem[];
}[] = [
  {
    id: "hiragana",
    label: "Hiragana",
    jp: "ひらがな",
    desc: "Read each character and pick its sound.",
    build: hiraganaQuiz,
  },
  {
    id: "vocab",
    label: "Vocabulary",
    jp: "たんご",
    desc: "Japanese word → English meaning.",
    build: vocabQuiz,
  },
  {
    id: "vocab-reverse",
    label: "Recall",
    jp: "おもいだし",
    desc: "English → the Japanese word.",
    build: vocabReverseQuiz,
  },
  {
    id: "grammar",
    label: "Grammar",
    jp: "ぶんぽう",
    desc: "Fill the missing particle or word.",
    build: grammarQuiz,
  },
  {
    id: "mixed",
    label: "Mixed review",
    jp: "そうふくしゅう",
    desc: "Everything from Lesson 1, weighted to your weak spots.",
    build: allQuizItems,
  },
];
