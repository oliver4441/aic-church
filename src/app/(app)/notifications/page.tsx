"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";

const NOTIFICATIONS = [
  {
    id: 1,
    icon: "church",
    title: "Service Reminder",
    body: "Sunday service starts at 9:00 AM. Don't forget to bring a friend!",
    time: "2h ago",
    unread: true,
    color: "bg-primary-container text-on-primary-container",
  },
  {
    id: 2,
    icon: "campaign",
    title: "New Announcement",
    body: "Thanksgiving Service announced for Oct 25th. Special offering will be received.",
    time: "5h ago",
    unread: true,
    color: "bg-tertiary-container text-on-tertiary-container",
  },
  {
    id: 3,
    icon: "volunteer_activism",
    title: "Giving Receipt",
    body: "Your tithe of KES 5,000 has been received. Thank you for your generosity!",
    time: "1d ago",
    unread: false,
    color: "bg-secondary-container text-on-secondary-container",
  },
  {
    id: 4,
    icon: "event",
    title: "Youth Retreat",
    body: "Registration for the Naivasha youth retreat is now open. Register by Oct 31.",
    time: "2d ago",
    unread: false,
    color: "bg-primary-container text-on-primary-container",
  },
  {
    id: 5,
    icon: "how_to_reg",
    title: "Attendance Update",
    body: "You attended Sunday Service on Oct 13. Welcome back!",
    time: "3d ago",
    unread: false,
    color: "bg-surface-container text-on-surface-variant",
  },
];

export default function NotificationsPage() {
  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Notifications" icon="notifications" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-3 animate-page-enter">
        <p className="text-sm text-on-surface-variant mb-2">
          {NOTIFICATIONS.filter((n) => n.unread).length} unread notifications
        </p>

        <div className="flex flex-col gap-3 stagger-children">
        {NOTIFICATIONS.map((n) => (
          <NeoCard
            key={n.id}
            className={`p-4 flex items-start gap-3 ${
              n.unread ? "border-l-4 border-primary" : ""
            }`}
          >
            <div
              className={`size-10 rounded-full ${n.color} flex items-center justify-center shrink-0`}
            >
              <span className="material-symbols-outlined text-lg">{n.icon}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p
                  className={`font-semibold text-sm ${
                    n.unread ? "text-on-surface" : "text-on-surface-variant"
                  }`}
                >
                  {n.title}
                </p>
                <span className="text-[11px] text-on-surface-variant shrink-0 ml-2">
                  {n.time}
                </span>
              </div>
              <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                {n.body}
              </p>
            </div>
            {n.unread && (
              <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0 mt-1.5" />
            )}
          </NeoCard>
        )        )}
        </div>
      </div>
    </main>
  );
}