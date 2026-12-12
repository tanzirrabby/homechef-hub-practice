import { useState, useEffect } from "react";
import { Language } from "@/types";

export function LanguageSwitcher(props: {
  language: Language;
  onChange: (lang: Language) => void;
}) {
  const { language, onChange } = props;

  useEffect(() => {
    localStorage.setItem("user-language", language);
  }, [language]);

  return (
    <div className="relative">
      <select
        value={language}
        onChange={(e) => onChange(e.target.value as Language)}
        className="rounded-md border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        aria-label="Select language"
      >
        <option value="en">English</option>
        <option value="bn">Bangla</option>
        <option value="es">Español</option>
        <option value="ar">العربية</option>
      </select>
    </div>
  );
}