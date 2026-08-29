import { NextRequest } from "next/server";
import { d1Query, ok, bad } from "@/lib/d1";

export const runtime = "edge";

/**
 * POST /api/notifications — Register a push subscription
 * DELETE /api/notifications — Unregister a push subscription
 * GET /api/notifications — List all subscriptions (admin)
 */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { endpoint, keys } = body;

    if (!endpoint) return bad("endpoint is required");

    const id = crypto.randomUUID();
    const p256dh = keys?.p256dh || "";
    const auth = keys?.auth || "";

    // Store in D1 (upsert by endpoint)
    const existing = await d1Query(
      "SELECT id FROM push_subscriptions WHERE endpoint = ? LIMIT 1",
      [endpoint]
    );

    const rows = existing?.result?.[0]?.results;
    if (rows && rows.length > 0) {
      // Update existing
      await d1Query(
        "UPDATE push_subscriptions SET p256dh = ?, auth = ?, updated_at = ? WHERE endpoint = ?",
        [p256dh, auth, new Date().toISOString(), endpoint]
      );
      return ok({ id: rows[0].id, updated: true });
    }

    // Insert new
    await d1Query(
      "INSERT INTO push_subscriptions (id, endpoint, p256dh, auth, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)",
      [id, endpoint, p256dh, auth, new Date().toISOString(), new Date().toISOString()]
    );

    return ok({ id, created: true }, { status: 201 });
  } catch {
    return bad("Server error", 500);
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { endpoint } = body;

    if (!endpoint) return bad("endpoint is required");

    await d1Query("DELETE FROM push_subscriptions WHERE endpoint = ?", [endpoint]);
    return ok({ deleted: true });
  } catch {
    return bad("Server error", 500);
  }
}

export async function GET() {
  try {
    const result = await d1Query(
      "SELECT id, endpoint, created_at FROM push_subscriptions ORDER BY created_at DESC"
    );
    const list = result?.result?.[0]?.results || [];
    return ok({ subscriptions: list, count: list.length });
  } catch {
    return bad("Server error", 500);
  }
}
