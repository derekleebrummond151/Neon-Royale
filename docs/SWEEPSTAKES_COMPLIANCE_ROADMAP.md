# NEON ROYALE — Sweepstakes Compliance & Implementation Roadmap

**Status:** Planning document only. No real-money features are authorized or enabled by this document.
**Target:** U.S. states only where cleared in writing by gaming counsel, plus separately approved international territories.
**Company status supplied by founder:** Not yet formed; single individual owner; initial licensing/setup budget previously stated as under $25,000.
**Last reviewed:** 2026-12-24. Laws and regulator positions change; revalidate immediately before launch.

> This is an engineering and counsel briefing, not a legal opinion, licence, regulator approval, payment approval, or guarantee that a sweepstakes model is lawful. A dual-currency label or free-entry route does not itself make casino-style play lawful.

## 1. Executive launch decision

Do not launch cash-equivalent sweepstakes casino play, sell coins, accept deposits, or permit redemptions until:
1. A gaming attorney has delivered a written, game-mechanics-specific opinion for every enabled territory.
2. The operator entity, official rules, promotion structure, prize funding, AMOE, and consumer disclosures are finalized.
3. Payment, banking, KYC/age, fraud, geolocation, privacy, tax, and redemption vendors have approved the exact business model in writing.
4. The production build has tested territory controls and a documented compliance sign-off.

Use a free-play-only release while these gates remain open. No cash value, transferable balance, purchase-to-play, paid ammunition, or prize redemption in that mode.

## 2. Geographic strategy

### United States

There is no single federal sweepstakes-casino licence that authorizes nationwide operation. UIGEA defines unlawful internet gambling by reference to applicable federal and state law and restricts acceptance of payment instruments for unlawful internet gambling. State gambling, lottery, consumer-protection, promotion, and licensing rules remain decisive.

**Initial hard-block review list (not an exhaustive 50-state legal determination):**
- California — AB 831 / Penal Code §337o and related provisions, effective 2026-01-01.
- Connecticut — Public Act 25-112, effective 2025-10-01.
- Indiana — HB 1052 / P.L. 153, effective 2026-07-01.
- Louisiana — Act 182 of 2026, effective 2026-08-01.
- Maine — P.L. c.645 / LD 2007, effective 2026-07-29.
- Montana — SB 555, effective 2025-10-01.
- New Jersey — P.L. 2025, c.128, effective 2025-08-15.
- New York — 2025 Chapter 605 / RPW §912, effective 2025-12-05.
- Nevada — treat as blocked pending Nevada gaming counsel's written determination under its gaming statutes and 2025 amendments.
- Oklahoma — SB 1589, effective 2026-11-01.
- Tennessee — Public Chapter 1117, effective 2026-05-22.
- Utah — treat as blocked: Utah broadly prohibits gambling; no real-money sweepstakes-casino access absent a written Utah-specific legal opinion establishing a lawful basis.
- Washington — treat as blocked pending Washington gaming counsel's written determination under its broad gambling laws.

The list is a conservative engineering deny-list for initial review, not a claim that every other state is legal. Counsel must assess all 50 states, DC, territories, tribal jurisdiction, player location, operator location, prize delivery, affiliates, and each game/coin flow. States not expressly listed remain **unapproved** until counsel signs a state matrix.

**Required deliverable:** a signed 50-state + DC + U.S. territory matrix with status ALLOW, BLOCK, or COUNSEL_REVIEW, authority citations, effective dates, and reviewer/date. Default must be BLOCK whenever data is absent, stale, conflicting, or location confidence is insufficient.

### International

Do not treat “international” as one market. Create a country-by-country launch plan. For each country, obtain local counsel's written classification of (a) the game, (b) chance/skill elements, (c) prize and currency mechanics, (d) paid/free entry routes, (e) operator and supplier licensing, (f) advertising, consumer, privacy, tax, AML, and payments rules.

Examples for counsel to analyze, not pre-approved launch territories:
- United Kingdom: Gambling Commission guidance says a free draw may have a paid route only if a compliant free route is available and meets the statutory conditions; a prize competition must genuinely depend on sufficient skill, knowledge, or judgment. Failure can make it an illegal lottery. A casino-style chance game should not be assumed to qualify merely because it has an AMOE.
- Malta/EU: Malta Gaming Authority says a B2C gaming service licence is required in the circumstances described by its remote-gaming framework, including offering gaming from Malta or to Malta through a Maltese legal entity. A Malta licence is not a passport to operate in every EU country or the United States; assess each target country's local rules.
- Other countries: remain blocked until local counsel and payment partners approve. Consider local gambling prohibitions, prize-promotion regimes, data localization, consumer rights, sanctions, and cross-border tax.

Start with a small number of separately approved markets rather than a worldwide switch.

## 3. Legal and corporate workstream

