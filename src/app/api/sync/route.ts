import { NextRequest } from "next/server";
import { d1Query, ok, bad } from "@/lib/d1";

export const runtime = "edge";

export async function POST(request: NextRequest) {
  try {
    const { op, table, record_id, payload } = await request.json();

    if (!op || !table) return bad("op and table required");

    switch (op) {
      case "INSERT":
        await d1Query(`INSERT INTO ${table} ${payload.columns} VALUES ${payload.placeholders}`, payload.values);
        break;
      case "UPDATE":
        await d1Query(`UPDATE ${table} SET ${payload.sets} WHERE id = ?`, payload.where);
        break;
      case "DELETE":
        await d1Query(`DELETE FROM ${table} WHERE id = ?`, [record_id]);
        break;
    }

    return ok({ synced: true });
  } catch {
    return bad("Sync failed", 500);
  }
}
