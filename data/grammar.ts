import type { GrammarPoint } from "@/lib/types";

/**
 * Genki I (3rd ed.) Lesson 1 grammar. The textbook presents three core points —
 * XはYです, question sentences, and noun₁の noun₂ — which are then applied to
 * self-introductions, age, time, and phone numbers. Examples use only Lesson 1
 * vocabulary and characters from the dialogues.
 */
export const grammarPoints: GrammarPoint[] = [
  {
    key: "x-wa-y-desu",
    order: 1,
    title: "X は Y です",
    subtitle: "X is Y",
    summary:
      "This is the basic Japanese sentence. は (read “wa” here) marks the topic — the thing you are talking about — and です means “is/am/are.” Japanese has no word for “a” or “the,” and です stays the same for I, you, he, she, and they.",
    bullets: [
      "は as a topic particle is pronounced wa, though it is written with the ha character.",
      "です is polite and does not change with the subject: student, teacher, or country all take です.",
      "Once the topic is obvious, drop it. わたしは can disappear when you are clearly talking about yourself.",
      "Word order is topic first, then the rest, then です at the very end.",
    ],
    examples: [
      { jp: "わたしは がくせいです。", romaji: "Watashi wa gakusei desu.", en: "I am a student.", focus: "は … です" },
      { jp: "たけしさんは にほんじんです。", romaji: "Takeshi-san wa nihonjin desu.", en: "Takeshi is Japanese.", focus: "は … です" },
      { jp: "メアリーさんは アメリカじんです。", romaji: "Mearii-san wa amerikajin desu.", en: "Mary is American." },
      { jp: "やまとさんは せんせいです。", romaji: "Yamato-san wa sensei desu.", en: "Mr. Yamato is a teacher." },
      { jp: "わたしは だいがくせいです。", romaji: "Watashi wa daigakusei desu.", en: "I am a college student." },
      { jp: "せんこうは けいざいです。", romaji: "Senkō wa keizai desu.", en: "My major is economics." },
      { jp: "(わたしは) にねんせいです。", romaji: "(Watashi wa) ninensei desu.", en: "I'm a second-year student.", focus: "dropped topic" },
      { jp: "やましたせんせいは にほんじんです。", romaji: "Yamashita-sensei wa nihonjin desu.", en: "Professor Yamashita is Japanese." },
    ],
    drills: [
      { prompt: "I am a student.", sentence: "わたしは がくせい___。", answer: "です", accept: ["desu"], explain: "です finishes a polite statement." },
      { prompt: "Which particle marks the topic “わたし”?", sentence: "わたし___ がくせいです。", answer: "は", accept: ["wa", "ha"], explain: "は marks the topic and is read “wa.”" },
      { prompt: "Mary is American.", sentence: "メアリーさんは ___です。", answer: "アメリカじん", accept: ["amerikajin", "アメリカ人"], explain: "nationality + じん = a person of that country." },
      { prompt: "My major is history.", sentence: "せんこうは ___です。", answer: "れきし", accept: ["rekishi"] },
    ],
  },
  {
    key: "question-sentences",
    order: 2,
    title: "Question sentences",
    subtitle: "…ですか",
    summary:
      "To turn a statement into a question, add か to the end. There is no need to change word order. For a yes/no question, answer with はい (yes) or いいえ (no). To ask for information, put a question word like なん (what) or だれ (who) where the answer would go.",
    bullets: [
      "Statement + か = question. がくせいです → がくせいですか (Are you a student?).",
      "か already signals a question, so a question mark is optional in Japanese.",
      "Yes/no answers: はい、そうです (Yes, that's right) / いいえ (No).",
      "Question words sit in the slot where the missing information belongs, then か closes the sentence.",
    ],
    examples: [
      { jp: "がくせいですか。", romaji: "Gakusei desu ka.", en: "Are you a student?", focus: "か" },
      { jp: "りゅうがくせいですか。", romaji: "Ryūgakusei desu ka.", en: "Are you an exchange student?" },
      { jp: "はい、そうです。", romaji: "Hai, sō desu.", en: "Yes, that's right.", focus: "はい" },
      { jp: "いいえ、がくせいです。", romaji: "Iie, gakusei desu.", en: "No, I'm a student." },
      { jp: "メアリーさんは アメリカじんですか。", romaji: "Mearii-san wa amerikajin desu ka.", en: "Is Mary American?" },
      { jp: "せんこうは なんですか。", romaji: "Senkō wa nan desu ka.", en: "What is your major?", focus: "なん" },
      { jp: "あのひとは だれですか。", romaji: "Ano hito wa dare desu ka.", en: "Who is that person?", focus: "だれ" },
      { jp: "でんわばんごうは なんですか。", romaji: "Denwa bangō wa nan desu ka.", en: "What is your phone number?" },
      { jp: "いま なんじですか。", romaji: "Ima nan-ji desu ka.", en: "What time is it now?", focus: "なんじ" },
      { jp: "なんさいですか。", romaji: "Nansai desu ka.", en: "How old are you?" },
    ],
    drills: [
      { prompt: "Make it a question: “がくせいです”", sentence: "がくせいです___。", answer: "か", accept: ["ka"], explain: "か at the end makes any statement a question." },
      { prompt: "What is your major? (fill the question word)", sentence: "せんこうは ___ですか。", answer: "なん", accept: ["nan", "何"], explain: "なん = what, placed where the answer would go." },
      { prompt: "Who is that person?", sentence: "あのひとは ___ですか。", answer: "だれ", accept: ["dare"], explain: "だれ = who." },
      { prompt: "Answer yes: “Are you a student?”", sentence: "___、そうです。", answer: "はい", accept: ["hai"] },
    ],
  },
  {
    key: "noun-no-noun",
    order: 3,
    title: "noun₁ の noun₂",
    subtitle: "connecting two nouns",
    summary:
      "の links two nouns so the first one describes the second. It often shows possession (Takeshi's phone number) but also affiliation or type (a teacher of the university, a student of Japanese). The order is owner/describer first, then の, then the main noun.",
    bullets: [
      "noun₁ の noun₂ → “noun₂ that belongs to / relates to noun₁.”",
      "The main thing you are talking about is the SECOND noun.",
      "わたしの なまえ = my name; だいがくの せんせい = a college teacher.",
      "You can chain them: わたしの だいがくの せんせい = the teacher at my college.",
    ],
    examples: [
      { jp: "わたしの なまえは メアリーです。", romaji: "Watashi no namae wa Mearii desu.", en: "My name is Mary.", focus: "わたしの" },
      { jp: "たけしさんの でんわばんごう", romaji: "Takeshi-san no denwa bangō", en: "Takeshi's phone number", focus: "の" },
      { jp: "だいがくの せんせい", romaji: "daigaku no sensei", en: "a college teacher / professor" },
      { jp: "にほんごの がくせい", romaji: "nihongo no gakusei", en: "a student of Japanese" },
      { jp: "わたしの ともだち", romaji: "watashi no tomodachi", en: "my friend" },
      { jp: "たけしさんは にほんの だいがくの がくせいです。", romaji: "Takeshi-san wa nihon no daigaku no gakusei desu.", en: "Takeshi is a student at a Japanese university.", focus: "chained の" },
      { jp: "せんこうは にほんごですか。", romaji: "Senkō wa nihongo desu ka.", en: "Is your major Japanese?" },
    ],
    drills: [
      { prompt: "my name", sentence: "わたし___ なまえ", answer: "の", accept: ["no"], explain: "の links わたし to なまえ (the name that is mine)." },
      { prompt: "a college teacher", sentence: "だいがく___ せんせい", answer: "の", accept: ["no"] },
      { prompt: "Takeshi's friend", sentence: "たけしさん___ ともだち", answer: "の", accept: ["no"] },
      { prompt: "My name is Mary.", sentence: "わたしの ___は メアリーです。", answer: "なまえ", accept: ["namae", "名前"], explain: "なまえ = name." },
    ],
  },
  {
    key: "self-intro",
    order: 4,
    title: "Putting it together: self-introduction",
    subtitle: "はじめまして",
    summary:
      "Lesson 1's dialogue is a first meeting. A natural self-introduction stacks the patterns above: greet, give your name, say where you're from or what you study, and close politely. This is the single most useful thing to be able to say by heart.",
    bullets: [
      "Open with はじめまして (How do you do).",
      "Give your name with わたしの なまえは ___ です or just ___ です.",
      "Add nationality, school year, or major using X は Y です.",
      "Close with どうぞ よろしく おねがいします (Nice to meet you).",
    ],
    examples: [
      { jp: "はじめまして。", romaji: "Hajimemashite.", en: "How do you do." },
      { jp: "わたしは メアリーです。", romaji: "Watashi wa Mearii desu.", en: "I am Mary." },
      { jp: "アメリカから きました。", romaji: "Amerika kara kimashita.", en: "I'm from America.", focus: "から きました" },
      { jp: "アリゾナだいがくの がくせいです。", romaji: "Arizona daigaku no gakusei desu.", en: "I'm a student at the University of Arizona." },
      { jp: "せんこうは にほんごです。", romaji: "Senkō wa nihongo desu.", en: "My major is Japanese." },
      { jp: "どうぞ よろしく おねがいします。", romaji: "Dōzo yoroshiku onegaishimasu.", en: "Nice to meet you." },
    ],
    drills: [
      { prompt: "How do you do (opening line)", sentence: "___。", answer: "はじめまして", accept: ["hajimemashite"] },
      { prompt: "I am Mary.", sentence: "わたしは メアリー___。", answer: "です", accept: ["desu"] },
      { prompt: "Close a first meeting politely.", sentence: "どうぞ ___ おねがいします。", answer: "よろしく", accept: ["yoroshiku"] },
    ],
  },
  {
    key: "age-time-numbers",
    order: 5,
    title: "Age, time & numbers",
    subtitle: "〜さい・〜じ",
    summary:
      "Numbers combine with counters to state age (〜さい) and time (〜じ, plus はん for half past). These are just X は Y です sentences where Y is a number phrase. Watch the special readings: 20 years old is はたち, and some readings shift (よじ, しちじ, くじ).",
    bullets: [
      "Age: number + さい. 19 → じゅうきゅうさい. 20 → はたち (irregular).",
      "Time: number + じ. Half past adds はん: にじはん = 2:30.",
      "A.M./P.M.: ごぜん (morning) / ごご (afternoon) come before the time.",
      "Phone numbers are read digit by digit, using の for the dash: 3 の 1234.",
    ],
    examples: [
      { jp: "わたしは じゅうきゅうさいです。", romaji: "Watashi wa jūkyū-sai desu.", en: "I am nineteen years old." },
      { jp: "たけしさんは にじゅうにさいです。", romaji: "Takeshi-san wa nijūni-sai desu.", en: "Takeshi is twenty-two." },
      { jp: "メアリーさんは はたちです。", romaji: "Mearii-san wa hatachi desu.", en: "Mary is twenty.", focus: "はたち" },
      { jp: "いま よじです。", romaji: "Ima yo-ji desu.", en: "It is four o'clock now.", focus: "よじ" },
      { jp: "いま しちじはんです。", romaji: "Ima shichi-ji han desu.", en: "It is seven thirty now.", focus: "はん" },
      { jp: "ごぜん くじです。", romaji: "Gozen ku-ji desu.", en: "It is nine a.m." },
      { jp: "でんわばんごうは 090の1234の5678です。", romaji: "Denwa bangō wa zero-kyū-zero no ichi-ni-san-yon no ...", en: "The phone number is 090-1234-5678." },
    ],
    drills: [
      { prompt: "I am twenty years old. (special word)", sentence: "わたしは ___です。", answer: "はたち", accept: ["hatachi"], explain: "20 years old is the irregular はたち, not にじゅっさい." },
      { prompt: "half past (2:30 = にじ__)", sentence: "にじ___です。", answer: "はん", accept: ["han"] },
      { prompt: "years old (counter)", sentence: "じゅうきゅう___", answer: "さい", accept: ["sai", "歳"] },
      { prompt: "a.m. (before the time)", sentence: "___ くじです。", answer: "ごぜん", accept: ["gozen"] },
    ],
  },
];
