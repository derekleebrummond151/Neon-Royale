# Real-money gaming readiness — NEON ROYALE

## Current status

This repository is a front-end prototype. The wallet balance is local demo state only. No payment processor, player funds ledger, game wagering, prize payout, or withdrawal is connected. Do not represent the prototype as a licensed casino or accept customer funds.

## Required operating model

NEON ROYALE's intended model is a partnership with a properly licensed US gaming operator. The operator and its counsel must determine which states, game types, vendors, and payment methods are authorized. A US-only audience does not mean nationwide availability: online gambling authorization is state-specific.

Before launch, obtain written confirmation of:
- The licensed operator, approved brands/domains, game catalog, and permitted jurisdictions.
- Gaming regulator approvals and required supplier/platform registrations.
- Approved geolocation, identity/age verification, KYC/AML, sanctions screening, and fraud vendors.
- Approved payment processor/acquirer and permitted deposit/withdrawal methods.
- Player-funds custody, reconciliation, chargeback, dispute, tax reporting, and record-retention responsibilities.
- Responsible-gaming controls, self-exclusion, limits, time-outs, and required player notices.

## Target production architecture

1. **Client:** React + Capacitor. Client requests are never trusted for balance, eligibility, game outcomes, or payment status.
2. **Identity:** Server-side account service with MFA, verified identity, age checks, and operator-approved onboarding.
3. **Eligibility:** Server-side state geolocation and jurisdiction rules checked at login and before every regulated action. Deny by default when location is unavailable, spoofed, or outside an approved area.
4. **Compliance:** Operator-approved KYC/AML, sanctions, fraud, responsible-gaming, self-exclusion, and audit integrations.
5. **Wallet ledger:** Server-authoritative, double-entry ledger with immutable transaction records, idempotency keys, reconciliation, and strict separation of demo credits from real-money balances.
6. **Payments:** Integrate only the licensed operator's approved gaming payment provider. Use hosted/tokenized payment components; never store raw card or bank credentials. Verify signed provider webhooks server-to-server before crediting or debiting a ledger.
7. **Games:** Use certified content from vendors approved for the operator and jurisdiction. Game outcomes and settlement must be server/vendor-authoritative and auditable.
8. **Operations:** Monitoring, incident response, access controls, encryption, backups, penetration testing, and regulator/operator reporting.

## Release gates

Real-money buttons and endpoints must remain disabled until the operator, regulator, jurisdiction, payment provider, geolocation, KYC/AML, responsible-gaming, and security approvals are documented and tested. Never put provider secrets in the mobile app or repository.

## Android build

The GitHub Actions workflow builds the web app, creates the Capacitor Android project, and uploads a **debug APK** as a workflow artifact. A debug APK is for testing only; it is not a Play Store release. Production distribution requires a signing key managed outside source control, a release build, app/privacy disclosures, and required store/regulatory approvals.
