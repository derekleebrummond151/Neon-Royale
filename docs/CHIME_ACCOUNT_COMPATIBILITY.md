# Chime settlement compatibility — NEON ROYALE

**Decision: Chime is not an eligible business settlement destination for this project based on Chime's published account information.**

As of the review on 2026-12-24, Chime states that it does not offer business accounts and that its checking accounts are for individual, personal use only. Chime's help center: https://help.chime.com/account-security-00b00e5a/account-info-9fa82bb4/does-chime-offer-joint-accounts-or-business-accounts-1595d11d

Therefore:

- Do not label a personal Chime checking account as a Chime Business account.
- Do not connect a personal Chime account to NEON ROYALE to receive player deposits, casino settlement proceeds, or business payouts.
- Do not collect or store Chime login credentials, debit-card details, account numbers, or routing numbers in the app or repository.
- Do not attempt to route player funds through peer-to-peer transfers or disguise the source or purpose of gaming transactions.
- A payment processor's approval does not override the receiving institution's account terms.

## Required alternative

Before implementing any live-money settlement path, obtain written confirmation from:
1. The licensed gaming operator responsible for the specific jurisdiction and product.
2. The operator-approved gaming payment processor/acquirer.
3. A bank or financial institution that explicitly supports the business entity and the disclosed regulated-gaming settlement activity.

The operator and processor must confirm the permitted jurisdictions, games, payment methods, merchant of record, player-funds custody, withdrawals, reconciliation, chargebacks, and compliance responsibilities.

## Implementation status

- Chime settlement: **not integrated; not supported for business use based on published Chime account information**.
- Live deposits and withdrawals: **disabled**.
- Player balances: **demo-only; no cash value**.
- Google Pay: **not enabled for wagering**; only consider after written approval from Google, the licensed operator, and the approved processor.
- No credentials or payment secrets belong in source control or the Android client.

This document is an engineering and compliance gate, not legal advice or evidence of licensing or payment approval.
