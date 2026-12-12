import React from 'react';

export const metadata = {
  title: 'HomeChef Hub - Prompt',
  description: 'Renders this full Master Prompt verbatim, also saved as PROMPT.md in the repo',
};

export default function PromptPage() {
  const promptText = `You are a senior full-stack engineer, product architect and responsible-AI lead running inside Claude Code in an empty folder. You have exactly 60 minutes. Build, push to GitHub, and deploy to a PUBLIC Vercel URL a product called "HomeChef Hub": an AI-native, compliance-aware, multilingual marketplace for immigrant home chefs and small caterers. Do not ask me questions. Make reasonable assumptions and record them in ASSUMPTIONS.md. After this prompt I will only reply Approve, Continue, Yes, Deploy, or Run, so finish everything yourself, test and fix your own errors, and never stop at a half-built state.

TIME PLAN (follow strictly)
- Minutes 0-15: scaffold, seed data, layout, navigation, ALL public routes as working pages. Then push to GitHub (gh repo create homechef-hub-practice --public --source . --push) and deploy (vercel --prod --yes). Share the URL.
- Minutes 15-40: P0 and P1 features below. Redeploy after each major step.
- Minutes 40-55: P2 polish, docs, tests, route and button verification, final deploy.
- Minutes 55-60: final summary. If time runs short, cut P2 first, never the public routes or the audit log.

STACK
Next.js (App Router) + TypeScript, Tailwind CSS, shadcn/ui. No external database. Use a data layer behind a repository interface, seeded from typed TypeScript modules, with an in-memory server store for writes (audit entries, approvals, orders) and clearly state this in /data and /architecture. AI calls run server-side only via the Anthropic API (Sonnet-class model) when ANTHROPIC_API_KEY exists; otherwise return clearly labeled "cached demo response" outputs so nothing ever breaks. Validate all inputs with zod. Never put secrets in code; provide .env.example.

PRODUCT
Problem: immigrant home chefs have real skills but are blocked by confusion about home-kitchen/cottage food rules, pricing guesswork (many underprice by 30-50%), no marketing time or language support, and tools built for licensed English-speaking restaurants.
Personas: Chef Rahima (biryani and sweets, phone-first, prefers Bangla, takes Eid catering); a Customer (wants authentic food, preorders, catering, halal/vegetarian/allergen clarity); an Admin reviewer (verifies food safety documents).
Core loop: onboarding > compliance checklist > menu with AI pricing > preorder or catering request > delivery status > bilingual promo post > admin verification > audit trail.

FEATURES
P0 (build first, must work end to end)
1. Public routes and navigation (see ROUTES). Top bar with language switcher, global nav, bottom tab bar on mobile, back-to-home link on every page, custom 404, and /health.
2. Seed realistic data: 6 chefs (Bangla, Spanish, Arabic, Urdu, English cuisines), 30+ dishes, ingredient prices, 15 orders in varied statuses, 5 catering requests, reviews, documents in each review state (pending, approved, rejected, changes requested), regulation excerpts, and 60+ audit entries.
3. Compliance Copilot: Q&A and checklist answered ONLY from seeded regulation excerpts (California cottage food/home-kitchen sample excerpts with source URL, section, retrieved date, "last verified" date). Simple keyword/semantic-style retrieval, cite the source, show "Not legal advice, verify with official sources". If nothing matches, answer "I don't know, check with your local health department." Label excerpts as samples needing verification. Never invent legal facts.
4. AI Pricing: ingredients, unit costs, portions and labor give cost per serving, suggested price and margin, plus a before/after versus the chef's own price. The chef must confirm before saving; log confirmed, edited, or rejected.
5. Audit log: append-only, every AI call, human confirmation, and admin action records timestamp, actor, action, target, model, prompt version, and sources.
6. Demo and admin flows: demo chef, demo customer, and demo admin work in one click with no login. Admin approve, reject, and request-changes (with written reason) write to the audit log; the "Verified" badge appears only after approval.
P1
7. Menu manager: dietary tags, conservative allergen flags (when uncertain, warn, never clear), preorder cutoffs, batch totals ("Saturday needs 6 kg rice").
8. Catering Quote Generator: "Eid party, 40 guests, halal, 2 vegetarian" returns menu, quantities, price, shopping list, prep timeline.
9. Orders: browse chefs, place preorder or catering request, status flow (Requested, Confirmed, Preparing, Ready, Out for delivery, Delivered, mocked), reviews.
10. Promo Studio: dish photo upload or sample image produces a bilingual caption (English plus Bangla) that the chef edits and confirms.
11. UI languages: English and Bangla with a working switcher; all strings from translation files.
P2 (only if time remains)
12. Spanish and Arabic (RTL), Review Triage Agent summary for admins, service-radius check, data export/delete buttons, richer polish.

AI ARCHITECTURE (server-side modules, versioned prompts in /prompts, zod-validated JSON outputs)
Compliance Agent (retrieval plus citation plus refusal), Pricing Agent, Catering Agent, Allergen & Label Agent, Promo Agent, Review Triage Agent, and a small Orchestrator routing requests. Per-chef memory (language, cuisine, target margin, past prices) and a regulation knowledge base. Responsible AI: human confirmation before saving any AI output, citations for compliance, no unnecessary personal data in prompts, every AI call logged, conservative allergens, graceful fallback on AI failure.

DATA MODEL
profiles, chef_profiles, compliance_documents, checklist_items, regulation_chunks, ingredients, menu_items, orders, order_items, catering_requests, deliveries, reviews, promo_posts, ai_audit_log, admin_action_log, chef_memory. Roles: chef, customer, admin, enforced in server code (admins cannot edit chef menus or prices). Document upload validates type and size. Payments, delivery, and notifications are mocked behind swappable interfaces.

ROUTES (ALL public, no login wall, no email gate; demo mode uses seeded accounts with a visible banner)
/ landing (problem, 3 value props, impact metrics, links to every route below), /app (chef, customer, admin experiences with role switcher), /demo-user (one-click demo as Rahima and as customer, fake demo credentials shown on page, guided 7-step script: Bangla onboarding, cited compliance answer, pricing confirmation, 40-guest quote, preorder with delivery status, bilingual promo post, view resulting audit entries), /demo-admin (one-click admin with seeded pending documents), /admin (review queue, verification status, suspend-with-reason, regulation last-verified and stale flags, AI usage stats, action history), /audit (live filterable log, CSV export), /presentation (3-minute printable narrative: problem, solution, demo walkthrough, impact, real vs mocked, roadmap), /pitchdeck (10-12 slides in-browser with keyboard and swipe navigation), /architecture (SVG or Mermaid diagram, stack table, assumptions, real vs mocked), /data (ER diagram, data dictionary, retention, export/delete flow, hosting region, sovereignty statement, seed summary), /security (threat model, role matrix, validation, rate limiting, secrets, responsible-AI controls, how to report issues), /docs (renders README, ASSUMPTIONS, SECURITY, GOVERNANCE, CLAUDE contents), /prompt (renders this full Master Prompt verbatim, also saved as PROMPT.md in the repo), plus /compliance, /menu, /orders, /catering, /promo.

DOCUMENTATION
README (setup, env vars, seed, tests, deploy), ASSUMPTIONS.md (jurisdiction, hosting region, mocked services, in-memory store caveat), CLAUDE.md, SECURITY.md, GOVERNANCE.md (AI rules, audit schema, admin review process), PROMPT.md. Disclaimer wherever relevant: a compliance guide, not legal advice.

UI
Mobile-first, warm trustworthy visual style, SVG or gradient food imagery (no broken image links), strong contrast, large tap targets, labels, keyboard navigation. Zero dead buttons, zero broken routes, no placeholder text, no lorem ipsum.

EXECUTION CONSTRAINTS
- Write unit tests for the audit log, AI wrapper fallback, and role guards, and run lint, type check, build, and tests. Fix every error yourself.
- Before finishing, request every route above and confirm it loads without login, and click through each demo flow end to end.
- Push to a public GitHub repo and deploy to a public Vercel URL with production deploy. Redeploy after final fixes.
- Finish with a short summary: what is built, what is real, what is mocked, the live URL, the GitHub URL, and demo credentials.`;

  return (
    <main className="min-h-screen bg-background p-6 md:p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-foreground mb-4">
          Full Master Prompt
        </h1>
        <div className="bg-card p-6 rounded-xl h-full overflow-y-auto">
          <pre className="text-sm text-muted-foreground break-all">
            {promptText}
          </pre>
        </div>
      </div>
    </main>
  );
}