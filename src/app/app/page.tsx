"use client";

import { useState } from "react";
import { Language } from "@/types";
import { cn } from "@/lib/utils";
import { TopBar } from "@/components/layout/top-bar";
import { BottomTabBar } from "@/components/layout/bottom-tab-bar";

export default function AppPage() {
  const [role, setRole] = useState<'chef' | 'customer' | 'admin'>('customer');
  const [language, setLanguage] = useState<Language>("en");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar language={language} setLanguage={setLanguage} />
      <main className="flex-1 px-4 py-6 sm:px-6">
        <section className="min-h-[500px] flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-primary mb-4">
              {role === 'chef' ? 'Chef Portal' : role === 'customer' ? 'Customer Hub' : 'Admin Review'}
            </h2>
            <p className="text-muted-foreground mb-8">
              Welcome to HomeChef Hub! Select your role to continue.
            </p>
            <div className="flex gap-3 flex-wrap justify-center">
              <button
                onClick={() => setRole('chef')}
                className={cn(
                  "rounded-md px-5 py-3 text-base font-medium transition-colors",
                  role === 'chef' && "bg-primary text-primary-foreground"
                )}
              >
                Chef
              </button>
              <button
                onClick={() => setRole('customer')}
                className={cn(
                  "rounded-md px-5 py-3 text-base font-medium transition-colors",
                  role === 'customer' && "bg-primary text-primary-foreground"
                )}
              >
                Customer
              </button>
              <button
                onClick={() => setRole('admin')}
                className={cn(
                  "rounded-md px-5 py-3 text-base font-medium transition-colors",
                  role === 'admin' && "bg-primary text-primary-foreground"
                )}
              >
                Admin
              </button>
            </div>
          </div>
        </section>
      </main>
      <BottomTabBar language={language} setLanguage={setLanguage} />
    </div>
  );
}