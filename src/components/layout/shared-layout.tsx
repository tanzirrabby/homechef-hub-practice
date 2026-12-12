"use client";

import { useEffect } from "react";

export function SharedLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Set up language preference from localStorage or default to 'en'
    const savedLang = localStorage.getItem("user-language");
    if (savedLang) {
      document.documentElement.lang = savedLang;
    }
  }, []);

  return <div className="min-h-screen bg-background text-foreground">{children}</div>;
}