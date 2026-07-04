import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { progress, sessions } from "@/lib/db/schema";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET /api/progress?userId=xxx  → { progress: { "type:key": {...} } }
export async function GET(req: Request) {
  const db = getDb();
  if (!db) return NextResponse.json({ progress: {}, configured: false });

  const userId = new URL(req.url).searchParams.get("userId");
  if (!userId) return NextResponse.json({ error: "userId required" }, { status: 400 });

  try {
    const rows = await db.select().from(progress).where(eq(progress.userId, userId));
    const map: Record<string, unknown> = {};
    for (const r of rows) {
      map[`${r.itemType}:${r.itemKey}`] = {
        correct: r.correct,
        incorrect: r.incorrect,
        box: r.box,
        lastSeen: r.lastSeen,
      };
    }
    return NextResponse.json({ progress: map, configured: true });
  } catch (err) {
    console.error("progress GET failed", err);
    return NextResponse.json({ progress: {}, configured: true, error: true });
  }
}

// POST /api/progress  → upsert one item OR record a session
export async function POST(req: Request) {
  const db = getDb();
  if (!db) return NextResponse.json({ ok: true, configured: false });

  let body: {
    userId?: string;
    itemType?: string;
    itemKey?: string;
    correct?: number;
    incorrect?: number;
    box?: number;
    session?: { mode: string; score: number; total: number };
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid body" }, { status: 400 });
  }

  const { userId } = body;
  if (!userId) return NextResponse.json({ error: "userId required" }, { status: 400 });

  try {
    if (body.session) {
      await db.insert(sessions).values({
        id: `${userId}:${Date.now()}:${Math.random().toString(36).slice(2, 8)}`,
        userId,
        mode: body.session.mode,
        score: body.session.score,
        total: body.session.total,
      });
      return NextResponse.json({ ok: true });
    }

    if (body.itemType && body.itemKey) {
      const id = `${userId}:${body.itemType}:${body.itemKey}`;
      const now = Math.floor(Date.now() / 1000);
      await db
        .insert(progress)
        .values({
          id,
          userId,
          itemType: body.itemType,
          itemKey: body.itemKey,
          correct: body.correct ?? 0,
          incorrect: body.incorrect ?? 0,
          box: body.box ?? 0,
          lastSeen: now,
          updatedAt: now,
        })
        .onConflictDoUpdate({
          target: progress.id,
          set: {
            correct: body.correct ?? 0,
            incorrect: body.incorrect ?? 0,
            box: body.box ?? 0,
            lastSeen: now,
            updatedAt: now,
          },
        });
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "nothing to update" }, { status: 400 });
  } catch (err) {
    console.error("progress POST failed", err);
    return NextResponse.json({ ok: false, error: true }, { status: 200 });
  }
}
