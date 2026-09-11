# CELESTIAL ORACLE — STRIPE TEST MODE INTEGRATION GUIDE

**Document ID:** `STRIPE_INTEGRATION.md`  
**Target Environment:** Test Mode Only (`PAYMENT_PROVIDER=stripe`)  
**Security Level:** Server-Side Authoritative & Webhook-Enforced  
**Last Verified:** August 26, 2026  

---

## 1. Architectural Overview & Payment Lifecycle

Celestial Oracle uses a server-authoritative financial ledger where **no credits or subscriptions are ever granted based on frontend callbacks, URL parameters, or client payloads**.

### Lifecycle Architecture

```
User (Browser)
   │
   ▼
1. POST /api/monetization/create-checkout
   │  (Receives: { productId, userId })
   │  (Server queries authoritative INITIAL_PRODUCTS catalog)
   │
   ▼
2. Stripe Test Mode Checkout Session Created
   │  (Includes metadata: userId, productId, creditValue, tier)
   │  (Returns: checkoutUrl)
   │
   ▼
3. User completes Test Card checkout on Stripe
   │
   ▼
4. Stripe Webhook Dispatch: POST /api/webhooks/stripe
   │  (Transmits raw JSON payload + Stripe-Signature header)
   │
   ▼
5. Raw Body HMAC-SHA256 Signature Verification
   │  (stripe.webhooks.constructEvent(req.body, sig, STRIPE_WEBHOOK_SECRET))
   │  (400 Bad Request if signature invalid or tampered)
   │
   ▼
6. Idempotency & Replay Protection Gate
   │  (Checks provider_event_id and provider_payment_id in PostgreSQL)
   │  (If already processed, safely acknowledges with 200 OK without re-crediting)
   │
   ▼
7. PostgreSQL ACID Transaction (with Row-Level Locks)
   │  ├─ SELECT credits FROM users WHERE id = $1 FOR UPDATE
   │  ├─ UPDATE users SET credits = credits + $N, updated_at = NOW()
   │  ├─ INSERT INTO payments (id, provider_payment_id, provider_event_id, ...)
   │  └─ INSERT INTO credit_transactions (id, user_id, amount, balance_after, type, ...)
   │
   ▼
8. Updated User Balance Verified & Logged
```

---

## 2. Server-Authoritative Product Catalog

The product catalog (`INITIAL_PRODUCTS` in `server/db/pgService.ts`) is strictly managed server-side:

| Product ID | Type | Price (USD) | Value / Tier | Server Guarantee |
| :--- | :--- | :--- | :--- | :--- |
| `credits_10` | Credits | $4.99 | 10 Credits | Non-expiring reading credits |
| `credits_25` | Credits | $9.99 | 25 Credits | Non-expiring reading credits (Popular) |
| `credits_50` | Credits | $17.99 | 50 Credits | Non-expiring reading credits |
| `sub_mystic` | Subscription | $12.99/mo | `mystic` | 15 monthly credits + ad-free |
| `sub_celestial` | Subscription | $24.99/mo | `celestial_unlimited` | Limitless full readings + VIP routing |

Client requests cannot alter prices, credit amounts, or subscription duration. Any unrecognized `productId` causes an immediate `404 Not Found`.

---

## 3. Supported Webhook Events

The webhook endpoint (`POST /api/webhooks/stripe`) listens for the following event types:

### 1. `checkout.session.completed`
- **Trigger:** A customer successfully completes checkout in Stripe Test Mode.
- **Handling:** Extracts `userId`, `productId`, `payment_intent`, and `eventId`. Initiates PostgreSQL transaction to credit user wallet or activate subscription, recording payment and credit transaction ledger entries.
- **Idempotency:** Replayed events check `provider_event_id` and return `{ alreadyProcessed: true }` without touching user balances.

### 2. `payment_intent.succeeded`
- **Trigger:** Direct payment intent succeeds.
- **Handling:** Secondary fulfillment path if metadata is present and payment has not already been fulfilled by `checkout.session.completed`.

### 3. `payment_intent.payment_failed`
- **Trigger:** A test card fails, declines, or has insufficient funds.
- **Handling:** Updates or inserts payment record with `status = 'failed'` and logs safe failure reason without exposing customer credentials.

### 4. `charge.refunded`
- **Trigger:** A charge is refunded via Stripe Dashboard or API.
- **Handling:** Within a PostgreSQL transaction, finds the original payment, marks it as `refunded`, deducts the granted credits from the user's wallet with `FOR UPDATE` lock, and records a `refund` ledger transaction with negative credit value.

---

## 4. Test Mode & Security Guards

1. **Live Key Blocking:**
   - If a live key starting with `sk_live_` is configured while in Test Mode, `getStripeClient()` throws a fatal security exception refusing execution.
2. **Raw Body Integrity:**
   - Express route `/api/webhooks/stripe` mounts `express.raw({ type: 'application/json' })` before general body parsers, ensuring HMAC signature verification receives the exact byte-for-byte payload sent by Stripe.
3. **Zero Secret Exposure:**
   - `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` are never referenced in frontend code and never bundled in Vite client builds.
4. **Log Sanitization:**
   - Payment logs record event IDs, product IDs, and amounts in cents, strictly excluding token identifiers, card PANs, and secret keys.

---

## 5. Local & CI Testing

### Automated Test Suite
Run the full test suite with:

```bash
# Run PostgreSQL database persistence tests
npm run test:db

# Run Stripe test mode & webhook integration tests (31 test cases)
npm run test:stripe

# Run complete verification
npm test
```

### Testing with Stripe CLI
To forward live Stripe test webhooks to your local dev environment:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Trigger test events:
```bash
stripe trigger checkout.session.completed
stripe trigger payment_intent.payment_failed
stripe trigger charge.refunded
```
