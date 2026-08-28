"use client";
import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { NeoCard } from "@/components/ui/NeoCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

const SCRIPTURE_BOOKS = ["Genesis", "Exodus", "Psalms", "Proverbs", "Isaiah", "Matthew", "John", "Romans", "Philippians", "Revelation"];

export default function SermonEntry() {
  const [title, setTitle] = useState("Walking in Faith");
  const [passage, setPassage] = useState("Hebrews 11:1-12:3");
  const [body, setBody] = useState("Faith is the substance of things hoped for, the evidence of things not seen...");

  return (
    <main className="min-h-screen bg-background text-on-background pb-24">
      <PageHeader title="Sermon Entry" icon="edit_note" subtitle="October 20, 2024" />

      <div className="px-6 pt-6 max-w-2xl mx-auto flex flex-col gap-5">
        <section>
          <h2 className="text-2xl font-semibold text-on-surface mb-1">New Sermon</h2>
          <p className="text-sm text-on-surface-variant">Compose and publish your message</p>
        </section>

        <NeoCard className="p-5 space-y-4">
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-2">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl neo-pressed bg-background text-on-surface font-semibold outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-2">Scripture Passage</label>
            <input
              type="text"
              value={passage}
              onChange={(e) => setPassage(e.target.value)}
              className="w-full px-4 py-3 rounded-xl neo-pressed bg-background text-on-surface outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-on-surface-variant block mb-2">Sermon Body</label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={8}
              className="w-full px-4 py-3 rounded-xl neo-pressed bg-background text-on-surface outline-none resize-none"
            />
          </div>
        </NeoCard>

        <section>
          <SectionTitle title="Quick Tags" />
          <div className="flex flex-wrap gap-2">
            {["Faith", "Grace", "Prayer", "Salvation", "Hope", "Worship", "Discipleship"].map((tag) => (
              <span key={tag} className="px-3 py-1.5 rounded-full neo-raised text-xs font-semibold text-on-surface">
                {tag}
              </span>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-3">
          <button className="neo-raised neo-interactive py-3 rounded-xl font-semibold text-on-surface" type="button">
            Save Draft
          </button>
          <button className="bg-primary text-on-primary neo-raised neo-interactive py-3 rounded-xl font-semibold" type="button">
            Publish
          </button>
        </div>
      </div>
    </main>
  );
}
