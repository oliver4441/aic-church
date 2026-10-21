"use client";
import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center bg-surface-container-high p-1 rounded-full text-xs font-semibold neo-pressed">
      <button
        onClick={() => setLanguage("en")}
        className={`px-2.5 py-1 rounded-full transition-all ${
          language === "en"
            ? "bg-primary text-on-primary shadow-sm"
            : "text-on-surface-variant hover:text-on-surface"
        }`}
        type="button"
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("sw")}
        className={`px-2.5 py-1 rounded-full transition-all ${
          language === "sw"
            ? "bg-primary text-on-primary shadow-sm"
            : "text-on-surface-variant hover:text-on-surface"
        }`}
        type="button"
      >
        SW
      </button>
    </div>
  );
}
