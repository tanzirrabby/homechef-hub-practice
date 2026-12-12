# Security

## Threat Model

### Data Exposure
- **Risk**: Unauthorized access to chef/customer data
- **Mitigation**: Input validation on all endpoints, no secrets in code, environment variable management, role-based access controls
- **Severity**: important

### Prompt Injection
- **Risk**: Malicious inputs causing unintended AI behavior
- **Mitigation**: Strict input validation, Zod schemas on all endpoints, no user input directly embedded in AI prompts without sanitization, prompt version tracking
- **Severity**: important

### Data Poisoning
- **Risk**: Corrupted data in the store
- **Mitigation**: In-memory store with validation on all writes, audit log of all modifications, immutable historical record
- **Severity**: nit

### Unauthorized Access
- **Risk**: Users accessing routes or functions outside their role
- **Mitigation**: Role-based access controls (chef/customer/admin), route-level authorization checks, no authentication required for demo mode (visible banner indicates demo mode)
- **Severity**: important

### AI Failure
- **Risk**: AI call failures causing broken UI or incorrect data
- **Mitigation**: Graceful fallback responses (labeled "cached demo response"), human confirmation before critical saves, comprehensive audit logging
- **Severity**: important

## Role Matrix

### Chef
**Permissions**:
- Manage own menu items and prices
- Generate bilingual promo captions
- View own orders and analytics
- Update compliance checklist

**Restrictions**:
- Cannot edit other chefs' menus
- Cannot access admin review queue
- Cannot modify audit log
- Cannot view other chefs' financial data

### Customer
**Permissions**:
- Browse chefs and menu items
- Place preorders and catering requests
- View order status
- Leave reviews
- View demo chef profiles

**Restrictions**:
- Cannot create or modify menu items
- Cannot access admin functions
- Cannot view audit log
- Cannot edit pricing or compliance data

### Admin
**Permissions**:
- Review and verify chef profiles
- Approve/reject compliance documents
- Suspend/unsuspend chefs
- View all orders and analytics
- Access AI usage statistics
- Export data (CSV)
- Delete chef data (with justification)

**Restrictions**:
- Cannot modify chef menu items or prices directly
- Must document all actions with reasons
- Audit log is append-only and immutable
- All actions are logged and traceable

## Input Validation

All inputs validated with Zod schemas:

### Menu Item Inputs
- Name (required, string, 1-100 characters)
- Description (optional, string)
- Price (required, number, > 0)
- Cost per serving (required, number, >= 0)
- Portions (required, integer, >= 1)
- Dietary tags (array of enum values: halal, vegetarian, vegan, gluten_free, dairy_free, nut_free, egg_free, soy_free, pescatarian, keto, low_car)
- Allergen flags (array of { allergen: string, level: 'contains' | 'may_contain' | 'free' })
- Preorder cutoff hours (required, integer, >= 1)
- Minimum order quantity (required, integer, >= 1)
- Available days (array of days 0-6 for Sun-Sat)
- Image URL (optional, valid URL format if provided)

### Order Inputs
- Customer ID (required, string matching user pattern)
- Chef ID (required, string matching chef pattern)
- Items (required, array of { menuItemId: string, quantity: integer, unitPrice: number, subtotal: number })
- Delivery address (required, string, min 10 chars)
- Delivery notes (optional, string)
- Payment status (enum: pending, paid, refunded, failed)
- Payment method (enum: cash, card, mock)

### Catering Inputs
- Event name (required, string, min 3 chars)
- Guest count (required, integer, >= 1)
- Dietary requirements (array of enum values)
- Budget (optional, number, >= 0 if provided)
- Cuisine type (optional, enum: bengali, mexican, middle_eastern, asian_fusion, portuguese, urdu)

### Compliance Q&A
- Question text (required, string, min 1 char)
- Answer selection from validated options
- Regulation chunk references (optional, must exist in knowledge base)

### Promo Inputs
- Image URL (optional, valid URL format)
- Caption languages (enum: en, bn, es, ar)
- Chef metadata (business name, ID)
- Menu item reference (required, must exist)

## Rate Limiting

| Service | Limit | Notes |
|---------|-------|-------|
| AI calls | 60/minute per user | Anthropic API rate limit |
| Compliance queries | 30/minute | Per-chef throttling |
| Pricing calculations | 20/minute | Per-chef throttling |
| Promo generation | 15/minute | Per-chef throttling |
| Catering quotes | 10/minute | Per-chef throttling |

## Secrets & Configuration

### Never Commit
- `.env` files or local configuration to version control
- API keys, database passwords, or secret tokens

### Provide `.env.example`
```
# Anthropic API
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# Optional: Custom API endpoints
HOMECHEF_API_URL=https://api.homechef-hub.com
HOMECHEF_ADMIN_API_URL=https://admin.homechef-hub.com

# Optional: Third-party services
MAPBOX_ACCESS_TOKEN=your_mapbox_token_here

# Application
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://homechef-hub.vercel.app
```

### Production Best Practices
- Use Vercel environment variable management, not hardcoded in source
- Database connection strings (if using external DB) should use secret management
- Rotate secrets regularly
- Monitor environment variable exposure

## Responsible AI Controls

### Required Before Saving AI Output
- Human confirmation step
- Audit log entry with full context
- Model version and prompt version tracking

### All AI Responses Include
- Disclaimer: "Not legal advice, verify with official sources"
- Citations drawn from seeded regulation excerpts or verified external sources
- Clear labeling if using cached demo response

### Conservative Allergen Policy
- When uncertain, warn, never clear
- All allergen flags must have supporting evidence from ingredient data
- Never clear an allergen flag without explicit chef confirmation

### Prompt Hygiene
- No unnecessary personal data in prompts (mask/redact PII)
- All prompts use versioned template strings
- Never include full customer addresses, phone numbers, or financial data in AI prompts
- Use role/context identifiers rather than personal details

### Model Version Tracking
- Every audit log entry includes model and promptVersion
- Enables reproducibility and debugging
- Supports rollback if model behavior changes unexpectedly

## How to Report Issues

### Security Issues
- Email: security@homechef-hub.com
- PGP encryption recommended for sensitive details
- Response expected within 5 business days for critical issues

### AI Behavior Concerns
- Include: prompt text, model used, prompt version, inputs provided
- Describe: expected vs actual output
- Include: any edge cases or unusual inputs

### Data Privacy
- Detail: what data is concerned
- How it should be handled: redact, anonymize, delete
- Include: relevant compliance requirements (GDPR, CCPA, etc.)

### General Bug Reports
- Steps to reproduce
- Expected vs actual behavior
- Browser/environment details
- Model version if AI-related