1. Form an operating company and establish beneficial ownership, governance, registered office, tax IDs, corporate bank account, accounting, and contracts. Founder must select entity/jurisdiction with counsel; do not assume an offshore entity avoids U.S. law.
2. Retain U.S. gaming/sweepstakes counsel experienced in dual-currency online games and separate local counsel in each proposed foreign territory.
3. Obtain written opinions covering every game mode and the complete customer journey: coin acquisition, free entry, gameplay, odds, prize awards, redemption, affiliate traffic, and geolocation.
4. Draft and counsel-approve Official Rules, AMOE instructions, eligibility, entry limits, prize descriptions/values, odds or odds methodology, draw/award procedures, deadlines, dispute process, privacy notice, terms, responsible-play disclosures, and promotional creative.
5. Determine whether any registration, bonding, filing, tax withholding, prize reporting, or regulator notification is required in each jurisdiction.
6. Review intellectual property, game RNG certification/testing, supplier rights, advertising claims, affiliate agreements, and complaint handling.

## 4. Payment, stored value, and redemption

- Do not assume Stripe, PayPal, Chime, Google Pay, or any general-purpose wallet will support this business. Stripe's published restricted-business policy lists gambling, casino games, sweepstakes, and contests with monetary/material prizes. PayPal says gambling-related transactions require its prior approval and geographic controls.
- Submit a complete and truthful business model to prospective acquiring banks/processors, including official rules, AMOE, all currencies, game demos, prize flow, jurisdictions, projected volume, refund/chargeback controls, and beneficial ownership. Obtain written approval specifically covering sweepstakes casino activity before integration or processing.
- Do not disguise merchant category, descriptor, transaction purpose, or business model. Do not route around processor restrictions.
- Counsel must analyze state money-transmitter, stored-value, gift-card, unclaimed-property, and federal Bank Secrecy Act / FinCEN issues. A redemption wallet may create obligations depending on control and movement of value; obtain a formal funds-flow analysis.
- Establish separate accounting for purchases, promotional credits, awards, pending redemptions, reversals, chargebacks, taxes, and prize liabilities. No commingling of player balances with operating cash.
- Redemption must include eligibility checks, KYC, sanctions screening where required, fraud review, duplicate-account controls, payment ownership checks, documented review thresholds, customer notices, and appeal/escalation.
- Never advertise cashout speed, guaranteed winnings, or processor availability unless contractually supported.

## 5. Compliance controls to implement

### Identity, age, and location
- Age gate and age/identity verification appropriate to each territory.
- Device/browser geolocation plus IP risk signals; block VPN/proxy, GPS spoofing, emulator, remote-desktop, and location mismatch indicators according to a documented risk policy.
- Re-check location at registration, purchase (if any), entry, gameplay, and redemption; use conservative fail-closed behavior.
- Maintain auditable jurisdiction rules with source, effective date, counsel approval reference, version, and expiry/review date.

### Promotion integrity and consumer protection
- A genuine, prominent, usable free method of entry where required; no inferior treatment or purchase advantage.
- Purchases must not be required to enter or improve odds where prohibited; no misleading “free” claims.
- Publish official rules and material terms before participation; clearly disclose sponsor, eligibility, entry routes, deadlines, prize quantities/value, odds or odds methodology, and how prizes are awarded and claimed.
- Independent RNG/game fairness testing where applicable; immutable game/version records and reproducible draw logs.
- Responsible-play tools: self-exclusion, cooling-off, purchase limits where relevant, time reminders, account closure, and support resources.

### Security, privacy, and financial crime
- Minimize personal data; encrypt in transit/at rest; role-based access; MFA for staff; secrets management; secure audit logging; incident response and retention schedules.
- Privacy review for U.S. state privacy laws, GDPR/UK GDPR where applicable, cookies, profiling, marketing consent, data subject requests, and children/teen protections.
- Risk-based fraud/AML program designed with counsel and bank partners: source-of-funds indicators, velocity limits, linked-account detection, suspicious activity escalation, sanctions screening, and documented record retention.
- Independent penetration test, dependency scan, secure SDLC, backup/restore test, and annual vendor review.

## 6. Product architecture — safe implementation sequence

**Phase A — free-play foundation (may proceed now):**
- Keep the existing fish-table shooter and other games in entertainment-only mode.
- No purchase, cash-equivalent SC, prize, redemption, transferable value, or cashout endpoint.
- Add account security, privacy controls, game integrity logs, responsible-play controls, and a feature-flag framework.

**Phase B — compliance platform (sandbox/test data only):**
- jurisdiction_policy service: country/state/territory status, effective dates, counsel approval reference, deny reason, and fail-closed evaluation.
- eligibility service: age, identity, residence, geolocation confidence, sanctions/fraud review state.
- promotion_rules service: versioned official rules, AMOE, promotion windows, entry caps, award method, odds disclosures.
- wallet_ledger service: append-only double-entry ledger; separate non-cash GC, promotional SC, awarded prizes, pending redemptions, reversals, and adjustments. No mutable balance-only records.
- redemption_workflow service: request, hold, review, approval/rejection reason, payment instruction, settlement confirmation, audit event.
- admin_compliance console: dual control for sensitive changes; immutable audit trail; no admin ability to bypass a jurisdiction block without recorded legal approval.
- payment_adapter interface only; no live processor keys or transactions until written approval.

