import { sql } from "drizzle-orm";
import { sqliteTable, text, integer, index } from "drizzle-orm/sqlite-core";

/**
 * Per-item study progress. Namespaced by `userId` (a device id generated on the
 * client) so the same Turso DB can serve multiple browsers without auth.
 *
 * `box` implements a lightweight Leitner spaced-repetition schedule:
 *   0 = new / just missed, higher = more confident. Items in low boxes
 *   resurface more often in practice sessions.
 */
export const progress = sqliteTable(
  "progress",
  {
    id: text("id").primaryKey(), // `${userId}:${itemType}:${itemKey}`
    userId: text("user_id").notNull(),
    itemType: text("item_type").notNull(), // 'hiragana' | 'vocab' | 'grammar'
    itemKey: text("item_key").notNull(),
    correct: integer("correct").notNull().default(0),
    incorrect: integer("incorrect").notNull().default(0),
    box: integer("box").notNull().default(0),
    lastSeen: integer("last_seen").notNull().default(0),
    updatedAt: integer("updated_at")
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (t) => ({
    byUser: index("progress_user_idx").on(t.userId),
    byUserType: index("progress_user_type_idx").on(t.userId, t.itemType),
  }),
);

/** One row per completed practice session, for the streak + history view. */
export const sessions = sqliteTable(
  "sessions",
  {
    id: text("id").primaryKey(),
    userId: text("user_id").notNull(),
    mode: text("mode").notNull(),
    score: integer("score").notNull(),
    total: integer("total").notNull(),
    createdAt: integer("created_at")
      .notNull()
      .default(sql`(unixepoch())`),
  },
  (t) => ({
    byUser: index("sessions_user_idx").on(t.userId),
  }),
);

export type ProgressRow = typeof progress.$inferSelect;
export type SessionRow = typeof sessions.$inferSelect;
