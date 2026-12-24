# NEON ROYALE — New Jersey Partner Integration Outline

**Status:** Pre-partnership technical proposal. Not a production specification or evidence of regulatory approval.

## 1. Operating boundary

The casino licensee / authorized internet gaming permit holder and its approved platform are the system of record for every regulated function. NEON ROYALE is a presentation and brand/software layer unless the partner and regulators approve a different role. No client-side state may authorize a wager, credit funds, settle a game, or establish player eligibility.

## 2. Proposed service boundaries

| Domain | Authority / system of record | NEON ROYALE integration |
|---|---|---|
| Player identity, age, KYC/AML | Operator-approved identity/compliance vendors | Hosted onboarding or signed server-to-server status |
| NJ location eligibility | Operator-approved geolocation provider | Request eligibility result; fail closed |
| Account/session | Operator platform | OIDC/OAuth or partner-approved session handoff |
| Wallet and ledger | Operator platform | Read-only balance / transaction presentation |
| Deposits and withdrawals | Operator-approved gaming payment processor | Hosted/tokenized payment flow; no card/bank data stored |
| Games and outcomes | Approved game supplier + operator platform | Launch approved game sessions; display authoritative results |
| Responsible gaming | Operator platform | Present limits, time-outs, self-exclusion and required notices |
| Audit / reporting | Operator and required vendors | Structured logs and incident support as contracted |

Specific APIs, vendors, protocols, and data fields are to be selected by the partner. No credentials, endpoints, or payment integrations are assumed.

## 3. Required controls

- Server-side authorization for every regulated action.
- Deny-by-default geolocation and jurisdiction checks at login and before regulated activity.
- Operator-controlled age verification, KYC/AML, sanctions screening, fraud controls, and account restrictions.
- Double-entry, immutable, reconciled wallet ledger controlled by the operator.
- Idempotent payment and game-settlement processing; signed webhook verification; replay protection.
- No storage of raw card or bank credentials in NEON ROYALE.
- Responsible-gaming tools, self-exclusion, limits, cooling-off, and account closure integrated with the operator.
- Encryption in transit and at rest, least-privilege access, MFA for privileged accounts, secrets outside source control.
- Security testing, vulnerability management, incident response, retention, and audit trails.
- Change management and release approval for any regulated component.

## 4. Mobile / web integration pattern

1. App opens the operator-approved authentication flow.
2. Operator authenticates and completes all required eligibility checks.
3. Operator returns a short-lived, scoped session token through an approved secure handoff.
4. App requests permitted account and game data from NEON ROYALE's server; server validates operator authorization.
5. Game launches only through an operator-approved game-session URL / SDK and approved catalog.
6. All wallet updates, deposits, withdrawals, wagers, outcomes, and settlements remain authoritative in operator systems.
7. App reflects operator-confirmed statuses; it never optimistically credits funds or declares a wager settled.

## 5. Environment and release gates

**Development:** synthetic users, mock balances, sandbox-only game sessions, no real payment credentials.

**Partner sandbox:** only after contract / written authorization; partner-issued test credentials; synthetic funds; test geolocation and KYC responses.

**Regulatory / certification:** partner-led review of game content, integrations, security, controls, disclosures, and any required testing or submissions.

**Production:** disabled until the operator confirms in writing that the brand, software, domains, app distribution, suppliers, game catalog, payment flow, and jurisdiction are approved and all required DGE / Casino Control Commission actions are complete.

## 6. Out of scope until approved

- Live deposits, withdrawals, or cash wagers.
- Direct custody of player funds by NEON ROYALE.
- Unapproved third-party payment processors.
- Uncertified games or unapproved fish-table mechanics.
- Player access outside expressly authorized geographies.
- Any representation that NEON ROYALE is currently licensed or authorized.

## 7. Partner discovery checklist

Request from the prospective operator:
- Approved partnership / brand-skin models and contracting entity.
- Vendor onboarding and New Jersey licensing / registration pathway.
- Required architecture, security, penetration-test, SOC, insurance, and financial documentation.
- Approved identity, geolocation, payments, game, fraud, and responsible-gaming vendors.
- Sandbox access process and technical documentation.
- Data ownership, retention, incident reporting, audit rights, and service-level requirements.
- Commercial terms, minimum guarantees, revenue share, integration fees, and launch dependencies.
