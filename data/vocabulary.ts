import type { VocabEntry } from "@/lib/types";

/**
 * Vocabulary for Genki I (3rd ed.) Lesson 1, plus the あいさつ greetings section
 * that precedes it. Spellings follow the textbook (mostly kana at this stage),
 * with kanji shown for reference where the book introduces it.
 */
export const vocabulary: VocabEntry[] = [
  // ── Greetings (あいさつ) ──────────────────────────────────────────────
  { key: "ohayou", kana: "おはよう", romaji: "ohayō", english: "Good morning (casual)", category: "greetings" },
  { key: "ohayou-gozaimasu", kana: "おはようございます", romaji: "ohayō gozaimasu", english: "Good morning (polite)", category: "greetings" },
  { key: "konnichiwa", kana: "こんにちは", romaji: "konnichiwa", english: "Good afternoon / Hello", category: "greetings" },
  { key: "konbanwa", kana: "こんばんは", romaji: "konbanwa", english: "Good evening", category: "greetings" },
  { key: "sayounara", kana: "さようなら", romaji: "sayōnara", english: "Good-bye", category: "greetings" },
  { key: "oyasuminasai", kana: "おやすみなさい", romaji: "oyasuminasai", english: "Good night", category: "greetings" },
  { key: "arigatou", kana: "ありがとう", romaji: "arigatō", english: "Thank you (casual)", category: "greetings" },
  { key: "arigatou-gozaimasu", kana: "ありがとうございます", romaji: "arigatō gozaimasu", english: "Thank you (polite)", category: "greetings" },
  { key: "sumimasen", kana: "すみません", romaji: "sumimasen", english: "Excuse me / I'm sorry", category: "greetings" },
  { key: "iie", kana: "いいえ", romaji: "iie", english: "No / Not at all", category: "greetings" },
  { key: "ittekimasu", kana: "いってきます", romaji: "ittekimasu", english: "I'll go and come back", category: "greetings" },
  { key: "itterasshai", kana: "いってらっしゃい", romaji: "itterasshai", english: "Please go and come back", category: "greetings" },
  { key: "tadaima", kana: "ただいま", romaji: "tadaima", english: "I'm home / I'm back", category: "greetings" },
  { key: "okaerinasai", kana: "おかえりなさい", romaji: "okaerinasai", english: "Welcome home / back", category: "greetings" },
  { key: "itadakimasu", kana: "いただきます", romaji: "itadakimasu", english: "Thank you for the meal (before eating)", category: "greetings" },
  { key: "gochisousama", kana: "ごちそうさまでした", romaji: "gochisōsama deshita", english: "Thank you for the meal (after eating)", category: "greetings" },
  { key: "hajimemashite", kana: "はじめまして", romaji: "hajimemashite", english: "How do you do", category: "greetings" },
  { key: "yoroshiku", kana: "よろしくおねがいします", romaji: "yoroshiku onegaishimasu", english: "Nice to meet you", category: "greetings" },

  // ── People (ひと) ──────────────────────────────────────────────────────
  { key: "watashi", kana: "わたし", kanji: "私", romaji: "watashi", english: "I", category: "people" },
  { key: "tomodachi", kana: "ともだち", romaji: "tomodachi", english: "friend", category: "people" },
  { key: "san", kana: "〜さん", romaji: "~san", english: "Mr./Ms. ... (added to a name)", category: "people" },
  { key: "sensei", kana: "せんせい", kanji: "先生", romaji: "sensei", english: "teacher; Professor ...", category: "people" },
  { key: "gakusei", kana: "がくせい", kanji: "学生", romaji: "gakusei", english: "student", category: "people" },
  { key: "anata", kana: "あなた", romaji: "anata", english: "you (used sparingly)", category: "people" },

  // ── Occupations (しごと) ───────────────────────────────────────────────
  { key: "kaishain", kana: "かいしゃいん", romaji: "kaishain", english: "office worker", category: "occupations" },
  { key: "koukousei", kana: "こうこうせい", romaji: "kōkōsei", english: "high school student", category: "occupations" },
  { key: "daigakusei", kana: "だいがくせい", romaji: "daigakusei", english: "college student", category: "occupations" },
  { key: "daigakuinsei", kana: "だいがくいんせい", romaji: "daigakuinsei", english: "graduate student", category: "occupations" },
  { key: "shufu", kana: "しゅふ", romaji: "shufu", english: "housewife / homemaker", category: "occupations" },
  { key: "bengoshi", kana: "べんごし", romaji: "bengoshi", english: "lawyer", category: "occupations" },
  { key: "isha", kana: "いしゃ", romaji: "isha", english: "doctor", category: "occupations" },
  { key: "ryuugakusei", kana: "りゅうがくせい", romaji: "ryūgakusei", english: "international / exchange student", category: "occupations" },

  // ── Majors (せんこう) ──────────────────────────────────────────────────
  { key: "asia-kenkyuu", kana: "アジアけんきゅう", romaji: "ajia kenkyū", english: "Asian studies", category: "majors" },
  { key: "keizai", kana: "けいざい", romaji: "keizai", english: "economics", category: "majors" },
  { key: "kokusai-kankei", kana: "こくさいかんけい", romaji: "kokusai kankei", english: "international relations", category: "majors" },
  { key: "conpyuutaa", kana: "コンピューター", romaji: "konpyūtā", english: "computer", category: "majors" },
  { key: "seiji", kana: "せいじ", romaji: "seiji", english: "politics", category: "majors" },
  { key: "business", kana: "ビジネス", romaji: "bijinesu", english: "business", category: "majors" },
  { key: "bungaku", kana: "ぶんがく", romaji: "bungaku", english: "literature", category: "majors" },
  { key: "rekishi", kana: "れきし", romaji: "rekishi", english: "history", category: "majors" },
  { key: "eigo", kana: "えいご", romaji: "eigo", english: "English (language)", category: "majors" },
  { key: "nihongo", kana: "にほんご", kanji: "日本語", romaji: "nihongo", english: "Japanese language", category: "majors" },

  // ── Family (かぞく) ────────────────────────────────────────────────────
  { key: "okaasan", kana: "おかあさん", romaji: "okāsan", english: "mother", category: "family" },
  { key: "otousan", kana: "おとうさん", romaji: "otōsan", english: "father", category: "family" },
  { key: "oneesan", kana: "おねえさん", romaji: "onēsan", english: "older sister", category: "family" },
  { key: "oniisan", kana: "おにいさん", romaji: "oniisan", english: "older brother", category: "family" },

  // ── Nationality & country (くに) ──────────────────────────────────────
  { key: "nihon", kana: "にほん", kanji: "日本", romaji: "nihon", english: "Japan", category: "nationality" },
  { key: "nihonjin", kana: "にほんじん", kanji: "日本人", romaji: "nihonjin", english: "Japanese person", category: "nationality" },
  { key: "amerika", kana: "アメリカ", romaji: "amerika", english: "USA", category: "nationality" },
  { key: "amerikajin", kana: "アメリカじん", romaji: "amerikajin", english: "American person", category: "nationality" },
  { key: "igirisu", kana: "イギリス", romaji: "igirisu", english: "Britain", category: "nationality" },
  { key: "oosutoraria", kana: "オーストラリア", romaji: "ōsutoraria", english: "Australia", category: "nationality" },
  { key: "kankoku", kana: "かんこく", kanji: "韓国", romaji: "kankoku", english: "Korea", category: "nationality" },
  { key: "kankokujin", kana: "かんこくじん", romaji: "kankokujin", english: "Korean person", category: "nationality" },
  { key: "chuugoku", kana: "ちゅうごく", kanji: "中国", romaji: "chūgoku", english: "China", category: "nationality" },
  { key: "sweden", kana: "スウェーデン", romaji: "suwēden", english: "Sweden", category: "nationality" },
  { key: "jin", kana: "〜じん", kanji: "〜人", romaji: "~jin", english: "...people (suffix for nationality)", category: "nationality" },
  { key: "go", kana: "〜ご", kanji: "〜語", romaji: "~go", english: "...language (suffix)", category: "nationality" },

  // ── School & year (がっこう・がくねん) ────────────────────────────────
  { key: "daigaku", kana: "だいがく", kanji: "大学", romaji: "daigaku", english: "college / university", category: "school" },
  { key: "koukou", kana: "こうこう", romaji: "kōkō", english: "high school", category: "school" },
  { key: "ichinensei", kana: "いちねんせい", romaji: "ichinensei", english: "first-year student", category: "school" },
  { key: "yonensei", kana: "よねんせい", romaji: "yonensei", english: "fourth-year student", category: "school" },
  { key: "senmon", kana: "せんもん", kanji: "専門", romaji: "senmon", english: "major", category: "school" },

  // ── Time (とき) ───────────────────────────────────────────────────────
  { key: "ima", kana: "いま", kanji: "今", romaji: "ima", english: "now", category: "time" },
  { key: "ji", kana: "〜じ", kanji: "〜時", romaji: "~ji", english: "... o'clock", category: "time" },
  { key: "han", kana: "はん", kanji: "半", romaji: "han", english: "half (past)", category: "time" },
  { key: "gozen", kana: "ごぜん", kanji: "午前", romaji: "gozen", english: "A.M.", category: "time" },
  { key: "gogo", kana: "ごご", kanji: "午後", romaji: "gogo", english: "P.M.", category: "time" },

  // ── Age & counting suffixes ──────────────────────────────────────────
  { key: "sai", kana: "〜さい", kanji: "〜歳", romaji: "~sai", english: "... years old", category: "numbers" },
  { key: "hatachi", kana: "はたち", romaji: "hatachi", english: "20 years old (special reading)", category: "numbers" },
  { key: "denwa", kana: "でんわ", kanji: "電話", romaji: "denwa", english: "telephone", category: "numbers" },
  { key: "bangou", kana: "ばんごう", kanji: "番号", romaji: "bangō", english: "number", category: "numbers" },
  { key: "namae", kana: "なまえ", kanji: "名前", romaji: "namae", english: "name", category: "expressions" },

  // ── Question words (ぎもんし) ─────────────────────────────────────────
  { key: "nan", kana: "なん / なに", kanji: "何", romaji: "nan / nani", english: "what", category: "question" },
  { key: "dare", kana: "だれ", romaji: "dare", english: "who", category: "question" },
  { key: "nansai", kana: "なんさい", romaji: "nansai", english: "how old", category: "question" },
  { key: "oikutsu", kana: "おいくつ", romaji: "oikutsu", english: "how old (polite)", category: "question" },

  // ── Useful expressions ───────────────────────────────────────────────
  { key: "ano", kana: "あの〜", romaji: "anō", english: "um... (hesitation)", category: "expressions" },
  { key: "sou-desu", kana: "そうです", romaji: "sō desu", english: "That's right.", category: "expressions" },
  { key: "hai", kana: "はい", romaji: "hai", english: "yes", category: "expressions" },
];

