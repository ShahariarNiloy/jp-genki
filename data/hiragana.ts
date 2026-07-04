import type { Kana } from "@/lib/types";

/**
 * The full hiragana set introduced across Lesson 1's Reading & Writing section.
 * Ordered for a standard gojūon chart, then voiced marks and combinations.
 */
export const gojuon: Kana[] = [
  // a
  { kana: "あ", romaji: "a", row: "a", kind: "gojuon" },
  { kana: "い", romaji: "i", row: "a", kind: "gojuon" },
  { kana: "う", romaji: "u", row: "a", kind: "gojuon" },
  { kana: "え", romaji: "e", row: "a", kind: "gojuon" },
  { kana: "お", romaji: "o", row: "a", kind: "gojuon" },
  // ka
  { kana: "か", romaji: "ka", row: "ka", kind: "gojuon" },
  { kana: "き", romaji: "ki", row: "ka", kind: "gojuon" },
  { kana: "く", romaji: "ku", row: "ka", kind: "gojuon" },
  { kana: "け", romaji: "ke", row: "ka", kind: "gojuon" },
  { kana: "こ", romaji: "ko", row: "ka", kind: "gojuon" },
  // sa
  { kana: "さ", romaji: "sa", row: "sa", kind: "gojuon" },
  { kana: "し", romaji: "shi", row: "sa", kind: "gojuon" },
  { kana: "す", romaji: "su", row: "sa", kind: "gojuon" },
  { kana: "せ", romaji: "se", row: "sa", kind: "gojuon" },
  { kana: "そ", romaji: "so", row: "sa", kind: "gojuon" },
  // ta
  { kana: "た", romaji: "ta", row: "ta", kind: "gojuon" },
  { kana: "ち", romaji: "chi", row: "ta", kind: "gojuon" },
  { kana: "つ", romaji: "tsu", row: "ta", kind: "gojuon" },
  { kana: "て", romaji: "te", row: "ta", kind: "gojuon" },
  { kana: "と", romaji: "to", row: "ta", kind: "gojuon" },
  // na
  { kana: "な", romaji: "na", row: "na", kind: "gojuon" },
  { kana: "に", romaji: "ni", row: "na", kind: "gojuon" },
  { kana: "ぬ", romaji: "nu", row: "na", kind: "gojuon" },
  { kana: "ね", romaji: "ne", row: "na", kind: "gojuon" },
  { kana: "の", romaji: "no", row: "na", kind: "gojuon" },
  // ha
  { kana: "は", romaji: "ha", row: "ha", kind: "gojuon" },
  { kana: "ひ", romaji: "hi", row: "ha", kind: "gojuon" },
  { kana: "ふ", romaji: "fu", row: "ha", kind: "gojuon" },
  { kana: "へ", romaji: "he", row: "ha", kind: "gojuon" },
  { kana: "ほ", romaji: "ho", row: "ha", kind: "gojuon" },
  // ma
  { kana: "ま", romaji: "ma", row: "ma", kind: "gojuon" },
  { kana: "み", romaji: "mi", row: "ma", kind: "gojuon" },
  { kana: "む", romaji: "mu", row: "ma", kind: "gojuon" },
  { kana: "め", romaji: "me", row: "ma", kind: "gojuon" },
  { kana: "も", romaji: "mo", row: "ma", kind: "gojuon" },
  // ya
  { kana: "や", romaji: "ya", row: "ya", kind: "gojuon" },
  { kana: "ゆ", romaji: "yu", row: "ya", kind: "gojuon" },
  { kana: "よ", romaji: "yo", row: "ya", kind: "gojuon" },
  // ra
  { kana: "ら", romaji: "ra", row: "ra", kind: "gojuon" },
  { kana: "り", romaji: "ri", row: "ra", kind: "gojuon" },
  { kana: "る", romaji: "ru", row: "ra", kind: "gojuon" },
  { kana: "れ", romaji: "re", row: "ra", kind: "gojuon" },
  { kana: "ろ", romaji: "ro", row: "ra", kind: "gojuon" },
  // wa
  { kana: "わ", romaji: "wa", row: "wa", kind: "gojuon" },
  { kana: "を", romaji: "o (wo)", row: "wa", kind: "gojuon" },
  // n
  { kana: "ん", romaji: "n", row: "n", kind: "gojuon" },
];

export const dakuten: Kana[] = [
  { kana: "が", romaji: "ga", row: "ga", kind: "dakuten" },
  { kana: "ぎ", romaji: "gi", row: "ga", kind: "dakuten" },
  { kana: "ぐ", romaji: "gu", row: "ga", kind: "dakuten" },
  { kana: "げ", romaji: "ge", row: "ga", kind: "dakuten" },
  { kana: "ご", romaji: "go", row: "ga", kind: "dakuten" },
  { kana: "ざ", romaji: "za", row: "za", kind: "dakuten" },
  { kana: "じ", romaji: "ji", row: "za", kind: "dakuten" },
  { kana: "ず", romaji: "zu", row: "za", kind: "dakuten" },
  { kana: "ぜ", romaji: "ze", row: "za", kind: "dakuten" },
  { kana: "ぞ", romaji: "zo", row: "za", kind: "dakuten" },
  { kana: "だ", romaji: "da", row: "da", kind: "dakuten" },
  { kana: "ぢ", romaji: "ji", row: "da", kind: "dakuten" },
  { kana: "づ", romaji: "zu", row: "da", kind: "dakuten" },
  { kana: "で", romaji: "de", row: "da", kind: "dakuten" },
  { kana: "ど", romaji: "do", row: "da", kind: "dakuten" },
  { kana: "ば", romaji: "ba", row: "ba", kind: "dakuten" },
  { kana: "び", romaji: "bi", row: "ba", kind: "dakuten" },
  { kana: "ぶ", romaji: "bu", row: "ba", kind: "dakuten" },
  { kana: "べ", romaji: "be", row: "ba", kind: "dakuten" },
  { kana: "ぼ", romaji: "bo", row: "ba", kind: "dakuten" },
];

