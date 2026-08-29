import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

const CF_ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID || "d72ce43173dcb9911a4284a3c8579218";
const CF_API = "https://api.cloudflare.com/client/v4";
const CF_D1 = process.env.CLOUDFLARE_D1_ID || "93f8d7cb-aca9-47c5-a9b5-661f34eac096";
const CF_TOKEN = process.env.CLOUDFLARE_API_TOKEN || "";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface D1Result {
  result: { results: User[]; success: boolean; meta: unknown }[];
  success: boolean;
}

async function d1Query(sql: string, params?: unknown[]): Promise<D1Result | null> {
  if (!CF_TOKEN) return null;
  const body: Record<string, unknown> = { sql };
  if (params && params.length) body.params = params;
  const res = await fetch(`${CF_API}/accounts/${CF_ACCOUNT}/d1/database/${CF_D1}/query`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${CF_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) return null;
  return res.json();
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = body.email as string | undefined;
    const role = (body.role as string | undefined) || "MEMBER";

    if (!email) {
      return NextResponse.json({ error: "email is required" }, { status: 400 });
    }

    const result = await d1Query(
      "SELECT id, name, email, role FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1",
      [email]
    );

    if (result && result.result && result.result[0] && result.result[0].results.length) {
      const user = result.result[0].results[0];
      return NextResponse.json({ user, token: user.id });
    }

    const id = crypto.randomUUID();
    const name = email.split("@")[0];
    await d1Query(
      "INSERT INTO users (id, name, email, role) VALUES (?, ?, ?, ?)",
      [id, name, email, role]
    );

    return NextResponse.json({ user: { id, name, email, role }, token: id });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
