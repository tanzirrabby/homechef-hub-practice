"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Language } from "@/types";
import { TopBar } from "@/components/layout/top-bar";
import { BottomTabBar } from "@/components/layout/bottom-tab-bar";
import { CHEF_PROFILES, CHECKLIST_ITEMS, REGULATION_CHUNKS, USERS } from "@/data/seed-data";

export default function CompliancePage() {
  const [language, setLanguage] = useState<Language>("en");
  const [search, setSearch] = useState("");
  const [selectedChef, setSelectedChef] = useState<string | null>(null);
  const [showChecklist, setShowChecklist] = useState(false);
  const [activeTab, setActiveTab] = useState<'compliance' | 'checklist' | 'documents'>('compliance');

  const chefs = CHEF_PROFILES;
  const filteredChefs = selectedChef
    ? chefs.filter(c => c.id === selectedChef)
    : chefs;

  const handleChefChange = (chefId: string) => {
    setSelectedChef(chefId);
    setShowChecklist(true);
  };

  const filteredRegulations = search
    ? REGULATION_CHUNKS.filter(r =>
        r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.section.toLowerCase().includes(search.toLowerCase())
      )
    : REGULATION_CHUNKS;

  const getChefName = (chefId: string) => {
    const chef = chefs.find(c => c.id === chefId);
    return chef ? chef.businessName : 'Unknown Chef';
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar language={language} setLanguage={setLanguage} />
      <main className="flex-1 px-4 py-6 sm:px-6">
        <section className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-4">Compliance Copilot</h1>
          <p className="text-muted-foreground mb-6">
            Get answers to cottage food regulation questions from California regulations.
            <span className="text-xs text-muted-foreground ml-2">
              {"Not legal advice, verify with official sources"}
            </span>
          </p>
        </section>

        <section className="mb-8">
          <div className="flex gap-2 flex-wrap">
            <div className="relative">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search regulations..."
                className="rounded-md border-input bg-background px-3 py-2 w-64 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
            <button
              onClick={() => setSearch("")}
              className="hidden sm:inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              Clear
            </button>
          </div>
        </section>

        {activeTab === 'compliance' && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRegulations.map((reg) => (
              <div
                key={reg.id}
                className="group p-4 rounded-xl bg-card hover:bg-card/90 transition-colors shadow-sm border"
              >
                <h3 className="text-sm font-medium text-primary truncate">
                  {reg.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-3 mt-1">
                  {reg.content.substring(0, 300)}...
                </p>
                <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{reg.jurisdiction}</span>
                  <span>•</span>
                  <span>{reg.section}</span>
                </div>
              </div>
            ))}
          </section>
        )}

        {activeTab === 'checklist' && selectedChef && (
          <section className="mt-8">
            <h3 className="text-2xl font-bold text-primary mb-6">
              Compliance Checklist - {getChefName(selectedChef)}
            </h3>
            <div className="space-y-3">
              {CHECKLIST_ITEMS
                .filter((ci) => ci.chefId === selectedChef)
                .map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-border border rounded"
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-medium">{item.question}</span>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded text-xs",
                          item.answer === 'yes' && "bg-green-100 text-green-800",
                          item.answer === 'no' && "bg-red-100 text-red-800",
                          item.answer === 'partial' && "bg-yellow-100 text-yellow-800",
                          item.answer === 'unknown' && "bg-gray-100 text-gray-800"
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

        {activeTab === 'documents' && selectedChef && (
          <section className="mt-8">
            <h3 className="text-2xl font-bold text-primary mb-6">
              Compliance Documents - {getChefName(selectedChef)}
            </h3>
            <div className="space-y-3">
              {CHEF_PROFILES
                .filter((c) => c.id === selectedChef)
                .flatMap((chef) => [
                  {
                    id: 'doc1',
                    type: 'food_safety_cert',
                    fileName: 'food-safety-cert.pdf',
                    fileUrl: '/docs/sample-food-safety-cert.pdf',
                    status: 'approved',
                    submittedAt: '2024-01-15',
                    reviewedAt: '2024-01-20',
                    reviewedBy: 'admin1',
                  },
                  {
                    id: 'doc2',
                    type: 'business_license',
                    fileName: 'business-license.pdf',
                    fileUrl: '/docs/sample-business-license.pdf',
                    status: 'pending',
                    submittedAt: '2024-02-10',
                  },
                  {
                    id: 'doc3',
                    type: 'cottage_food_permit',
                    fileName: 'cottage-food-permit.pdf',
                    fileUrl: '/docs/sample-cottage-food-permit.pdf',
                    status: 'rejected',
                    submittedAt: '2024-03-01',
                    reviewedAt: '2024-03-05',
                    reviewedBy: 'admin1',
                    reviewReason: 'Incomplete ingredient listings',
                  },
                ])
                .map((doc) => (
                  <div
                    key={doc.id}
                    className="p-3 rounded-xl bg-border border rounded"
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-medium">{doc.type.replace(/_/g, ' ')}</span>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded text-xs",
                          doc.status === 'approved' && "bg-green-100 text-green-800",
                          doc.status === 'pending' && "bg-yellow-100 text-yellow-800",
                          doc.status === 'rejected' && "bg-red-100 text-red-800"
                        )}
                      >
                        {doc.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Submitted: {doc.submittedAt}
                    </p>
                    {doc.reviewedAt && (
                      <p className="mt-1 text-xs">
                        Reviewed: {doc.reviewedAt} {doc.reviewReason ? `(${doc.reviewReason})` : ''}
                      </p>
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