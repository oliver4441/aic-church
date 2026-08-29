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
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("aac:sync-change"));
  }
}

export async function getPendingCount(): Promise<number> {
  return db.mutations.where("status").equals("pending").count();
}

if (typeof window !== "undefined") {
  window.addEventListener("online", syncNow);
  setInterval(syncNow, 30_000);
}

// ─── Seed data for offline-first ───────────────────────────────────
// Runs once on first visit. Checks settings table so it never re-seeds.
const SEED_KEY = "seeded_v1";

export async function seedDatabase(): Promise<void> {
  try {
    const done = await db.settings.get(SEED_KEY);
    if (done) return; // already seeded

    const now = new Date().toISOString();
    const ago = (days: number) =>
      new Date(Date.now() - days * 86400000).toISOString();

    await db.transaction(
      "rw",
      [db.members, db.announcements, db.attendance, db.sermons, db.giving],
      async () => {
        // ── Members ──
        await db.members.bulkAdd([
          {
            id: "m-001",
            name: "Sarah Kamau",
            email: "sarah@aic.local",
            phone: "+254712345001",
            role: "Elder",
            status: "active",
            joined_at: "2015",
            metadata: JSON.stringify({ group: "Leadership" }),
            updatedAt: now,
            synced: true,
          },
          {
            id: "m-002",
            name: "Daniel Mutua",
            email: "daniel@aic.local",
            phone: "+254712345002",
            role: "Deacon",
            status: "active",
            joined_at: "2018",
            metadata: JSON.stringify({ group: "Finance" }),
            updatedAt: now,
            synced: true,
          },
          {
            id: "m-003",
            name: "Grace Wanjiku",
            email: "grace@aic.local",
            phone: "+254712345003",
            role: "Member",
            status: "active",
            joined_at: "2021",
            metadata: JSON.stringify({ group: "Women's Ministry" }),
            updatedAt: now,
            synced: true,
          },
          {
            id: "m-004",
            name: "Joseph Otieno",
            email: "joseph@aic.local",
            phone: "+254712345004",
            role: "Member",
            status: "active",
            joined_at: "2019",
            metadata: JSON.stringify({ group: "Choir" }),
            updatedAt: now,
            synced: true,
          },
          {
            id: "m-005",
            name: "Mary Akinyi",
            email: "mary@aic.local",
            phone: "+254712345005",
            role: "Member",
            status: "active",
            joined_at: "2022",
            metadata: JSON.stringify({ group: "Youth" }),
            updatedAt: now,
            synced: true,
          },
          {
            id: "m-006",
            name: "Peter Kiptoo",
            email: "peter@aic.local",
            phone: "+254712345006",
            role: "Member",
            status: "active",
            joined_at: "2020",
            metadata: JSON.stringify({ group: "Ushering" }),
            updatedAt: now,
            synced: true,
          },
          {
            id: "m-007",
            name: "Rev. James Mwangi",
            email: "pastor@aic.local",
            phone: "+254712345007",
            role: "Pastor",
            status: "active",
            joined_at: "2010",
            metadata: JSON.stringify({ group: "Leadership" }),
            updatedAt: now,
            synced: true,
          },
          {
            id: "m-008",
            name: "Margaret Nduta",
            email: "womens@aic.local",
            phone: "+254712345008",
            role: "Leader",
            status: "active",
            joined_at: "2016",
            metadata: JSON.stringify({ group: "Women's Ministry" }),
            updatedAt: now,
            synced: true,
          },
          {
            id: "m-009",
            name: "Brian Otieno",
            email: "youth@aic.local",
            phone: "+254712345009",
            role: "Member",
            status: "active",
            joined_at: "2023",
            metadata: JSON.stringify({ group: "Youth" }),
            updatedAt: now,
            synced: true,
          },
          {
            id: "m-010",
            name: "Linda Akinyi",
            email: "youth-leader@aic.local",
            phone: "+254712345010",
            role: "Youth Leader",
            status: "active",
            joined_at: "2020",
            metadata: JSON.stringify({ group: "Youth" }),
            updatedAt: now,
            synced: true,
          },
        ]);

        // ── Announcements ──
        await db.announcements.bulkAdd([
          {
            id: "a-001",
            title: "Thanksgiving Service",
            body: "Join us for our annual Thanksgiving celebration on October 25th. Special offering will be received. All members are encouraged to attend and bring a friend.",
            author: "Pastor Eli",
            tag: "Service",
            pinned: 1,
            created_at: ago(0),
            updatedAt: now,
            synced: true,
          },
          {
            id: "a-002",
            title: "Youth Retreat Registration",
            body: "Naivasha youth retreat, November 22-24. Register by October 31st. Cost: KES 3,500 per person. See Brian or Linda for details.",
            author: "Youth Leaders",
            tag: "Event",
            pinned: 0,
            created_at: ago(1),
            updatedAt: now,
            synced: true,
          },
          {
            id: "a-003",
            title: "Choir Practice Schedule",
            body: "Weekly choir practice continues every Thursday 5-7 PM and Saturday 9-11 AM. All new members welcome. Contact Joseph for more info.",
            author: "Choir Master",
            tag: "Ministry",
            pinned: 0,
            created_at: ago(3),
            updatedAt: now,
            synced: true,
          },
          {
            id: "a-004",
            title: "Building Fund Update",
            body: "We have raised KES 1.2M towards our new church building. Thank you for your generous giving. The target is KES 10M. Please continue to give towards this cause.",
            author: "Treasury",
            tag: "Finance",
            pinned: 0,
            created_at: ago(5),
            updatedAt: now,
            synced: true,
          },
          {
            id: "a-005",
            title: "Women's Prayer Breakfast",
            body: "All ladies are invited to the monthly prayer breakfast this Saturday at 8 AM in the Fellowship Hall. Bring a friend and a dish to share.",
            author: "Margaret Nduta",
            tag: "Event",
            pinned: 0,
            created_at: ago(7),
            updatedAt: now,
            synced: true,
          },
        ]);

        // ── Attendance ──
        await db.attendance.bulkAdd([
          {
            id: "att-001",
            service_date: ago(0),
            service_type: "Sunday Service",
            member_id: "m-001",
            present: 1,
            method: "QR",
            created_at: ago(0),
            updatedAt: now,
            synced: true,
          },
          {
            id: "att-002",
            service_date: ago(0),
            service_type: "Sunday Service",
            member_id: "m-002",
            present: 1,
            method: "QR",
            created_at: ago(0),
            updatedAt: now,
            synced: true,
          },
          {
            id: "att-003",
            service_date: ago(0),
            service_type: "Sunday Service",
            member_id: "m-003",
            present: 1,
            method: "QR",
            created_at: ago(0),
            updatedAt: now,
            synced: true,
          },
          {
            id: "att-004",
            service_date: ago(0),
            service_type: "Sunday Service",
            member_id: "m-004",
            present: 1,
            method: "manual",
            created_at: ago(0),
            updatedAt: now,
            synced: true,
          },
          {
            id: "att-005",
            service_date: ago(0),
            service_type: "Sunday Service",
            member_id: "m-005",
            present: 1,
            method: "QR",
            created_at: ago(0),
            updatedAt: now,
            synced: true,
          },
          {
            id: "att-006",
            service_date: ago(3),
            service_type: "Bible Study",
            member_id: "m-001",
            present: 1,
            method: "manual",
            created_at: ago(3),
            updatedAt: now,
            synced: true,
          },
          {
            id: "att-007",
            service_date: ago(3),
            service_type: "Bible Study",
            member_id: "m-003",
            present: 1,
            method: "manual",
            created_at: ago(3),
            updatedAt: now,
            synced: true,
          },
          {
            id: "att-008",
            service_date: ago(7),
            service_type: "Sunday Service",
            member_id: "m-001",
            present: 1,
            method: "QR",
            created_at: ago(7),
            updatedAt: now,
            synced: true,
          },
          {
            id: "att-009",
            service_date: ago(7),
            service_type: "Sunday Service",
            member_id: "m-002",
            present: 1,
            method: "QR",
            created_at: ago(7),
            updatedAt: now,
            synced: true,
          },
          {
            id: "att-010",
            service_date: ago(7),
            service_type: "Sunday Service",
            member_id: "m-005",
            present: 1,
            method: "QR",
            created_at: ago(7),
            updatedAt: now,
            synced: true,
          },
          {
            id: "att-011",
            service_date: ago(10),
            service_type: "Youth Fellowship",
            member_id: "m-005",
            present: 1,
            method: "manual",
            created_at: ago(10),
            updatedAt: now,
            synced: true,
          },
          {
            id: "att-012",
            service_date: ago(10),
            service_type: "Youth Fellowship",
            member_id: "m-009",
            present: 1,
            method: "manual",
            created_at: ago(10),
            updatedAt: now,
            synced: true,
          },
        ]);

        // ── Sermons ──
        await db.sermons.bulkAdd([
          {
            id: "s-001",
            title: "Walking in Faith",
            preacher: "Pastor Eli Kibet",
            scripture: "Hebrews 11:1-12:3",
            body: "Faith is the substance of things hoped for, the evidence of things not seen. Today we explore what it means to walk by faith and not by sight.",
            series: "Christian Living",
            date: ago(0),
            created_at: ago(0),
            updatedAt: now,
            synced: true,
          },
          {
            id: "s-002",
            title: "The Power of Prayer",
            preacher: "Pastor Eli Kibet",
            scripture: "Philippians 4:6-7",
            body: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",
            series: "Christian Living",
            date: ago(7),
            created_at: ago(7),
            updatedAt: now,
            synced: true,
          },
          {
            id: "s-003",
            title: "Living by the Spirit",
            preacher: "Pastor Eli Kibet",
            scripture: "Galatians 5:16-26",
            body: "So I say, walk by the Spirit, and you will not gratify the desires of the flesh. The fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness.",
            series: "Galatians",
            date: ago(14),
            created_at: ago(14),
            updatedAt: now,
            synced: true,
          },
          {
            id: "s-004",
            title: "Freedom in Christ",
            preacher: "Rev. Mary Wanjiku",
            scripture: "Galatians 5:1-15",
            body: "It is for freedom that Christ has set us free. Stand firm, then, and do not let yourselves be burdened again by a yoke of slavery.",
            series: "Galatians",
            date: ago(21),
            created_at: ago(21),
            updatedAt: now,
            synced: true,
          },
        ]);

        // ── Giving ──
        await db.giving.bulkAdd([
          {
            id: "g-001",
            member_id: "m-001",
            amount: 50000,
            currency: "KES",
            method: "M-Pesa",
            category: "Tithe",
            date: ago(0),
            created_at: ago(0),
            updatedAt: now,
            synced: true,
          },
          {
            id: "g-002",
            member_id: "m-002",
            amount: 10000,
            currency: "KES",
            method: "Cash",
            category: "Offering",
            date: ago(0),
            created_at: ago(0),
            updatedAt: now,
            synced: true,
          },
          {
            id: "g-003",
            member_id: "m-003",
            amount: 5000,
            currency: "KES",
            method: "Bank",
            category: "Building Fund",
            date: ago(1),
            created_at: ago(1),
            updatedAt: now,
            synced: true,
          },
          {
            id: "g-004",
            member_id: "m-004",
            amount: 20000,
            currency: "KES",
            method: "M-Pesa",
            category: "Missions",
            date: ago(1),
            created_at: ago(1),
            updatedAt: now,
            synced: true,
          },
          {
            id: "g-005",
            member_id: "m-005",
            amount: 7500,
            currency: "KES",
            method: "M-Pesa",
            category: "Tithe",
            date: ago(2),
            created_at: ago(2),
            updatedAt: now,
            synced: true,
          },
        ]);

        // Mark as seeded
        await db.settings.add({ key: SEED_KEY, value: now });
      }
    );
  } catch {
    // Non-critical — app works without seed data
  }
}
