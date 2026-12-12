"use client";

import Image from "next/image";
import { useState } from "react";
import { Language } from "@/types";
import { cn } from "@/lib/utils";
import { TopBar } from "@/components/layout/top-bar";
import { BottomTabBar } from "@/components/layout/bottom-tab-bar";
import { USERS, CHEF_PROFILES, AI_AUDIT_LOG, ADMIN_ACTION_LOG } from "@/data/seed-data";

export default function DemoAdminPage() {
  const [language, setLanguage] = useState<Language>("en");
  const [view, setView] = useState<'documents' | 'actions' | 'chefs'>('documents');
  const [selectedDoc, setSelectedDoc] = useState<any>(null);
  const [action, setAction] = useState<'approve' | 'reject' | 'request_changes'>('approve');

  const chefs = CHEF_PROFILES;

  const handleAction = () => {
    if (!selectedDoc) return;

    let result = '';
    let reason = '';

    switch (action) {
      case 'approve':
        result = 'Document approved. All food safety requirements verified.';
        reason = 'All verification documents valid and up to date.';
        break;
      case 'reject':
        result = 'Document rejected. Missing required information.';
        reason = 'Incomplete compliance documentation';
        break;
      case 'request_changes':
        result = 'Changes requested. Please submit updated documents.';
        reason = 'Document requires updates before approval';
        break;
    }

    // Log audit entry
    const auditEntry = {
      id: `a${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: 'admin',
      actorRole: 'admin',
      action: `document_${action}`,
      targetType: 'compliance_document',
      targetId: selectedDoc.id,
      model: 'claude-3-5-sonnet',
      promptVersion: 'v1.0',
      prompt: `Admin ${action} compliance document for ${selectedDoc.chefId}`,
      response: result,
      sources: [],
      status: 'success'
    };

    setSelectedDoc(null);
    setView('actions');
  };

  const complianceDocuments = [
    {
      id: 'cd1',
      chefId: 'c1',
      type: 'food_safety_cert',
      fileName: 'food-safety-cert.pdf',
      fileUrl: '/docs/sample-food-safety-cert.pdf',
      status: 'pending',
      submittedAt: '2024-01-15',
    },
    {
      id: 'cd2',
      chefId: 'c2',
      type: 'business_license',
      fileName: 'business-license.pdf',
      fileUrl: '/docs/sample-business-license.pdf',
      status: 'pending',
      submittedAt: '2024-02-10',
    },
    {
      id: 'cd3',
      chefId: 'c3',
      type: 'cottage_food_permit',
      fileName: 'cottage-food-permit.pdf',
      fileUrl: '/docs/sample-cottage-food-permit.pdf',
      status: 'pending',
      submittedAt: '2024-03-01',
    },
    {
      id: 'cd4',
      chefId: 'c4',
      type: 'health_dept_approval',
      fileName: 'health-dept-approval.pdf',
      fileUrl: '/docs/sample-health-dept-approval.pdf',
      status: 'pending',
      submittedAt: '2024-04-01',
    },
    {
      id: 'cd5',
      chefId: 'c5',
      type: 'allergen_training',
      fileName: 'allergen-training.pdf',
      fileUrl: '/docs/sample-allergen-training.pdf',
      status: 'pending',
      submittedAt: '2024-05-01',
    },
    {
      id: 'cd6',
      chefId: 'c6',
      type: 'other',
      fileName: 'additional-docs.pdf',
      fileUrl: '/docs/sample-additional-docs.pdf',
      status: 'pending',
      submittedAt: '2024-06-01',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar language={language} setLanguage={setLanguage} />
      <main className="flex-1 px-4 py-6 sm:px-6">
        <section className="mb-6">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold text-primary">Admin Dashboard</h1>
          </div>
          <p className="text-muted-foreground mt-1">
            One-click admin with seeded pending documents
          </p>
        </section>

        {view === 'documents' && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {complianceDocuments.map((doc) => (
              <div
                key={doc.id}
                className="p-4 rounded-xl bg-card hover:bg-card/90 transition-colors shadow-sm border"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center">
                    {doc.status === 'pending' ? '⏳' : doc.status === 'approved' ? '✓' : '✗'}
                  </div>
                  <div>
                    <h3 className="font-medium text-primary">{doc.type.replace(/_/g, ' ')}</h3>
                    <p className="text-sm text-muted-foreground">
                      Chef: {chefs.find((c) => c.id === doc.chefId)?.businessName}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Submitted: {doc.submittedAt}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => setSelectedDoc(doc)}
                    className="text-xs text-blue-600 hover:underline"
                  >
                    Review
                  </button>
                  <span className={`text-xs font-medium ${doc.status === 'pending' ? "text-orange-600" : ""}`}>
                    {doc.status}
                  </span>
                </div>
              </div>
            ))}
          </section>
        )}

        {view === 'documents' && selectedDoc && (
          <section className="mt-8 p-6 rounded-xl bg-card border">
            <h3 className="text-2xl font-bold text-primary mb-4">
              Review Document - {selectedDoc.type.replace(/_/g, ' ')}
            </h3>
            <p className="text-muted-foreground mb-4">
              Chef: {chefs.find((c) => c.id === selectedDoc.chefId)?.businessName}
            </p>
            <p className="text-muted-foreground text-sm mb-6">
              Submitted: {selectedDoc.submittedAt}
            </p>
            <div className="space-y-4">
              <button
                onClick={() => setAction('approve')}
                className={cn(
                  "inline-flex items-center rounded-md px-4 py-2 text-sm font-medium transition-colors",
                  "bg-green-100 text-green-800 hover:bg-green-100/90"
                )}
              >
                Approve
              </button>
              <button
                onClick={() => setAction('reject')}
                className={cn(
                  "inline-flex items-center rounded-md px-4 py-2 text-sm font-medium transition-colors",
                  "bg-red-100 text-red-800 hover:bg-red-100/90"
                )}
              >
                Reject
              </button>
              <button
                onClick={() => setAction('request_changes')}
                className={cn(
                  "inline-flex items-center rounded-md px-4 py-2 text-sm font-medium transition-colors",
                  "bg-yellow-100 text-yellow-800 hover:bg-yellow-100/90"
                )}
              >
                Request Changes
              </button>
            </div>
            <p className="text-xs text-muted-foreground">
              {"Not legal advice, verify with official sources"}
            </p>
          </section>
        )}

        {view === 'actions' && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <h3 className="text-xl font-bold text-primary mb-4">Recent Admin Actions</h3>
            {ADMIN_ACTION_LOG.slice(0, 5).map((action) => (
              <div
                key={action.id}
                className="p-3 rounded-xl bg-border border rounded"
              >
                <div className="flex justify-between items-start">
                  <p className="text-sm font-medium">{action.action}</p>
                  <p className="text-xs text-muted-foreground">{action.timestamp}</p>
                </div>
                <p className="mt-1 text-xs">
                  {action.targetType}: {action.targetId}
                </p>
                {action.reason && (
                  <p className="mt-1 text-xs">{action.reason}</p>
                )}
              </div>
            ))}
          </section>
        )}

        {view === 'chefs' && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {chefs.map((chef) => (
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
                <p className="text-xs text-muted-foreground">
                  License: {chef.licenseNumber} (expires: {chef.licenseExpiry || 'N/A'})
                </p>
              </div>
            ))}
          </section>
        )}
      </main>
      <BottomTabBar language={language} setLanguage={setLanguage} />
    </div>
  );
}