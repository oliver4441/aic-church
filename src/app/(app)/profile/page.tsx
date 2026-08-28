"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

export default function Profile() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Profile" icon="person" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-6">
        <NeoCard className="p-6 text-center">
          <div className="size-24 rounded-full mx-auto neo-raised bg-primary-container text-on-primary-container flex items-center justify-center mb-3">
            <span className="material-symbols-outlined text-5xl">person</span>
          </div>
          <h2 className="text-xl font-bold text-on-surface">Sarah Kamau</h2>
          <p className="text-sm text-on-surface-variant">Member since 2021</p>
          <p className="text-xs text-primary font-semibold mt-1">Elder</p>
        </NeoCard>

        <section>
          <SectionTitle title="Settings" />
          <div className="flex flex-col gap-2">
            {[
              { icon: "notifications", label: "Notifications" },
              { icon: "lock", label: "Privacy & Security" },
              { icon: "language", label: "Language" },
              { icon: "dark_mode", label: "Appearance" },
              { icon: "help", label: "Help & Support" },
              { icon: "logout", label: "Sign out" },
            ].map((item) => (
              <NeoCard key={item.label} className="p-4 flex items-center gap-3">
                <div className="size-10 rounded-full neo-raised flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-lg">{item.icon}</span>
                </div>
                <span className="flex-1 text-sm font-semibold text-on-surface">{item.label}</span>
                <span className="material-symbols-outlined text-on-surface-variant text-lg">chevron_right</span>
              </NeoCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
