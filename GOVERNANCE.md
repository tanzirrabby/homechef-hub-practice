# Governance

## AI Rules

### Human Confirmation Required
- **Rule**: Human confirmation required before saving any AI-generated output
- **Scope**: All AI outputs (pricing, compliance answers, promo captions, allergen flags, catering quotes)
- **Enforcement**: Server-side guardrail; UI must present confirm/cancel/edit options
- **Exception**: None — this is a hard constraint for compliance

### Citations for Compliance Answers
- **Rule**: All compliance answers must include citations drawn from seeded regulation excerpts or verified external sources
- **Format**: Citation block with title, section, URL, and retrieval date
- **Enforcement**: AI agent service appends citations; UI displays them prominently
- **Exception**: When no matching regulation found → answer "I don't know, check with your local health department" with disclaimer

### Conservative Allergen Flags
- **Rule**: When uncertain, warn, never clear
- **Implementation**: Allergen agent analyzes menu items and flags known allergens; chef must review and confirm
- **Enforcement**: UI shows warnings; chef must explicitly confirm to override
- **Exception**: None — this is a hard constraint for food safety

### Graceful Fallback
- **Rule**: If AI call fails, return clearly labeled "cached demo response" so nothing ever breaks
- **Implementation**: AI wrapper catches errors and returns fallback responses labeled with status: 'fallback'
- **Enforcement**: All API routes check response status; UI displays fallback banner when applicable
- **Exception**: Critical flows (order placement) may require human override

### Disclaimer on All Compliance Answers
- **Rule**: Every compliance answer includes: "Not legal advice, verify with official sources"
- **Format**: Prominent disclaimer at top of response
- **Enforcement**: UI component always renders disclaimer for compliance answers
- **Exception**: None

## Audit Schema

### What Gets Logged (append-only)
Every AI call, human confirmation, and admin action records:
- **timestamp**: ISO 8601 datetime
- **actor**: Who triggered the action (chef, admin, system, customer)
- **actorRole**: Role of the actor (chef, customer, admin)
- **action**: Type of action (pricing_calculation, pricing_confirmation, document_approval, catering_quote, compliance_query, admin_review, etc.)
- **targetType**: Type of target (menu_item, compliance_document, order, catering_request, promo_post, chef_profile)
- **targetId**: ID of the target resource
- **model**: AI model used (claude-3-5-sonnet, claude-3-opus, etc.)
- **promptVersion**: Version of the prompt template used
- **prompt**: The actual prompt sent to the AI (truncated in UI for privacy)
- **response**: The AI response (or fallback label)
- **sources**: Array of source URLs/citations supporting the response
- **status**: 'success' | 'fallback' | 'error'
- **errorMessage**: If status is 'error', the error details

### Audit Log Access
- **Route**: `/audit` — live filterable log with CSV export
- **Filters**: actor, action, status, since date
- **Retention**: 365 days (configurable); in-memory implementation trims after 100 entries
- **Immutability**: Append-only; entries cannot be modified or deleted (except by admin with justification)
- **Export**: CSV format with all fields

### Admin Action Log
- Separate log for administrative actions
- Actions: approve, reject, request_changes, suspend, unsuspend
- Each action requires written reason
- All actions traceable to admin ID
- Retention: 365 days
- Used for: accountability, compliance audits, dispute resolution

## Admin Review Process

### Workflow
1. **Submission**: Chef submits compliance documents or menu items
2. **Review**: Admin reviews via `/admin` route
3. **Action**: Admin chooses one:
   - **approve**: Document/chef verified; "Verified" badge appears
   - **reject**: Document/chef rejected; reason required
   - **request_changes**: Chef must modify and resubmit; written reason required
4. **Notification**: Chef notified of decision via dashboard
5. **Audit**: All actions logged to admin action log and AI audit log

### Verification Badge
- **"Verified" badge appears only after approval**
- **Visible**: On chef profile, compliance documents, and menu items
- **Requirements**: All compliance documents approved, no pending items
- **Renewal**: Verification may expire; last-verified date tracked

### Stale Flags
- **Regulation last-verified date tracked**
- **Stale after 30 days** (configurable)
- **Admin flagged** when regulations stale
- **Action required**: Update or request new documentation

## Data Retention

### AI Audit Log
- **Retention**: 365 days from entry timestamp
- **Trimming**: In-memory implementation trims after 100 entries (oldest first)
- **Format**: Append-only; oldest entries removed when limit exceeded
- **Production**: PostgreSQL with configurable TTL and backup schedule

### Admin Action Log
- **Retention**: 365 days from action timestamp
- **Trimming**: Same as AI audit log
- **Immutability**: Entries cannot be modified; only new entries added

### Chef Memories (past prices, preferences)
- **Retention**: Per-chef; max 20 past price entries
- **Trimming**: Oldest entries removed when limit exceeded
- **Persistence**: In-memory only; lost on restart

### Compliance Documents
- **Retention**: 365 days from submission date
- **Trimming**: After 365 days, documents may be archived or purged per jurisdiction requirements
- **Status tracking**: pending, approved, rejected, changes_requested

### Menu Items & Orders
- **Retention**: Indefinite (business data)
- **Trimming**: Business-defined retention policy
- **Export**: Available via CSV export on /audit page

## How to Report Issues

### Governance Violations
- **Email**: governance@homechef-hub.com
- **Include**: Rule violated, context, evidence (screenshots, logs)
- **Response**: Expected within 5 business days

### AI Behavior Concerns
- **Include**: Prompt text, model, prompt version, inputs
- **Describe**: Expected vs actual behavior
- **Impact**: Which users affected, frequency

### Data Privacy Issues
- **Detail**: What data concerned, how it should be handled
- **Compliance**: GDPR, CCPA, or other applicable regulations
- **Urgency**: Critical privacy issues responded to within 48 hours

### General Governance Feedback
- **Submit**: Through project issues or direct email
- **Track**: Ideas for rule improvements or new governance requirements