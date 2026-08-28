"use client";

// Lightweight JWT-like session via cookie + localStorage (no NextAuth, offline-first)

export type Role =
  | "PASTOR"
  | "MEMBER"
  | "YOUTH"
  | "YOUTH_LEADER"
  | "WOMENS_MINISTRY"
  | "SUNDAY_SCHOOL"
  | "TREASURY"
  | "ADMIN";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
};

export const ROLES: Role[] = [
  "PASTOR",
  "MEMBER",
  "YOUTH",
  "YOUTH_LEADER",
  "WOMENS_MINISTRY",
  "SUNDAY_SCHOOL",
  "TREASURY",
  "ADMIN",
];

export const ROLE_LABELS: Record<Role, string> = {
  PASTOR: "Pastor",
  MEMBER: "Member",
  YOUTH: "Youth",
  YOUTH_LEADER: "Youth Leader",
  WOMENS_MINISTRY: "Womens Ministry",
  SUNDAY_SCHOOL: "Sunday School",
  TREASURY: "Treasury",
  ADMIN: "Admin",
};

export const MOCK_USERS: User[] = [
  {
    id: "u-pastor-1",
    name: "Rev. James Mwangi",
    email: "pastor@aic.local",
    role: "PASTOR",
    avatar: "JM",
  },
  {
    id: "u-member-1",
    name: "Grace Wanjiku",
    email: "member@aic.local",
    role: "MEMBER",
    avatar: "GW",
  },
  {
    id: "u-youth-1",
    name: "Brian Otieno",
    email: "youth@aic.local",
    role: "YOUTH",
    avatar: "BO",
  },
  {
    id: "u-youth-leader-1",
    name: "Linda Akinyi",
    email: "youth-leader@aic.local",
    role: "YOUTH_LEADER",
    avatar: "LA",
  },
  {
    id: "u-womens-1",
    name: "Margaret Nduta",
    email: "womens@aic.local",
    role: "WOMENS_MINISTRY",
    avatar: "MN",
  },
  {
    id: "u-sunday-1",
    name: "Teacher Ruth",
    email: "sundayschool@aic.local",
    role: "SUNDAY_SCHOOL",
    avatar: "RT",
  },
  {
    id: "u-treasury-1",
    name: "Peter Kamau",
    email: "treasury@aic.local",
    role: "TREASURY",
    avatar: "PK",
  },
  {
    id: "u-admin-1",
    name: "Admin User",
    email: "admin@aic.local",
    role: "ADMIN",
    avatar: "AU",
  },
];

export const DEMO_PASSWORD = "password123";
const STORAGE_KEY = "aic_session";
const COOKIE_KEY = "aic_session";

// --- cookie helpers ---
function setCookie(name: string, value: string, days = 7) {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return match ? decodeURIComponent(match[1]) : null;
}

function deleteCookie(name: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

// --- session encode/decode (base64 JSON) ---
function encodeSession(user: User): string {
  try {
    return btoa(JSON.stringify(user));
  } catch {
    return "";
  }
}

function decodeSession(raw: string | null): User | null {
  if (!raw) return null;
  try {
    const json = atob(raw);
    const parsed = JSON.parse(json) as User;
    if (parsed && parsed.id && parsed.email && parsed.role) return parsed;
    return null;
  } catch {
    // try direct JSON (fallback for localStorage)
    try {
      const parsed = JSON.parse(raw) as User;
      if (parsed && parsed.id && parsed.email && parsed.role) return parsed;
      return null;
    } catch {
      return null;
    }
  }
}

// --- public helpers ---
export function getSession(): User | null {
  if (typeof window === "undefined") return null;
  // prefer localStorage
  const ls = localStorage.getItem(STORAGE_KEY);
  if (ls) {
    // ls may be stored as base64 or JSON — handle both
    if (ls.startsWith("{")) {
      try {
        const p = JSON.parse(ls) as User;
        if (p.id) return p;
      } catch {}
    } else {
      const d = decodeSession(ls);
      if (d) return d;
    }
  }
  // fallback cookie
  const c = getCookie(COOKIE_KEY);
  if (c) return decodeSession(c);
  return null;
}

export function getUser(): User | null {
  return getSession();
}

export function getRole(): Role | null {
  const u = getSession();
  return u ? u.role : null;
}

export function hasRole(role: Role | Role[]): boolean {
  const current = getRole();
  if (!current) return false;
  if (Array.isArray(role)) return role.includes(current);
  return current === role;
}

export function setSession(user: User) {
  const encoded = encodeSession(user);
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, encoded);
    // also store JSON for debugging
    localStorage.setItem(`${STORAGE_KEY}_json`, JSON.stringify(user));
  }
  setCookie(COOKIE_KEY, encoded, 7);
  // also set a plain role cookie for middleware/server reads if needed
  setCookie("aic_role", user.role, 7);
}

export function clearSession() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(`${STORAGE_KEY}_json`);
  }
  deleteCookie(COOKIE_KEY);
  deleteCookie("aic_role");
}

export function findUserByEmail(email: string): User | undefined {
  return MOCK_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase().trim());
}

export function getUserByRole(role: Role): User | undefined {
  return MOCK_USERS.find((u) => u.role === role);
}