/** Numbers 0–20 and the tens up to 100, as taught in Lesson 1. */
export const numbers: { value: number; kana: string; romaji: string; alt?: string }[] = [
  { value: 0, kana: "ゼロ / れい", romaji: "zero / rei" },
  { value: 1, kana: "いち", romaji: "ichi" },
  { value: 2, kana: "に", romaji: "ni" },
  { value: 3, kana: "さん", romaji: "san" },
  { value: 4, kana: "よん / し", romaji: "yon / shi" },
  { value: 5, kana: "ご", romaji: "go" },
  { value: 6, kana: "ろく", romaji: "roku" },
  { value: 7, kana: "なな / しち", romaji: "nana / shichi" },
  { value: 8, kana: "はち", romaji: "hachi" },
  { value: 9, kana: "きゅう / く", romaji: "kyū / ku" },
  { value: 10, kana: "じゅう", romaji: "jū" },
  { value: 11, kana: "じゅういち", romaji: "jū-ichi" },
  { value: 12, kana: "じゅうに", romaji: "jū-ni" },
  { value: 13, kana: "じゅうさん", romaji: "jū-san" },
  { value: 14, kana: "じゅうよん", romaji: "jū-yon" },
  { value: 15, kana: "じゅうご", romaji: "jū-go" },
  { value: 16, kana: "じゅうろく", romaji: "jū-roku" },
  { value: 17, kana: "じゅうなな", romaji: "jū-nana" },
  { value: 18, kana: "じゅうはち", romaji: "jū-hachi" },
  { value: 19, kana: "じゅうきゅう", romaji: "jū-kyū" },
  { value: 20, kana: "にじゅう", romaji: "ni-jū" },
  { value: 30, kana: "さんじゅう", romaji: "san-jū" },
  { value: 40, kana: "よんじゅう", romaji: "yon-jū" },
  { value: 50, kana: "ごじゅう", romaji: "go-jū" },
  { value: 60, kana: "ろくじゅう", romaji: "roku-jū" },
  { value: 70, kana: "ななじゅう", romaji: "nana-jū" },
  { value: 80, kana: "はちじゅう", romaji: "hachi-jū" },
  { value: 90, kana: "きゅうじゅう", romaji: "kyū-jū" },
  { value: 100, kana: "ひゃく", romaji: "hyaku" },
];

export const vocabCategories: { id: string; label: string; jp: string }[] = [
  { id: "greetings", label: "Greetings", jp: "あいさつ" },
  { id: "people", label: "People", jp: "ひと" },
  { id: "occupations", label: "Occupations", jp: "しごと" },
  { id: "majors", label: "Majors", jp: "せんこう" },
  { id: "family", label: "Family", jp: "かぞく" },
  { id: "nationality", label: "Nationality", jp: "こくせき" },
  { id: "school", label: "School & Year", jp: "がっこう" },
  { id: "time", label: "Time", jp: "とき" },
  { id: "numbers", label: "Numbers & Age", jp: "すうじ" },
  { id: "question", label: "Question words", jp: "ぎもんし" },
  { id: "expressions", label: "Expressions", jp: "ひょうげん" },
];
