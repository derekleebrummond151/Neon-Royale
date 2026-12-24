# NEON ROYALE — Approved Operator / Payment Provider Handoff

## Integration status
This is an integration-ready handoff checklist, not a live payment integration. The repository currently contains a client-side demo wallet only. No production payment credentials, merchant account, operator API, wallet ledger, or real-money transactions are configured.

## Required counterparties
Before implementation, record the exact legal entities and approved products:
- Licensed New Jersey internet gaming operator / permit holder:
- Operator technical integration contact:
- Approved gaming payment processor / acquiring product:
- Processor technical integration contact:
- Operator-approved wallet / player account platform:
- Written approval reference and effective scope (brand, domain, app, games, NJ):

Do not place API keys, signing secrets, private certificates, bank details, card data, or player data in this repository or a mobile app.

## Required vendor materials
Request from the operator and processor:
1. Sandbox API documentation, base URLs, SDK versions, and supported mobile/web flows.
2. Authentication method, token scopes, key rotation, webhook signature scheme, and IP allowlists (if applicable).
3. Hosted checkout / tokenization documentation and PCI responsibility matrix.
4. Deposit, withdrawal, reversal, refund, chargeback, and reconciliation lifecycle definitions.
5. Idempotency rules, retry policy, webhook delivery guarantees, event schemas, and test vectors.
6. Approved payment methods, limits, risk rules, settlement timing, and player-funds handling responsibilities.
7. Test credentials issued for the sandbox and documented certification cases.
8. Written production go-live confirmation covering NEON ROYALE's brand/app, New Jersey, games, domains, and payment method.

## Target implementation (server-side only)
- The Android app must never call payment-provider secret APIs directly.
- The app requests a payment intent/session from a NEON ROYALE backend.
- Backend authenticates the player with the operator's approved identity/session flow and checks eligibility.
- Backend creates a hosted/tokenized processor session using server-held sandbox credentials.
- The app opens only the processor/operator-hosted payment UI returned by the backend.
- Backend verifies signed webhooks, timestamp tolerance, event identity, idempotency, and transaction state.
- The operator's wallet/ledger remains the source of truth. Never credit a balance from a client callback or unverified redirect.
- Withdrawal requests are submitted to the operator-controlled workflow; the client only displays authoritative status.
- Keep demo credits and real-money balances completely separate.

## Environment variable names (server deployment only)
Use the deployment platform's encrypted secret manager. These are names/placeholders, not working credentials:
- OPERATOR_API_BASE_URL
- OPERATOR_CLIENT_ID
- OPERATOR_CLIENT_SECRET
- OPERATOR_OIDC_ISSUER
- OPERATOR_WEBHOOK_PUBLIC_KEY
- GAMING_PAYMENT_API_BASE_URL
- GAMING_PAYMENT_MERCHANT_ID
- GAMING_PAYMENT_API_KEY
- GAMING_PAYMENT_WEBHOOK_SECRET
- APP_PUBLIC_BASE_URL

Never define secret values in Vite `VITE_*` variables, Capacitor config, source code, GitHub commits, or APK assets. Do not use production keys until operator and processor issue them and authorize production use.

## Certification / launch gates
- Written operator authorization for brand, software, domain, app, game catalog, and New Jersey.
- Required NJ regulator approvals / registrations and operator sign-off completed.
- Sandbox integration and vendor certification passed.
- KYC/AML, age verification, geolocation, sanctions/fraud, responsible gaming, self-exclusion, and account restrictions integrated under operator control.
- Payment security review, PCI scope confirmed, penetration testing, incident response, audit logging, reconciliation, and dispute handling accepted.
- Production secrets provisioned securely by authorized administrators.
- Operator and processor provide explicit production activation approval.

Until all gates are satisfied, keep deposits, withdrawals, cash balances, and wagering disabled. Do not represent demo credits as money or redeemable value.