**Phase C — limited pilot after sign-off:**
- One counsel-cleared jurisdiction and one processor-approved flow at a time.
- Independent QA and legal review of real device/location tests, purchase and free-entry parity, wallet reconciliation, award and redemption cases, chargebacks, refunds, and customer support.
- Daily reconciliation, incident playbooks, operational monitoring, and kill switch.
- Expand only after written approval for each new territory.

## 7. Launch gates (all mandatory)

| Gate | Evidence required | Owner |
|---|---|---|
| Corporate | Formed entity, ownership, tax and bank records | Founder / corporate counsel |
| Legal model | Written U.S. and local-country opinions per game and flow | Gaming counsel |
| State coverage | Signed state/territory matrix; default deny | Gaming counsel / compliance |
| Official rules | Approved rules, AMOE, disclosures, prize procedures | Gaming counsel |
| Payments | Written processor/acquirer approval for exact model | Founder / payments partner |
| Funds flow | Money-transmission, stored-value, BSA/AML and tax analysis | Regulatory counsel |
| Trust & safety | KYC, age, geolocation, fraud, responsible-play controls | Compliance lead |
| Security | Pen test, access review, incident and recovery tests | Engineering |
| Fairness | RNG/game testing and audit evidence where required | Independent lab / counsel |
| Operations | Reconciliation, support, complaints, dispute and payout SOPs | Operations |
| Release | Signed launch checklist and dated approvals | Founder + counsel |

No gate may be marked complete based solely on a verbal assurance, a vendor signup, a test transaction, or a prior approval for a different product.

## 8. Budget reality and sequencing

The previously stated setup budget was under $25,000. That may cover initial entity setup, a scoped legal feasibility review, and a limited prototype, but should not be represented as sufficient for a multi-country, multi-state real-money launch. Licensing, local opinions, testing labs, compliance vendors, reserves, insurance, banking, and ongoing counsel can materially exceed it.

Recommended first spend:
1. U.S. gaming counsel feasibility memo and 50-state triage.
2. One proposed foreign market feasibility memo.
3. Entity and tax structuring only after counsel recommends a path.
4. Vendor pre-screening using full disclosure; no production integrations until written approvals.
5. Build compliance gates and free-play product while legal work proceeds.

## 9. Immediate founder decisions and documents needed

- Confirm intended legal entity and formation state with counsel.
- Identify the actual individual beneficial owner(s), source of funds, and business address for regulated-vendor onboarding (provide only through secure vendor channels, not public repository issues).
- Select the first foreign country for counsel review; “international” is not a usable jurisdiction.
- Choose the initial U.S. pilot state only after counsel's written clearance. Utah should remain blocked unless Utah counsel provides a specific written opinion supporting the proposed mechanics.
- Provide a full game/coin flow diagram, including whether GC/SC can be bought, earned, gifted, transferred, wagered, or redeemed.
- Obtain processor and bank approval for the exact product, not a generic e-commerce account.

## 10. Reference sources reviewed

- U.S. federal UIGEA, 31 U.S.C. §5363 and definitions: https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title31-section5363
- FTC advertising/sweepstakes guidance: https://www.ftc.gov/business-guidance/resources/advertising-faqs-guide-small-business
- FTC prize and sweepstakes consumer guidance: https://consumer.ftc.gov/articles/fake-prize-sweepstakes-and-lottery-scams
- FinCEN MSB registration and guidance: https://www.fincen.gov/resources/money-services-business-msb-registration
- FinCEN virtual-currency guidance: https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-persons-administering
- U.S. Treasury 2026 National Money Laundering Risk Assessment: https://home.treasury.gov/system/files/246/2026-NMLRA.pdf
- Stripe restricted businesses: https://stripe.com/legal/restricted-businesses
- PayPal gambling policy: https://www.paypal.com/us/cshelp/article/what-gambling-activities-does-paypal-prohibit-help391
- UK Gambling Commission free draws and prize competitions: https://www.gamblingcommission.gov.uk/public-and-players/guide/page/free-draws-and-prize-competitions
- Malta Gaming Authority remote gaming services: https://www.mga.org.mt/licensee-hub/applications/b2c-licences/remote-gaming-services/
- State law tracking is secondary research only; verify enacted text and current status with local counsel: https://www.recordinglaw.com/data-stories/sweepstakes-casino-laws-by-state/

---
**Release rule:** Until every applicable launch gate is documented and signed, production remains free-play only and all payment, cash-equivalent, and redemption capabilities remain disabled.
