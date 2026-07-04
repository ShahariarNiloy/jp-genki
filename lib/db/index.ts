import { drizzle, type LibSQLDatabase } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import * as schema from "./schema";

/**
 * The app is fully usable without a database configured — in that case progress
 * is kept in the browser only. When Turso env vars are present we persist
 * server-side too. `getDb()` returns null when unconfigured so callers can
 * degrade gracefully instead of crashing the build/runtime.
 */
let _db: LibSQLDatabase<typeof schema> | null | undefined;

export function getDb(): LibSQLDatabase<typeof schema> | null {
  if (_db !== undefined) return _db;

  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;

  if (!url) {
    _db = null;
    return _db;
  }

  const client = createClient({ url, authToken });
  _db = drizzle(client, { schema });
  return _db;
}

export { schema };
