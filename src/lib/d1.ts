const CF_ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID || "d72ce43173dcb9911a4284a3c8579218";
const CF_API = "https://api.cloudflare.com/client/v4";
const CF_D1 = process.env.CLOUDFLARE_D1_ID || "93f8d7cb-aca9-47c5-a9b5-661f34eac096";
const CF_TOKEN = process.env.CLOUDFLARE_API_TOKEN || "";

interface D1Result {
  result: { results: Record<string, unknown>[]; success: boolean; meta: unknown }[];
  success: boolean;
}

export async function d1Query(sql: string, params?: unknown[]): Promise<D1Result | null> {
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

export function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-User-Id",
  };
}

export function ok<T>(data: T, init?: ResponseInit) {
  return new Response(JSON.stringify(data), {
    ...init,
    headers: { "Content-Type": "application/json", ...corsHeaders(), ...(init?.headers || {}) },
  });
}

export function bad(message: string, status = 400) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders() },
  });
}
