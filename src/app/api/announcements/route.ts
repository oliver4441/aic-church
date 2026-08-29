import { NextRequest } from "next/server";
import { d1Query, ok, bad } from "@/lib/d1";

export const runtime = "edge";

export async function GET() {
  const result = await d1Query("SELECT id, title, body, author, tag, pinned, created_at FROM announcements ORDER BY pinned DESC, created_at DESC");
  const list = result?.result?.[0]?.results || [];
  return ok({ announcements: list });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const id = crypto.randomUUID();
    const { title, body: text, author = "Pastor Eli", tag = "General", pinned = 0 } = body;
    if (!title || !text) return bad("title and body required");
    await d1Query(
      "INSERT INTO announcements (id, title, body, author, tag, pinned) VALUES (?, ?, ?, ?, ?, ?)",
      [id, title, text, author, tag, pinned ? 1 : 0]
    );
    // Fire-and-forget: send push notification to all subscribers
    try {
      const sendPayload = JSON.stringify({ title, body: text, url: "/announcements" });
      // Non-blocking push send — don't wait for it
      fetch(new URL("/api/notifications/send", request.url), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: sendPayload,
      }).catch(() => {});
    } catch {
      // Non-critical — push is best-effort
    }

    return ok({ id, title, body: text, author, tag, pinned }, { status: 201 });
  } catch {
    return bad("Server error", 500);
  }
}
