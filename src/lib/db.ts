import Dexie, { type Table } from "dexie";

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: string;
  joined_at: string;
  metadata: string;
  updatedAt: string;
  synced: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  author: string;
  tag: string;
  pinned: number;
  created_at: string;
  updatedAt: string;
  synced: boolean;
}

export interface Attendance {
  id: string;
  service_date: string;
  service_type: string;
  member_id: string;
  present: number;
  method: string;
  created_at: string;
  updatedAt: string;
  synced: boolean;
}

export interface Sermon {
  id: string;
  title: string;
  preacher: string;
  scripture: string;
  body: string;
  series: string;
  date: string;
  created_at: string;
  updatedAt: string;
  synced: boolean;
}

export interface Giving {
  id: string;
  member_id: string;
  amount: number;
  currency: string;
  method: string;
  category: string;
  date: string;
  created_at: string;
  updatedAt: string;
  synced: boolean;
}

export interface Mutation {
  id: string;
  op: "INSERT" | "UPDATE" | "DELETE";
  table: string;
  record_id: string;
  payload: string;
  created_at: string;
  status: "pending" | "synced" | "failed";
}

export interface AppSettings {
  key: string;
  value: string;
}

class AICDatabase extends Dexie {
  members!: Table<Member, string>;
  announcements!: Table<Announcement, string>;
  attendance!: Table<Attendance, string>;
  sermons!: Table<Sermon, string>;
  giving!: Table<Giving, string>;
  mutations!: Table<Mutation, string>;
  settings!: Table<AppSettings, string>;

  constructor() {
    super("aic-church");
    this.version(1).stores({
      members: "id, email, role, status, joined_at, synced",
      announcements: "id, tag, pinned, created_at, synced",
      attendance: "id, service_date, service_type, member_id, synced",
      sermons: "id, series, date, synced",
      giving: "id, member_id, category, date, synced",
      mutations: "id, op, table, record_id, status, created_at",
      settings: "key",
    });
  }
}

export const db = new AICDatabase();

export function uuid(): string {
  return crypto.randomUUID();
}

export async function enqueueMutation(
  op: Mutation["op"],
  table: string,
  record_id: string,
  payload: unknown
) {
  const mutation: Mutation = {
    id: uuid(),
    op,
    table,
    record_id,
    payload: JSON.stringify(payload),
    created_at: new Date().toISOString(),
    status: "pending",
  };
  await db.mutations.add(mutation);
  if (navigator.onLine) syncNow();
}

export async function syncNow() {
  if (!navigator.onLine) return;
  const pending = await db.mutations.where("status").equals("pending").toArray();
  for (const m of pending) {
    try {
      const res = await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(m),
      });
      if (res.ok) {
        await db.mutations.update(m.id, { status: "synced" });
      } else {
        await db.mutations.update(m.id, { status: "failed" });
      }
    } catch {
      await db.mutations.update(m.id, { status: "failed" });
    }
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("online", syncNow);
  setInterval(syncNow, 30_000);
}
