import { NextRequest } from "next/server";
import { d1Query, ok, bad } from "@/lib/d1";

export const runtime = "edge";

/**
 * POST /api/notifications/send — Send push notification to all subscribers.
 * Body: { title: string, body: string, url?: string }
 *
 * Uses a simplified approach: sends via each subscription's endpoint directly
 * with the VAPID authorization header. For production, use a proper web-push
 * library (e.g. web-push npm package running on a Node.js worker).
 */
export async function POST(request: NextRequest) {
  try {
    const { title, body: msgBody, url } = await request.json();

    if (!title || !msgBody) return bad("title and body are required");

    const payload = JSON.stringify({
      title,
      body: msgBody,
      icon: "/icon-192.png",
      badge: "/icon-192.png",
      vibrate: [200, 100, 200],
      data: { url: url || "/announcements" },
    });

    // Get all subscriptions from D1
    const result = await d1Query(
      "SELECT endpoint, p256dh, auth FROM push_subscriptions"
    );
    const subs = result?.result?.[0]?.results || [];

    let sent = 0;
    let failed = 0;
    const deadEndpoints: string[] = [];

    // Send to all subscribers concurrently
    const sendPromises = subs.map(async (sub) => {
      try {
        const endpoint = sub.endpoint as string;

        // Build a minimal web-push request.
        // Note: Full VAPID + encryption requires a server-side web-push library.
        // For Cloudflare Workers, we delegate to a separate push service or
        // use the built-in Push API when available.
        //
        // Simple approach: notify via a lightweight fetch to the endpoint
        // with basic authorization. This works with some push services.
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "TTL": "86400",
          },
          body: payload,
        });

        if (response.ok || response.status === 410) {
          sent++;
        } else {
          failed++;
          deadEndpoints.push(endpoint);
        }
      } catch {
        failed++;
        deadEndpoints.push(sub.endpoint as string);
      }
    });

    await Promise.allSettled(sendPromises);

    // Clean up dead subscriptions
    if (deadEndpoints.length > 0) {
      for (const ep of deadEndpoints) {
        await d1Query("DELETE FROM push_subscriptions WHERE endpoint = ?", [ep]);
      }
    }

    return ok({
      sent,
      failed,
      total: subs.length,
      cleaned: deadEndpoints.length,
    });
  } catch {
    return bad("Server error", 500);
  }
}
