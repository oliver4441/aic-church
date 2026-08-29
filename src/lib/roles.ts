import type { Role } from "./auth";

export type NavItem = {
  label: string;
  icon: string;
  href: string;
};

// Common routes accessible to all authenticated roles
const COMMON_ROUTES = ["/bible", "/sermons", "/connect", "/profile", "/notifications"];

export const ROLE_HOME: Record<Role, string> = {
  MEMBER: "/",
  YOUTH: "/youth",
  YOUTH_LEADER: "/dashboard/youth-leader",
  WOMENS_MINISTRY: "/dashboard/womens",
  SUNDAY_SCHOOL: "/dashboard/sunday-school",
  TREASURY: "/dashboard/treasury",
  PASTOR: "/dashboard/pastor",
  ADMIN: "/dashboard",
};

// Role -> allowed routes (prefix match). ADMIN = all.
export const ROLE_ROUTES: Record<Role, string[]> = {
  MEMBER: ["/", "/bible", "/sermons", "/connect", "/profile", "/announcements", "/youth", "/home", "/notifications", "/offerings", "/church-info", "/prayer"],
  YOUTH: ["/", "/youth", "/bible", "/sermons", "/connect", "/profile", "/announcements", "/home", "/notifications", "/church-info", "/prayer"],
  YOUTH_LEADER: [
    "/",
    "/youth",
    "/dashboard/youth-leader",
    "/attendance",
    "/bible",
    "/sermons",
    "/connect",
    "/profile",
    "/announcements",
    "/communications",
    "/home",
    "/notifications",
  ],
  WOMENS_MINISTRY: [
    "/",
    "/dashboard/womens",
    "/bible",
    "/sermons",
    "/connect",
    "/profile",
    "/announcements",
    "/womens",
    "/home",
    "/notifications",
  ],
  SUNDAY_SCHOOL: [
    "/",
    "/dashboard/sunday-school",
    "/attendance",
    "/bible",
    "/sermons",
    "/connect",
    "/profile",
    "/announcements",
    "/sunday-school",
    "/home",
    "/notifications",
  ],
  TREASURY: [
    "/",
    "/dashboard/treasury",
    "/treasury",
    "/reports",
    "/offerings",
    "/members",
    "/bible",
    "/sermons",
    "/connect",
    "/profile",
    "/announcements",
    "/home",
    "/notifications",
  ],
  PASTOR: [
    "/",
    "/dashboard",
    "/dashboard/pastor",
    "/sermon",
    "/members",
    "/communications",
    "/attendance",
    "/treasury",
    "/announcements",
    "/bible",
    "/sermons",
    "/connect",
    "/profile",
    "/reports",
    "/offerings",
    "/home",
    "/notifications",
    "/church-info",
    "/prayer",
  ],
  ADMIN: ["*"],

};

// Bottom nav items per role — max 5, mobile-first, Material Symbols
export const NAV_BY_ROLE: Record<Role, NavItem[]> = {
  MEMBER: [
    { label: "Home", icon: "home", href: "/" },
    { label: "Bible", icon: "menu_book", href: "/bible" },
    { label: "Sermons", icon: "play_circle", href: "/sermons" },
    { label: "Connect", icon: "groups", href: "/connect" },
    { label: "Profile", icon: "person", href: "/profile" },
  ],
  YOUTH: [
    { label: "Home", icon: "home", href: "/youth" },
    { label: "Bible", icon: "menu_book", href: "/bible" },
    { label: "Sermons", icon: "play_circle", href: "/sermons" },
    { label: "Connect", icon: "groups", href: "/connect" },
    { label: "Profile", icon: "person", href: "/profile" },
  ],
  YOUTH_LEADER: [
    { label: "Dashboard", icon: "dashboard", href: "/dashboard/youth-leader" },
    { label: "Attendance", icon: "how_to_reg", href: "/attendance" },
    { label: "Youth", icon: "groups", href: "/youth" },
    { label: "Comms", icon: "campaign", href: "/communications" },
    { label: "Profile", icon: "person", href: "/profile" },
  ],
  WOMENS_MINISTRY: [
    { label: "Home", icon: "home", href: "/dashboard/womens" },
    { label: "Bible", icon: "menu_book", href: "/bible" },
    { label: "Events", icon: "event", href: "/announcements" },
    { label: "Connect", icon: "groups", href: "/connect" },
    { label: "Profile", icon: "person", href: "/profile" },
  ],
  SUNDAY_SCHOOL: [
    { label: "Home", icon: "home", href: "/dashboard/sunday-school" },
    { label: "Attendance", icon: "how_to_reg", href: "/attendance" },
    { label: "Bible", icon: "menu_book", href: "/bible" },
    { label: "Connect", icon: "groups", href: "/connect" },
    { label: "Profile", icon: "person", href: "/profile" },
  ],
  TREASURY: [
    { label: "Dashboard", icon: "dashboard", href: "/dashboard/treasury" },
    { label: "Offerings", icon: "payments", href: "/treasury" },
    { label: "Reports", icon: "analytics", href: "/reports" },
    { label: "Members", icon: "groups", href: "/members" },
    { label: "Profile", icon: "person", href: "/profile" },
  ],
  PASTOR: [
    { label: "Dashboard", icon: "dashboard", href: "/dashboard/pastor" },
    { label: "Sermon", icon: "edit_note", href: "/sermon" },
    { label: "Members", icon: "groups", href: "/members" },
    { label: "Comms", icon: "campaign", href: "/communications" },
    { label: "Profile", icon: "person", href: "/profile" },
  ],
  ADMIN: [
    { label: "Dashboard", icon: "dashboard", href: "/dashboard" },
    { label: "Members", icon: "groups", href: "/members" },
    { label: "Treasury", icon: "payments", href: "/treasury" },
    { label: "Comms", icon: "campaign", href: "/communications" },
    { label: "Profile", icon: "person", href: "/profile" },
  ],
};

export function getNavForRole(role: Role | null): NavItem[] {
  if (!role || !NAV_BY_ROLE[role]) return NAV_BY_ROLE.MEMBER;
  return NAV_BY_ROLE[role];
}

export function getHomeForRole(role: Role | null): string {
  if (!role || !ROLE_HOME[role]) return "/";
  return ROLE_HOME[role];
}

export function isRouteAllowed(role: Role | null, pathname: string): boolean {
  if (!role) return false;
  if (role === "ADMIN") return true;
  const allowed = ROLE_ROUTES[role] ?? [];
  if (allowed.includes("*")) return true;
  // exact or prefix match
  // normalize: ensure pathname without trailing slash (except root)
  const path = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
  for (const route of allowed) {
    if (route === "/") {
      if (path === "/") return true;
      continue;
    }
    if (path === route || path.startsWith(route + "/")) return true;
  }
  // also allow common public routes "/" and "/login"
  if (path === "/login" || path === "/") return true;
  // allow prefix of common routes implicitly already covered, but keep
  if (COMMON_ROUTES.some((r) => path === r || path.startsWith(r + "/"))) {
    // only if role's list includes it — otherwise deny
    return false;
  }
  return false;
}
