# Assumptions

## Jurisdiction
- California cottage food regulations used as sample data per the Master Prompt requirements
- Users must verify all legal requirements with their local health department
- Regulation excerpts are labeled as "samples needing verification"
- Never invent legal facts; always cite source and include disclaimer

## Hosting Region
- Primary deployment on Vercel with US region
- Data is stored in-memory during this demo session and does not persist beyond the session duration
- Production deployment would require explicit data sovereignty configuration
- Consider EU/GDPR implications if serving European customers

## Mocked Services
- **Database**: In-memory server store (not persistent beyond session). Production would use PostgreSQL with proper persistence, backups, and migration system
- **AI API**: Anthropic API (Sonnet-class) when ANTHROPIC_API_KEY exists; otherwise clearly labeled "cached demo response" outputs so nothing ever breaks
- **Payments**: Mocked behind swappable interfaces — no real payment processing
- **Delivery**: Mocked status flow (Requested → Confirmed → Preparing → Ready → Out for delivery → Delivered)
- **User Authentication**: No login wall or email gate; demo mode uses seeded accounts with visible banner
- **External Regulatory Bodies**: Not connected; all Q&A from seeded regulation excerpts only

## In-Memory Store Caveat
- Development/demo only; data lost on server restart
- No persistence across sessions
- Suitable for hackathon/demo purpose per Master Prompt constraints
- Production requirement: PostgreSQL with migrations, backups, and point-in-time recovery

## AI Model & Caching
- Default model: claude-3-5-sonnet (Sonnet-class)
- Fallback: cached demo response when ANTHROPIC_API_KEY not configured
- All AI calls logged with model version, prompt version, and sources
- Token usage tracked in audit log for monitoring and cost analysis

## Data Sovereignty
- Primary deployment on Vercel US region
- No customer financial data (credit cards, bank accounts) stored
- No personal addresses stored beyond service radius
- Menu item prices, ingredient costs, and order histories are primary data types
- All audit entries retained per 365-day retention policy

## Compliance Approach
- Regulation excerpts are samples needing verification
- All answers include disclaimer: "Not legal advice, verify with official sources"
- If no matching regulation found: "I don't know, check with your local health department"
- Conservative allergen flags: when uncertain, warn, never clear
- Human confirmation before saving any AI output

## Design Decisions
- Mobile-first, warm trustworthy visual style
- SVG/gradient food imagery (no broken image links)
- Strong contrast, large tap targets, labels, keyboard navigation
- Zero dead buttons, zero broken routes
- No placeholder text, no lorem ipsum
- English and Bangla as primary languages; Spanish and Arabic added in P2
- All strings from translation files, working language switcher

## Performance
- Lighthouse score target: >90 on all pages
- Core Web Vitals: FCP < 1s, FID < 100ms, CLS < 0.1
- Image optimization: Next.js Image component with proper sizing
- Bundle size: Keep under 200KB gzip for critical CSS/JS

## Testing
- Unit tests for audit log, AI wrapper fallback, and role guards
- Run lint, type check, build, and tests before deploy
- Fix every error yourself before considering deploy complete
- Test every route loads without login and click through each demo flow end to end