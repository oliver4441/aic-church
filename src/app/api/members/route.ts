import { NextRequest } from "next/server";
import { d1Query, ok, bad } from "@/lib/d1";

export const runtime = "edge";

export async function GET() {
  const result = await d1Query("SELECT id, name, email, role, status, joined_at FROM members ORDER BY joined_at DESC");
  const list = result?.result?.[0]?.results || [];
  return ok({ members: list });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const id = crypto.randomUUID();
    const { name, email = "", phone = "", role = "MEMBER", status = "active" } = body;
    if (!name) return bad("name required");
    await d1Query(
      "INSERT INTO members (id, name, email, phone, role, status) VALUES (?, ?, ?, ?, ?, ?)",
      [id, name, email, phone, role, status]
    );
    return ok({ id, name, email, phone, role, status }, { status: 201 });
  } catch {
    return bad("Server error", 500);
  }
}
