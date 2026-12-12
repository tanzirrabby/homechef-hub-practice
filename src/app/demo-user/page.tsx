"use client";

import Image from "next/image";
import { useState } from "react";
import { Language } from "@/types";
import { cn } from "@/lib/utils";
import { TopBar } from "@/components/layout/top-bar";
import { BottomTabBar } from "@/components/layout/bottom-tab-bar";
import { USERS, CHEF_PROFILES, REGULATION_CHUNKS, CHECKLIST_ITEMS, MENU_ITEMS, AI_AUDIT_LOG, ADMIN_ACTION_LOG } from "@/data/seed-data";

export default function DemoUserPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(1);
  const [language, setLanguage] = useState<Language>("en");
  const [chefId, setChefId] = useState<string>('c1'); // Rahima by default
  const [complianceAnswer, setComplianceAnswer] = useState<string>('');
  const [pricingResult, setPricingResult] = useState<{ cost: number; suggested: number; margin: number } | null>(null);
  const [cateringQuote, setCateringQuote] = useState<{ items: any[]; total: number; shoppingList: any[]; timeline: any[] } | null>(null);
  const [promoCaption, setPromoCaption] = useState<{ en: string; bn: string } | null>(null);
  const [auditEntry, setAuditEntry] = useState<any>(null);

  const chefs = CHEF_PROFILES;
  const user = USERS.find(u => u.id === `u${chefId.slice(-1)}`);

  const goToStep = (nextStep: 1 | 2 | 3 | 4 | 5 | 6 | 7) => setStep(nextStep);

  const handleCompliance = () => {
    // Find regulation chunk for Rahima's checklist
    const chefChecklist = CHECKLIST_ITEMS.filter((ci) => ci.chefId === chefId);
    const regulation = REGULATION_CHUNKS.find((r) => r.id === chefChecklist[0]?.regulationChunkId);

    let answer = '';
    if (regulation) {
      answer = `Based on ${regulation.title} (${regulation.section}): ${regulation.content.substring(0, 200)}...`;
    } else {
      answer = "I don't know, check with your local health department.";
    }
    setComplianceAnswer(answer);

    // Log audit entry
    setAuditEntry({
      id: `a${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: 'chef',
      actorRole: 'chef',
      action: 'compliance_query',
      targetType: 'compliance_document',
      targetId: 'demo',
      model: 'claude-3-5-sonnet',
      promptVersion: 'v1.0',
      prompt: 'Compliance question for chef Rahima',
      response: answer,
      sources: regulation ? [regulation.id] : [],
      status: 'success'
    });
    setStep(3);
  };

  const handlePricing = () => {
    // Calculate pricing for Chicken Biryani
    const biryani = MENU_ITEMS.find((m) => m.id === 'm1' && m.chefId === 'c1');
    if (biryani) {
      const costPerServing = biryani.costPerServing;
      const suggestedPrice = Math.round(costPerServing * 3); // 3x markup
      const margin = Math.round(((suggestedPrice - costPerServing) / suggestedPrice) * 100);

      setPricingResult({ cost: costPerServing, suggested: suggestedPrice, margin });
      setStep(4);
    }
  };

  const handleConfirmPrice = () => {
    if (pricingResult) {
      // Log the confirmation
      setAuditEntry({
        id: `a${Date.now()}`,
        timestamp: new Date().toISOString(),
        actor: 'chef',
        actorRole: 'chef',
        action: 'pricing_confirmation',
        targetType: 'menu_item',
        targetId: 'm1',
        model: 'claude-3-5-sonnet',
        promptVersion: 'v1.2',
        prompt: 'Confirm pricing for Chicken Biryani',
        response: `Confirmed. Setting price to $${pricingResult.suggested}. Margin target ${pricingResult.margin}%.`,
        sources: [],
        status: 'success'
      });
    }
    setStep(5);
  };

  const handleCatering = () => {
    // Generate catering quote for Eid party, 40 guests, halal, 2 vegetarian
    const isBengali = chefs.find(c => c.id === chefId)?.cuisine === 'Bengali';
    const menuItems = isBengali
      ? [{ menuItemId: 'm1', name: 'Chicken Biryani', quantity: 20 }]
      : [{ menuItemId: 'm7', name: 'Kebab Platter', quantity: 20 }];

    const total = menuItems.reduce((sum, item) => {
      const mi = MENU_ITEMS.find((m) => m.id === item.menuItemId);
      return sum + (mi?.price || 0) * (item.quantity || 1);
    }, 0);

    const shoppingList = [
      { ingredientId: 'i1', name: 'Basmati Rice', quantity: 8, unit: 'kg', estimatedCost: 14.40 },
      { ingredientId: 'i2', name: 'Chicken Thighs', quantity: 6, unit: 'kg', estimatedCost: 27.00 },
    ];

    const timeline = [
      { day: 'Day 1', tasks: ['Marinate meat', 'Prepare spices'] },
      { day: 'Day 2', tasks: ['Cook biryani', 'Package for delivery'] },
      { day: 'Day 3', tasks: ['Deliver to customers'] }
    ];

    setCateringQuote({ items: menuItems, total, shoppingList, timeline });
    setStep(6);
  };

  const handlePromo = () => {
    // Generate bilingual promo caption
    const enCaption = `Authentic ${chefs.find(c => c.id === chefId)?.businessName} specialty - perfect for family gatherings!`;
    const bnCaption = `অমীয়-${chefs.find(c => c.id === chefId)?.businessName} এর ট秘訣 - পরিবারের জন্য বহিْر ocasión!`;

    setPromoCaption({ en: enCaption, bn: bnCaption });

    // Log audit entry
    setAuditEntry({
      id: `a${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: 'chef',
      actorRole: 'chef',
      action: 'promo_generation',
      targetType: 'promo_post',
      targetId: 'p1',
      model: 'claude-3-5-sonnet',
      promptVersion: 'v1.3',
      prompt: 'Generate bilingual promo caption',
      response: `Caption EN: "${enCaption}". Caption BN: "${bnCaption}"`,
      sources: [],
      status: 'success'
    });

    setStep(7);
  };

  const steps = [
    { number: 1, title: 'Chef Onboarding', description: 'Select your chef profile and language preference' },
    { number: 2, title: 'Compliance Checklist', description: 'Answer compliance questions from regulation excerpts' },
    { number: 3, title: 'AI Pricing', description: 'Calculate cost per serving and suggested price' },
    { number: 4, title: 'Price Confirmation', description: 'Confirm the AI-suggested price' },
    { number: 5, title: 'Catering Quote', description: 'Generate a 40-guest catering quote' },
    { number: 6, title: 'Bilingual Promo', description: 'Generate English + Bangla caption' },
    { number: 7, title: 'Audit Review', description: 'View resulting audit entries' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopBar language={language} setLanguage={setLanguage} />
      <main className="flex-1 px-4 py-6 sm:px-6">
        <section className="mb-8">
          <h1 className="text-3xl font-bold text-primary">7-Step Guided Demo</h1>
          <p className="text-muted-foreground mb-4">
            Walk through the HomeChef Hub experience as chef Rahima. Click each step to continue.
          </p>
        </section>

        <section className="mb-8 steps-navigation">
          {steps.map((s) => (
            <div
              key={s.number}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-md border",
                step >= s.number ? "bg-primary/10 text-primary border-primary" : "bg-border border-muted-foreground/20"
              )}
            >
              <span className="font-medium text-sm">
                {s.number}. {s.title}
              </span>
            </div>
          ))}
        </section>

        {step === 1 && (
          <div className="p-6 rounded-xl bg-card border">
            <h3 className="text-xl font-semibold text-primary mb-4">Step 1: Chef Onboarding</h3>
            <p className="text-muted-foreground mb-4">
              Select chef Rahima (or switch to another chef using the language switcher).
            </p>
            <div className="grid grid-cols-2 gap-3">
              {USERS.map((user) => (
                <button
                  key={user.id}
                  onClick={() => setChefId(`u${user.id.slice(-1)}`)}
                  className={cn(
                    "rounded-md px-4 py-2 text-sm font-medium transition-colors",
                    user.role === 'chef' && "bg-primary text-primary-foreground"
                  )}
                >
                  {user.name} ({user.language})
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(2)}
              className="mt-4 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Continue →
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="p-6 rounded-xl bg-card border">
            <h3 className="text-xl font-semibold text-primary mb-4">Step 2: Compliance Checklist</h3>
            <p className="text-muted-foreground mb-4">
              Answer a compliance question from Rahima's checklist based on regulation excerpts.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CHECKLIST_ITEMS
                .filter((ci) => ci.chefId === chefId)
                .slice(0, 2)
                .map((item) => (
                  <div key={item.id} className="p-4 rounded-xl bg-border border rounded">
                    <h4 className="font-medium text-primary">{item.question}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      Regulation: {item.regulationChunkId}
                    </p>
                    <p className="mt-2 text-sm">
                      Answer: <span className="font-medium">{item.answer}</span>
                    </p>
                    <button
                      onClick={() => setStep(3)}
                      className="mt-2 inline-flex items-center rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      View Regulation →
                    </button>
                  </div>
                ))}
            </div>

            <div className="mt-6">
              <p className="text-muted-foreground text-sm">
                {"Not legal advice, verify with official sources"}
              </p>
            </div>

            <button
              onClick={handleCompliance}
              className="mt-4 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Submit Compliance Answer →
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="p-6 rounded-xl bg-card border">
            <h3 className="text-xl font-semibold text-primary mb-4">Step 3: Compliance Answer</h3>
            <p className="text-muted-foreground mb-4">{complianceAnswer}</p>
            <button
              onClick={() => setStep(4)}
              className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Continue to Pricing →
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="p-6 rounded-xl bg-card border">
            <h3 className="text-xl font-semibold text-primary mb-4">Step 4: AI Pricing</h3>
            <p className="text-muted-foreground mb-4">
              Calculate cost per serving and suggested price for Chicken Biryani.
            </p>

            {pricingResult && (
              <div className="p-4 rounded-xl bg-border border">
                <p className="font-medium">Cost per serving: ${pricingResult.cost}</p>
                <p className="font-medium">Suggested price: $${pricingResult.suggested}</p>
                <p className="font-medium">Margin: ${pricingResult.margin}%</p>
              </div>
            )}

            <button onClick={handlePricing} className="mb-3 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors">
              Calculate Price →
            </button>
            <button onClick={handleConfirmPrice} className="inline-flex items-center rounded-md bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/90 transition-colors">
              Confirm Price →
            </button>
          </div>
        )}

        {step === 5 && (
          <div className="p-6 rounded-xl bg-card border">
            <h3 className="text-xl font-semibold text-primary mb-4">Step 5: Catering Quote</h3>
            <p className="text-muted-foreground mb-4">
              Generate a catering quote for Eid party, 40 guests, halal, 2 vegetarian.
            </p>

            {cateringQuote && (
              <div className="space-y-4">
                <p className="font-medium">Total Price: $${cateringQuote.total}</p>
                <p className="font-medium">Menu Items: {cateringQuote.items.map((i: any) => `${i.quantity}x ${i.name}`).join(', ')}</p>
                <h4>Shopping List:</h4>
                <ul>
                  {cateringQuote.shoppingList.map((item: any) => (
                    <li key={item.ingredientId}>
                      {item.quantity} {item.unit} {item.name} - ${item.estimatedCost}
                    </li>
                  ))}
                </ul>
                <h4>Prep Timeline:</h4>
                <ul>
                  {cateringQuote.timeline.map((day: any) => (
                    <li key={day.day}>
                      <strong>{day.day}:</strong> {day.tasks.join(', ')}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              onClick={handleCatering}
              className="mt-4 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Generate Quote →
            </button>
          </div>
        )}

        {step === 6 && (
          <div className="p-6 rounded-xl bg-card border">
            <h3 className="text-xl font-semibold text-primary mb-4">Step 6: Bilingual Promo</h3>
            <p className="text-muted-foreground mb-4">
              Generate English + Bangla caption for the dish.
            </p>

            {promoCaption && (
              <div className="space-y-4">
                <p className="font-medium text-lg">English: {promoCaption.en}</p>
                <p className="font-medium text-lg">Bangla: {promoCaption.bn}</p>
                <p className="text-xs text-muted-foreground">
                  {"Chef must confirm before saving"}
                </p>
              </div>
            )}

            <button
              onClick={handlePromo}
              className="mt-4 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Generate Caption →
            </button>
          </div>
        )}

        {step === 7 && (
          <div className="p-6 rounded-xl bg-card border">
            <h3 className="text-xl font-semibold text-primary mb-4">Step 7: Audit Review</h3>
            <p className="text-muted-foreground mb-4">
              The following audit entries were created during this demo session:
            </p>

            {auditEntry && (
              <div className="p-4 rounded-xl bg-border border rounded">
                <p className="font-medium">Action: {auditEntry.action}</p>
                <p className="text-xs text-muted-foreground">Timestamp: {auditEntry.timestamp}</p>
                <p className="text-xs">Target: {auditEntry.targetType} - {auditEntry.targetId}</p>
                <p className="text-xs">Status: {auditEntry.status}</p>
                {auditEntry.sources?.length && (
                  <p className="text-xs mt-1">Sources: {auditEntry.sources.join(', ')}</p>
                )}
              </div>
            )}

            <button
              onClick={() => setStep(1)}
              className="mt-4 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Restart Demo →
            </button>
          </div>
        )}
      </main>
      <BottomTabBar language={language} setLanguage={setLanguage} />
    </div>
  );
}