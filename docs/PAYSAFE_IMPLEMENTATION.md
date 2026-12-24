# NEON ROYALE — Paysafe integration decision

## Selection
Preferred processor: Paysafe iGaming / Paysafe Checkout, subject to Paysafe underwriting, written acceptance by the licensed New Jersey operator, and confirmation that the exact NEON ROYALE legal entity, brand, app, domain, and payment flows are approved.

Why selected:
- Paysafe markets a dedicated iGaming payment solution.
- Paysafe publicly announced New Jersey online-casino payment processing partnerships, including Hard Rock Online Casino NJ.
- Paysafe Checkout provides a hosted payment experience and server-to-server transaction processing.

References:
- https://www.paysafe.com/us-en/industries-we-serve/igaming/
- https://www.paysafe.com/us-en/paysafegroup/news/paysafe-partners-with-hard-rock-online-casino-new-jersey-for-payment-processing-solutions/
- https://developer.paysafe.com/en/api-docs/paysafe-checkout/overview/
- https://developer.paysafe.com/en/api-docs/payments-api/get-started/
- https://developer.paysafe.com/en/api-docs/payments-api/configure-webhooks/

## Integration decision
Use Paysafe Checkout for hosted/tokenized payment collection where Paysafe and the operator approve the specific flow. The app must never receive or store card numbers, CVVs, private API credentials, or bank credentials. The public key may be used only as documented by Paysafe; private keys stay in the backend secret manager.

## Required before executable provider integration
The current repository is a Vite/React/Capacitor client and does not yet contain a deployed trusted backend or operator wallet/ledger integration. Do not add fake endpoints or guess the operator API. Obtain:
1. Paysafe merchant account approval for regulated New Jersey iGaming and the approved legal entity/brand.
2. Paysafe Checkout sandbox account, public key, private key, exact test base URL, enabled payment methods, API version, and integration/certification instructions.
3. Written operator approval of Paysafe and the selected checkout/payment methods.
4. Operator's player authentication/session, account eligibility, geolocation, deposit limits, wallet/ledger, withdrawal/payout, reversal/refund, and reconciliation API specifications.
5. The approved backend hosting target and its encrypted secret manager.

## Required backend behavior
- Create payment sessions only after server-side operator authentication and eligibility checks.
- Use Paysafe-hosted checkout/tokenization; send payment handles to the backend, never secret credentials to the APK.
- Create payment transactions server-to-server with idempotency and durable transaction records.
- Verify Paysafe webhook authenticity using the currently documented Paysafe mechanism; persist event IDs and reject replay/duplicate processing.
- Credit player funds only after authoritative processor confirmation AND the operator's wallet/ledger accepts the transaction.
- Route withdrawals through the operator's approved payout workflow and risk checks.
- Reconcile provider reports, operator ledger, refunds, chargebacks, and payout statuses.
- Keep demo credits entirely separate from real-money balances.

## Environment variable placeholders
Configure these only in the backend host's encrypted secret manager. Never commit values:
- PAYSAFE_ENVIRONMENT=test
- PAYSAFE_CHECKOUT_PUBLIC_KEY=
- PAYSAFE_API_KEY_USERNAME=
- PAYSAFE_API_KEY_PASSWORD=
- PAYSAFE_API_BASE_URL=
- OPERATOR_API_BASE_URL=
- OPERATOR_CLIENT_ID=
- OPERATOR_CLIENT_SECRET=
- OPERATOR_WEBHOOK_PUBLIC_KEY=

## Release gates
No live deposits, withdrawals, balances, or wagering may be enabled until Paysafe has approved the merchant and use case, the licensed operator and required New Jersey approvals have signed off, sandbox certification and security testing pass, and production credentials/activation are issued. A successful APK build does not satisfy these requirements.
