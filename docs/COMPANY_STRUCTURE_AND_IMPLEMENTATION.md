# NEON ROYALE — Company Structure & Implementation Blueprint

**Status:** Proposed planning/engineering specification. No entity is formed, no market is cleared, and no real-money capability is authorized by this document.
**Founder inputs:** Single individual owner; company not yet formed; actual operating base not decided; first foreign market deferred until U.S. legal review; initial budget below USD 25,000.
**Decision:** Defer incorporation until U.S. gaming and cross-border tax counsel confirm the operating model and the founder's actual management location.

## 1. Company structure decision tree

### Step 1 — Determine the real operating facts
Before choosing a state or country, document:
- Where the founder lives and performs day-to-day management.
- Where any employees, contractors, servers, records, and customer-support operations will be located.
- Where the company will contract with game vendors, marketing affiliates, banks, and processors.
- Where the company expects to solicit and accept players.
- Whether the founder plans to raise outside capital or issue equity.

Do not put a guessed business address, nominee director, or artificial office on formation or payment applications. Use the real information requested by counsel, banks, and regulators.

### Step 2 — Compare the two U.S. structures

**Single-member LLC — default candidate for a founder-owned feasibility-stage business**
- Usually lighter governance and operational formalities than a corporation.
- Federal tax treatment is generally disregarded by default for a domestic single-member LLC unless it elects corporate treatment; state taxes and other federal obligations still apply.
- Operating agreement, separate bank account, bookkeeping, annual filings, registered agent, and any required foreign qualifications still matter.
- Limited liability is not a substitute for adequate capitalization, insurance, lawful operations, or proper separation of personal and company funds.

**C corporation — candidate if institutional investment or equity compensation is near-term**
- Separate taxpayer and legal entity with shares, board governance, formal approvals, and corporate records.
- May be more familiar for venture financing and employee equity.
- More administration and possible entity-level plus shareholder-level tax consequences.
- Does not create a gaming licence, payment approval, or safe harbor.

**State choice**
- Choose the state tied to actual management/operations and counsel's tax analysis. Delaware or Wyoming should not be selected solely for marketing claims about privacy or low fees.
- A formation state does not remove tax, registration, or regulatory duties where the company actually does business.
- If the founder's operating base is outside the U.S., obtain cross-border advice before forming a U.S. entity or foreign parent.

### Step 3 — Foreign subsidiary only after market clearance
Do not form a foreign company now. First obtain a written local-counsel memo for one country, confirm licence category and local substance requirements, obtain a realistic all-in cost estimate, and confirm that a bank/processor will consider the exact business. If the foreign market requires a locally licensed operator, evaluate a bona fide partnership with that operator instead of assuming a new subsidiary is the only route.

### Step 4 — Written structure recommendation
Ask U.S. corporate/tax counsel and gaming counsel to deliver a short written recommendation covering:
1. Entity type and formation state.
2. Founder ownership and governance.
3. Federal/state tax classification and filings.
4. Cross-border tax, reporting, withholding, permanent establishment and controlled-foreign-company issues where applicable.
5. Gaming operator versus software supplier role.
6. Required registrations, licences, permits and insurance.
7. Bank/processor onboarding implications.
8. Estimated one-time and annual costs.

## 2. Budget guardrails (USD 25,000 maximum)

Illustrative ceiling; not a quote or promise that work can be completed at these prices.

| Workstream | Target cap |
|---|---:|
| U.S. gaming/sweepstakes feasibility and initial state triage | $8,000 |
| One foreign-market feasibility memo (after U.S. review) | $4,000 |
| Corporate and cross-border tax structuring consultation | $2,500 |
| Compliance product prototype and test harness | $4,000 |
| Rules/AMOE outline and counsel review | $2,000 |
| Contingency | $4,500 |
| **Total** | **$25,000** |

Do not spend the contingency to force a licence application. If counsel's scope exceeds the cap, reduce the number of jurisdictions and defer incorporation/engineering rather than skip the legal analysis. Do not pay incorporation vendors until counsel has selected the entity and state.

## 3. Current application assessment

Repository review shows a Vite/React front end with a single root `main.jsx`, a separate `GameRoom.jsx`, and browser-local wallet state. The app describes Gold Coins as non-purchasable demo credits and Red Coins as promotional points; it also states redemption is disabled. Account sign-in is not connected.

This is not a production compliance backend:
- Browser local storage can be changed by the user and is not a secure or authoritative ledger.
- A client-side location check or hidden button is not an enforceable jurisdiction control.
- The current local demo wallet is not suitable for storing cash-equivalent or redeemable balances.
- Do not connect a live processor to this client-only flow.

## 4. Implementation work packages

### WP0 — Preserve free-play-only status (now)
- Keep all existing games in free-play/demo mode.
- No purchase of coins, cash-equivalent credits, paid entries, wagering, prize award, transfer, or redemption.
- Retain visible copy that demo balances have no cash value and that no payment or payout is processed.
- Ensure no production secrets or payment keys are shipped to the browser bundle.
- Keep live-money flags disabled in every environment.

**Acceptance:** Browser inspection and network tests show no deposit, payment, payout, or redemption requests; the UI makes no representation that a wallet balance is money owed to a player.

### WP1 — Backend foundation (after product owner chooses provider)
- Add a managed backend and server-side authentication; never trust a client-supplied role, age, location, balance, or eligibility flag.
- Enforce MFA for staff and role-based access for admin tools.
- Store legal/policy versions and compliance evidence with immutable audit events.
- Configure database backups, restore tests, secrets management, logging, alerting, and retention controls.

