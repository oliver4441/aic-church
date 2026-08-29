import { NextRequest } from "next/server";
import { d1Query, ok, bad } from "@/lib/d1";

export const runtime = "edge";

export async function GET() {
  const result = await d1Query(`
    SELECT 
      a.id, a.service_date, a.service_type, a.method, a.present,
      m.name as member_name
    FROM attendance a
    LEFT JOIN members m ON a.member_id = m.id
    ORDER BY a.service_date DESC
    LIMIT 100
  `);
  const list = result?.result?.[0]?.results || [];
  return ok({ attendance: list });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const id = crypto.randomUUID();
    const { service_date, service_type = "Sunday Service", member_id = null, present = 1, method = "manual" } = body;
    if (!service_date) return bad("service_date required");
    await d1Query(
      "INSERT INTO attendance (id, service_date, service_type, member_id, present, method) VALUES (?, ?, ?, ?, ?, ?)",
      [id, service_date, service_type, member_id, present, method]
    );
    return ok({ id, service_date, service_type, member_id, present, method }, { status: 201 });
  } catch {
    return bad("Server error", 500);
  }
}