export const handakuten: Kana[] = [
  { kana: "ぱ", romaji: "pa", row: "pa", kind: "handakuten" },
  { kana: "ぴ", romaji: "pi", row: "pa", kind: "handakuten" },
  { kana: "ぷ", romaji: "pu", row: "pa", kind: "handakuten" },
  { kana: "ぺ", romaji: "pe", row: "pa", kind: "handakuten" },
  { kana: "ぽ", romaji: "po", row: "pa", kind: "handakuten" },
];

export const yoon: Kana[] = [
  { kana: "きゃ", romaji: "kya", row: "kya", kind: "yoon" },
  { kana: "きゅ", romaji: "kyu", row: "kya", kind: "yoon" },
  { kana: "きょ", romaji: "kyo", row: "kya", kind: "yoon" },
  { kana: "しゃ", romaji: "sha", row: "sha", kind: "yoon" },
  { kana: "しゅ", romaji: "shu", row: "sha", kind: "yoon" },
  { kana: "しょ", romaji: "sho", row: "sha", kind: "yoon" },
  { kana: "ちゃ", romaji: "cha", row: "cha", kind: "yoon" },
  { kana: "ちゅ", romaji: "chu", row: "cha", kind: "yoon" },
  { kana: "ちょ", romaji: "cho", row: "cha", kind: "yoon" },
  { kana: "にゃ", romaji: "nya", row: "nya", kind: "yoon" },
  { kana: "にゅ", romaji: "nyu", row: "nya", kind: "yoon" },
  { kana: "にょ", romaji: "nyo", row: "nya", kind: "yoon" },
  { kana: "ひゃ", romaji: "hya", row: "hya", kind: "yoon" },
  { kana: "ひゅ", romaji: "hyu", row: "hya", kind: "yoon" },
  { kana: "ひょ", romaji: "hyo", row: "hya", kind: "yoon" },
  { kana: "みゃ", romaji: "mya", row: "mya", kind: "yoon" },
  { kana: "みゅ", romaji: "myu", row: "mya", kind: "yoon" },
  { kana: "みょ", romaji: "myo", row: "mya", kind: "yoon" },
  { kana: "りゃ", romaji: "rya", row: "rya", kind: "yoon" },
  { kana: "りゅ", romaji: "ryu", row: "rya", kind: "yoon" },
  { kana: "りょ", romaji: "ryo", row: "rya", kind: "yoon" },
  { kana: "ぎゃ", romaji: "gya", row: "gya", kind: "yoon" },
  { kana: "ぎゅ", romaji: "gyu", row: "gya", kind: "yoon" },
  { kana: "ぎょ", romaji: "gyo", row: "gya", kind: "yoon" },
  { kana: "じゃ", romaji: "ja", row: "ja", kind: "yoon" },
  { kana: "じゅ", romaji: "ju", row: "ja", kind: "yoon" },
  { kana: "じょ", romaji: "jo", row: "ja", kind: "yoon" },
  { kana: "びゃ", romaji: "bya", row: "bya", kind: "yoon" },
  { kana: "びゅ", romaji: "byu", row: "bya", kind: "yoon" },
  { kana: "びょ", romaji: "byo", row: "bya", kind: "yoon" },
  { kana: "ぴゃ", romaji: "pya", row: "pya", kind: "yoon" },
  { kana: "ぴゅ", romaji: "pyu", row: "pya", kind: "yoon" },
  { kana: "ぴょ", romaji: "pyo", row: "pya", kind: "yoon" },
];

export const allKana: Kana[] = [
  ...gojuon,
  ...dakuten,
  ...handakuten,
  ...yoon,
];

/** Short reading notes that Lesson 1 flags explicitly. */
export const hiraganaNotes = [
  {
    title: "は as a particle → “wa”",
    body: "When は marks the topic of a sentence, it is read wa, not ha. わたしは → watashi wa.",
  },
  {
    title: "へ as a particle → “e”",
    body: "When へ marks a direction, it is read e, not he. (You will use this from Lesson 2 onward.)",
  },
  {
    title: "を is only a particle → “o”",
    body: "を is read o and appears only as the object particle. It is never used inside a word.",
  },
  {
    title: "Long vowels",
    body: "Extend a vowel with the matching kana: おかあさん (okāsan), おにいさん, くうき, おねえさん, とうきょう. The え-row is usually extended with い (せんせい → sensē).",
  },
  {
    title: "Small っ = double consonant",
    body: "A small tsu doubles the next consonant and adds a beat of silence: がっこう (gakkō), きって (kitte).",
  },
  {
    title: "Small ゃゅょ = one syllable",
    body: "Combine with an い-row kana to make a single contracted sound: きゃ (kya), しゅ (shu), ちょ (cho).",
  },
];
