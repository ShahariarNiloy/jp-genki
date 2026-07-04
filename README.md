# JP Genki

An interactive study app for **Genki I (3rd edition)** Japanese. The home page is a
course map you step into chapter by chapter; **Lesson 1 · New Encounters (はじめまして)**
is fully built out today. Each lesson covers everything it introduces — hiragana,
greetings, vocabulary, and the core grammar patterns — and drills them with a
lightweight spaced-repetition system so your weak spots keep coming back until they
stick.

Built with Next.js 16 (App Router, React 19), Tailwind CSS, Drizzle ORM, and
Turso (libSQL).

## What's inside

- **Hiragana** — the full syllabary (basic, voiced, half-voiced, contracted) as an
  interactive chart you can flip and self-test, plus Lesson 1's reading notes (は→wa,
  long vowels, small っ, etc.).
- **Vocabulary** — every Lesson 1 word grouped by theme (greetings, people,
  occupations, majors, nationality, time, numbers, question words) as flip flashcards,
  plus a numbers 0–100 table.
- **Grammar** — the three core patterns (`XはYです`, question sentences with か,
  `noun の noun`) and their applications (self-introduction, age, time, phone numbers),
  each with plenty of examples and fill-in-the-blank drills.
- **Practice** — multiple-choice sessions per module or a mixed review. Answer with
  the number keys `1–9` and advance with `Enter`; a live streak counter rewards runs.
  A vermilion hanko stamps 「正解」 on every answer you get right, and questions are
  weighted toward the items you miss most.
- **Progress** — mastery is tracked per item with a Leitner box system, saved in your
  browser and (optionally) synced to Turso so it follows you across devices.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. **The app works immediately with no database** — progress
is saved in your browser via `localStorage`.

## Optional: persist progress with Turso

Progress syncs to a Turso (libSQL) database when credentials are present. To set it up:

1. Install the Turso CLI and sign in — see https://docs.turso.tech.
2. Create a database and get its credentials:

   ```bash
   turso db create genki-lesson1
   turso db show genki-lesson1 --url         # → TURSO_DATABASE_URL
   turso db tokens create genki-lesson1      # → TURSO_AUTH_TOKEN
   ```

3. Copy `.env.example` to `.env` and fill both values:

   ```bash
   cp .env.example .env
   ```

4. Create the tables:

   ```bash
   npm run db:push
   ```

That's it — restart `npm run dev` and progress will be written to Turso. Without these
vars the API routes quietly no-op and the app stays fully usable.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, **New Project → Import** that repo. Framework preset auto-detects as
   Next.js; no build settings to change.
3. (Optional, for cross-device progress) add two Environment Variables in the Vercel
   project settings:
   - `TURSO_DATABASE_URL`
   - `TURSO_AUTH_TOKEN`

   Run `npm run db:push` once locally (or from your machine) against the same database
   so the tables exist.
4. Deploy. Google Fonts (Zen Old Mincho + Zen Kaku Gothic New) are fetched at build
   time by `next/font` — this works automatically on Vercel.

## Project structure

```
app/
  page.tsx            Home — course map / chapter picker
  lesson/1/           Lesson 1 dashboard: objectives, modules, drills
  hiragana/           Interactive kana chart + notes
  vocabulary/         Flashcards by category + numbers
  grammar/            Patterns, examples, inline drills
  practice/           Mode selection + quiz engine
  api/progress/       GET/POST progress + sessions (Turso)
components/           Nav, Seal (hanko), QuizEngine, Progress (ring/bar), StoreInit
data/                 chapters.ts, hiragana.ts, vocabulary.ts, grammar.ts, quiz.ts
lib/                  db (Drizzle schema + client), srs, store (Zustand), useMastery, types
```

## Extending to more lessons

The course map lives in `data/chapters.ts` — flip a chapter's `status` to `ready` and
point its `href` at a new `app/lesson/N` dashboard. Lesson content lives entirely in
`data/`; mirror the shape of the existing datasets (`vocabulary.ts`, `grammar.ts`) and
the quiz generators in `quiz.ts` will pick it up. The UI and progress system are
lesson-agnostic.

## Notes

- Content follows Genki I (3rd ed.) Lesson 1. This is an independent study tool and is
  not affiliated with or endorsed by The Japan Times / the Genki authors.
- Accessibility: keyboard-focusable controls, visible focus rings, and
  `prefers-reduced-motion` are respected.
