"use client";

import Image from "next/image";
import { useState } from "react";
import { Language } from "@/types";
import { cn } from "@/lib/utils";
import { TopBar } from "@/components/layout/top-bar";
import { BottomTabBar } from "@/components/layout/bottom-tab-bar";
import { USERS, CHEF_PROFILES, AI_AUDIT_LOG, ADMIN_ACTION_LOG, REGULATION_CHUNKS, CHECKLIST_ITEMS } from "@/data/seed-data";

export default function AdminPage() {
  const [language, setLanguage] = useState<Language>("en");
  const [view, setView] = useState<'chefs' | 'orders' | 'audit' | 'documents' | 'actions'>('chefs');
  const [search, setSearch] = useState("");
  const [selectedChef, setSelectedChef] = useState<string | null>(null);

  const chefs = CHEF_PROFILES;
  const filteredChefs = search
    ? chefs.filter(c =>
        c.businessName.toLowerCase().includes(search.toLowerCase()) ||
        c.cuisine.toLowerCase().includes(search.toLowerCase())
      )
    : chefs;

  const getChefName = (chefId: string) => {
    const chef = chefs.find(c => c.id === chefId);
    return chef ? chef.businessName : 'Unknown';
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar language={language} setLanguage={setLanguage} />
      <main className="flex-1 px-4 py-6 sm:px-6">
        <section className="mb-6">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold text-primary">Admin Review Queue</h1>
            <span className="text-xs text-muted-foreground">
              {"Not legal advice, verify with official sources"}
            </span>
          </div>
          <p className="text-muted-foreground mt-1">
            Review compliance documents, chef verification status, and audit history.
          </p>
        </section>

        {/* Chefs view */}
        {view === 'chefs' && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredChefs.map((chef) => (
              <div
                key={chef.id}
                className="p-4 rounded-xl bg-card hover:bg-card/90 transition-colors shadow-sm border"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center">
                    {chef.verified ? '✓' : '⚠'}
                  </div>
                  <div>
                    <h3 className="font-medium text-primary">{chef.businessName}</h3>
                    <p className="text-sm text-muted-foreground">{chef.cuisine} cuisine</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${chef.verified ? "text-green-600" : "text-red-600"}`}>
                    {chef.verified ? 'Verified' : 'Pending'}
                  </span>
                  {chef.verificationStatus === 'pending' && (
                    <button
                      onClick={() => setSelectedChef(chef.id)}
                      className="text-xs text-blue-600 hover:underline"
                    >
                      Review
                    </button>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {chef.licenseExpiry ? `License expires: ${new Date(chef.licenseExpiry).toLocaleDateString()}` : 'No license on file'}
                </p>
              </div>
            ))}
          </section>
        )}

        {/* Orders view */}
        {view === 'orders' && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <h3 className="text-xl font-bold text-primary mb-4">Recent Orders</h3>
            <div className="space-y-3">
              {AI_AUDIT_LOG
                .filter((a) => a.action === 'order_creation')
                .slice(0, 5)
                .map((log) => (
                  <div key={log.id} className="p-3 rounded-xl bg-border border rounded">
                    <p className="text-xs text-muted-foreground">{log.targetId}</p>
                  </div>
                ))}
            </div>
          </section>
        )}

        {/* Audit view */}
        {view === 'audit' && (
          <section className="h-[500px] overflow-y-auto">
            <h3 className="text-xl font-bold text-primary mb-4">Audit Log</h3>
            <div className="space-y-3">
              {AI_AUDIT_LOG.slice(0, 10).map((log) => (
                <div key={log.id} className="p-3 rounded-xl bg-border border rounded">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-medium">{log.action}</p>
                    <p className="text-xs text-muted-foreground">{log.timestamp}</p>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {log.targetType}: {log.targetId}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Admin actions view */}
        {view === 'actions' && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <h3 className="text-xl font-bold text-primary mb-4">Recent Admin Actions</h3>
            <div className="space-y-3">
              {ADMIN_ACTION_LOG.slice(0, 10).map((action) => (
                <div key={action.id} className="p-3 rounded-xl bg-border border rounded">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-medium">{action.action}</p>
                    <p className="text-xs text-muted-foreground">{action.timestamp}</p>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {action.targetType}: {action.targetId}
                  </p>
                  {action.reason && (
                    <p className="mt-1 text-xs">{action.reason}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Documents view */}
        {view === 'documents' && selectedChef && (
          <section className="mt-8">
            <h3 className="text-2xl font-bold text-primary mb-6">
              Compliance Documents - {getChefName(selectedChef)}
            </h3>
            <div className="space-y-4">
              {CHECKLIST_ITEMS
                .filter((ci) => ci.chefId === selectedChef)
                .map((item) => (
                  <div key={item.id} className="p-3 rounded-xl bg-border border rounded">
                    <div className="flex justify-between items-start">
                      <span className="font-medium">{item.question}</span>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded text-xs",
                          item.answer === 'yes' && "bg-green-100 text-green-800",
                          item.answer === 'no' && "bg-red-100 text-red-800"
                        )}
                      >
                        {item.answer}
                      </span>
                    </div>
                    {item.notes && (
                      <p className="mt-1 text-xs text-muted-foreground">{item.notes}</p>
                    )}
                  </div>
                ))}
            </div>
          </section>
        )}
      </main>
      <BottomTabBar language={language} setLanguage={setLanguage} />
    </div>
  );
}