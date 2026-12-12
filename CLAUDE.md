# Claude Code Configuration

## Project: HomeChef Hub
AI-native, compliance-aware, multilingual marketplace for immigrant home chefs and small caterers.

## Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- In-memory server store (no external database)
- Zod validation for all inputs
- Anthropic API (Sonnet-class) when ANTHROPIC_API_KEY exists

## Available Scripts
- `npm run dev` — start development server
- `npm run build` — build for production
- `npm start` — run built app in production mode
- `npm test` — run unit tests
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript type checking

## Data Layer
- Repository pattern with typed interfaces in `/src/lib/repository.ts`
- Seed data from typed TypeScript modules in `/src/data/seed-data.ts`
- In-memory server store for writes (audit entries, approvals, orders)
- Clearly stated in `/data` and `/architecture` pages
- No external database in this demo version

## AI Architecture
- Server-side only AI calls via Anthropic API
- All inputs validated with Zod before AI calls
- Versioned prompts in `/prompts` directory
- All AI calls logged to audit log with model, prompt version, sources
- Human confirmation before saving any AI output
- Conservative allergen flags: when uncertain, warn, never clear
- Graceful fallback: "cached demo response" when AI unavailable
- Disclaimer on all compliance answers: "Not legal advice, verify with official sources"

## Routes (ALL public, no login wall)
- `/` — Landing page with problem, value props, impact metrics
- `/app` — Chef, customer, admin experiences with role switcher
- `/demo-user` — 7-step guided demo (Rahima onboarding, compliance, pricing, catering, preorder, promo, audit)
- `/demo-admin` — One-click admin with seeded pending documents
- `/admin` — Review queue, verification status, suspend-with-reason
- `/audit` — Live filterable log, CSV export
- `/presentation` — 3-minute printable narrative
- `/pitchdeck` — 12-slide in-browser navigation
- `/architecture` — SVG/Mermaid diagram, stack table, assumptions, real vs mocked
- `/data` — ER diagram, data dictionary, retention, export/delete flow
- `/security` — Threat model, role matrix, validation, rate limiting, secrets, responsible-AI controls
- `/docs` — README, ASSUMPTIONS, SECURITY, GOVERNANCE, CLAUDE contents
- `/prompt` — Renders full Master Prompt verbatim, also saved as PROMPT.md
- `/compliance` — Compliance Copilot Q&A from regulation excerpts
- `/menu` — Menu manager with dietary tags and allergen flags
- `/orders` — Browse orders, place preorders/catering requests
- `/catering` — Catering Quote Generator
- `/promo` — Promo Studio: bilingual caption generation

## Responsible AI
- Human confirmation before saving any AI output
- Citations for all compliance answers
- No unnecessary personal data in prompts
- Every AI call logged to audit trail
- Conservative allergens: when uncertain, warn, never clear
- Graceful fallback on AI failure
- Model version tracked in every audit log entry

## Documentation Files
- `README` — setup, env vars, seed, tests, deploy
- `ASSUMPTIONS.md` — jurisdiction, hosting region, mocked services, in-memory store caveat
- `SECURITY.md` — threat model, role matrix, validation, rate limiting, secrets, responsible-AI controls, how to report issues
- `GOVERNANCE.md` — AI rules, audit schema, admin review process
- `PROMPT.md` — this Master Prompt (also saved from `/prompt` route)

## Deployment
- Push to public GitHub repo: `gh repo create homechef-hub-practice --public --source . --push`
- Deploy to public Vercel URL: `vercel --prod --yes`
- Redeploy after final fixes
- Share the URL

## Testing
- Write unit tests for audit log, AI wrapper fallback, and role guards
- Run lint, type check, build, and tests
- Fix every error yourself
- Before finishing: request every route loads without login, click through each demo flow end to end