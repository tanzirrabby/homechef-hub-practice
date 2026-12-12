"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Language } from "@/types";
import { LanguageSwitcher } from "@/components/language-switcher";

interface BottomTabBarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export function BottomTabBar({ language, setLanguage }: BottomTabBarProps) {
  const [activeTab, setActiveTab] = useState<
    'home' | 'orders' | 'catering' | 'promo' | 'profile'
  >('home');

  const tabs = [
    { key: 'home', label: 'Home', icon: '🏠' },
    { key: 'orders', label: 'Orders', icon: '📦' },
    { key: 'catering', label: 'Catering', icon: '🍽️' },
    { key: 'promo', label: 'Promo', icon: '📢' },
    { key: 'profile', label: 'Profile', icon: '👤' },
  ];

  return (
    <footer className="border-t border-border bg-background p-3 flex items-center justify-between sm:px-6 flex-wrap">
      <div className="flex items-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
            className={cn(
              "rounded-md px-3 py-1.5 text-sm font-medium transition-colors hover:bg-accent hover-accent/30",
              activeTab === tab.key && "bg-accent/20 text-accent-foreground",
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <LanguageSwitcher language={language} onChange={setLanguage} />
        <a href="/" className="text-xs font-medium hover:underline text-muted-foreground">
          Home
        </a>
      </div>
    </footer>
  );
}