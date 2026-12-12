"use client";

import { useState } from "react";
import { Language } from "@/types";
import { LanguageSwitcher } from "@/components/language-switcher";

interface TopBarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export function TopBar({ language, setLanguage }: TopBarProps) {
  return (
    <header className="border-b border-border bg-background px-4 py-2 flex items-center justify-between sm:px-6">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-semibold">
          <a href="/" className="hover:no-underline text-primary">
            HomeChef Hub
          </a>
        </h1>
      </div>

      <nav className="hidden sm:flex items-center gap-6">
        <a href="/app" className="text-sm font-medium hover:underline">App</a>
        <a href="/compliance" className="text-sm font-medium hover:underline">Compliance</a>
        <a href="/menu" className="text-sm font-medium hover:underline">Menu</a>
        <a href="/orders" className="text-sm font-medium hover:underline">Orders</a>
        <a href="/catering" className="text-sm font-medium hover:underline">Catering</a>
        <a href="/promo" className="text-sm font-medium hover:underline">Promo</a>
      </nav>

      <LanguageSwitcher language={language} onChange={setLanguage} />
    </header>
  );
}