### WP2 — Jurisdiction policy service (test-only until counsel approval)
Suggested server-owned tables:
- `jurisdictions`: ISO country/state/territory code, parent code, display name.
- `jurisdiction_policy_versions`: jurisdiction code, status (`BLOCK`, `COUNSEL_REVIEW`, `ALLOW`), effective_from, effective_to, source citations, counsel_memo_id, reviewer, approved_at, review_due_at, policy_version.
- `policy_evaluations`: account/session, jurisdiction, policy version, decision, reason code, location confidence, evaluated_at.
- `compliance_approvals`: approval type, jurisdiction, product/game version, approver organization, evidence reference, valid_from, valid_until, revocation timestamp.

Rules:
- Default is `BLOCK`; no jurisdiction is `ALLOW` by default.
- Missing, expired, conflicting, stale, or unreviewed policy = block.
- Only designated compliance administrators may propose a policy change; a second authorized reviewer must approve it.
- A policy change must include a written counsel reference and effective date.
- Evaluate on the server before account activation and before any regulated action; never rely on the React UI.
- Store decisions for audit and support review. Do not store raw precise location longer than necessary.

### WP3 — Identity, age, and location
- Server-side identity and age provider integration only after provider approval and privacy review.
- Use approved geolocation provider(s), IP/device risk signals and documented accuracy thresholds.
- Detect VPN/proxy, spoofing, emulator, remote desktop, and inconsistent location signals; fail closed.
- Re-evaluate at relevant lifecycle points, not just initial signup.
- Provide account review/appeal process without disclosing anti-fraud rules that would facilitate evasion.

### WP4 — Promotion and game integrity
- Version official rules and AMOE instructions; associate each promotion and game session with exact versions.
- Record promotion eligibility, entry limits, free-entry submissions, deadlines, and award method.
- Ensure free-entry route is genuine and not inferior where required by law.
- Use independent testing and server/vendor-authoritative outcomes if a regulated product is ever approved.
- Maintain responsible-play controls, self-exclusion, cooling-off, complaint handling and accessible rules.

### WP5 — Payment and redemption adapter (interface only)
- Define a provider-neutral interface but do not activate live endpoints or accept credentials until a processor and licensed operator approve the exact model in writing.
- No live payment secrets in Vite environment variables prefixed for browser exposure (for example, `VITE_*`).
- Any future payment webhook must be signature-verified server-to-server, idempotent, replay-protected and reconciled.
- Do not create a cashout promise or represent test balances as redeemable.
- A provider's generic merchant account or test-mode credentials do not equal gambling/sweepstakes approval.

### WP6 — Release and operations
- Per-jurisdiction launch gate with written legal opinion, processor approval, rules, geolocation test results, age/KYC controls, security assessment, game certification, support and payout SOPs.
- Staged rollout, kill switch, daily reconciliation, incident response, complaints escalation and regulator/operator reporting where required.
- Re-approval on material changes to game mechanics, currency flow, prize, payment provider, operator, marketing, or jurisdiction.

## 5. Required API boundary (future backend; not implemented in this PR)

Proposed server endpoints:
- `POST /v1/session/eligibility-check` — returns decision, reason code, policy version; fail closed.
- `GET /v1/policies/current` — returns public policy notice and supported-market status; never exposes internal risk thresholds.
- `POST /v1/promotions/{promotionId}/entries` — accepts only a valid approved entry method; server validates eligibility and limits.
- `GET /v1/account/compliance-status` — returns user-facing verification status, not internal fraud signals.
- `POST /v1/support/compliance-review` — creates a review request, not an automatic override.

No wallet deposit, purchase, payout, redemption, or wagering endpoint is specified or enabled in this phase.

## 6. Founder evidence checklist (secure channel only)

Provide to retained counsel and regulated vendors, not in public GitHub issues:
- Legal name and identity documents, as required.
- Actual residential and management location.
- Source-of-funds evidence for company capitalization.
- Proposed business address and operating locations.
- Ownership chart and expected contractors/vendors.
- Product screenshots, game rules and complete coin lifecycle diagram.
- Target player countries/states and marketing plan.
- Forecasts, prize funding source, customer support and complaint process.
- Data inventory and security/privacy controls.

Do not put passport scans, SSNs, bank statements, account credentials, or private addresses in repository files or public issues.

## 7. Current decisions

| Decision | Status |
|---|---|
| Sole founder / individual owner | Supplied by founder |
| Entity formed | No |
| Actual operating base | Undecided |
| U.S. formation state | Undecided pending counsel |
| U.S. LLC vs C corp | Compare; LLC is preliminary feasibility-stage candidate, not final advice |
| First foreign market | Deferred until U.S. review |
| Foreign entity | Do not form yet |
| Live payments / redemption | Disabled; no verified approval |
| Product mode | Free-play prototype only |

## 8. Definition of done for this phase

- Counsel receives a complete product and funds-flow brief.
- Founder receives a written U.S. entity/state recommendation with cost and tax consequences.
- No foreign incorporation is undertaken before country-specific clearance.
- Repository keeps free-play-only language and does not expose live-money controls.
- Backend and jurisdiction-policy design are documented, with deny-by-default behavior and audit requirements.
- All launch decisions remain blocked until the evidence gates in the compliance roadmap are met.
