import { RoleGuard } from "@/components/auth/RoleGuard";

export default function AppGroupLayout({ children }: { children: React.ReactNode }) {
  return <RoleGuard>{children}</RoleGuard>;
}
