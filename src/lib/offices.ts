import type { Role } from "./auth";
import { ROLE_LABELS } from "./auth";

export const OFFICES: Record<Role, { label: string; capabilities: string[] }> = {
  PASTOR: {
    label: "Senior Pastor",
    capabilities: ["sermon:edit", "members:view", "members:edit", "announcements:send", "attendance:view", "communications:send", "reports:view", "treasury:view"],
  },
  MEMBER: {
    label: "Member",
    capabilities: ["bible:read", "sermons:view", "prayer:read", "giving:make", "announcements:view", "profile:edit"],
  },
  YOUTH: {
    label: "Youth",
    capabilities: ["bible:read", "sermons:view", "prayer:read", "youth:view", "announcements:view", "profile:edit"],
  },
  YOUTH_LEADER: {
    label: "Youth Leader",
    capabilities: ["youth:manage", "attendance:take", "communications:send", "bible:read", "sermons:view", "announcements:view", "profile:edit"],
  },
  WOMENS_MINISTRY: {
    label: "Women's Ministry",
    capabilities: ["events:view", "prayer:read", "attendance:view", "announcements:send", "bible:read", "sermons:view", "profile:edit"],
  },
  SUNDAY_SCHOOL: {
    label: "Sunday School Supt.",
    capabilities: ["classes:manage", "attendance:take", "curriculum:view", "communications:send", "bible:read", "sermons:view", "profile:edit"],
  },
  TREASURY: {
    label: "Treasury Steward",
    capabilities: ["offerings:view", "giving:reports", "budgets:view", "mpesa:reconcile", "bible:read", "sermons:view", "members:view", "profile:edit"],
  },
  ADMIN: {
    label: "Admin",
    capabilities: ["*"],
  },
};

export type Capability = string;

export function hasCapability(role: Role | null, capability: Capability): boolean {
  if (!role) return false;
  const office = OFFICES[role];
  if (!office) return false;
  if (office.capabilities.includes("*")) return true;
  return office.capabilities.includes(capability);
}

export function getOfficeLabel(role: Role): string {
  return OFFICES[role]?.label ?? ROLE_LABELS[role] ?? role;
}
