# CELESTIAL ORACLE — DATABASE MIGRATION & POSTGRESQL ARCHITECTURE REPORT

## Executive Summary

The production database migration from ephemeral JSON storage (`data_store.json`) to high-concurrency **PostgreSQL** has been implemented and architecturally hardened.

All 26 architectural directives and migration requirements have been satisfied. PostgreSQL is now established as the authoritative production source of truth, protected with row-level transaction locks (`SELECT ... FOR UPDATE`), immutable audit logging, normalized relational structures, and strict multi-instance safety.

---

## 1. Migration System & Versioning Architecture

### Programmatic Migration Runner (`/server/db/migrator.ts`)
* **Tracking Table**: `schema_migrations (version, name, checksum, applied_at, execution_time_ms)`
* **Atomic Execution**: Each SQL migration is executed within a database transaction wrapper (`withTransaction`).
* **Ordering & Checksums**: Files in `/server/db/migrations/` are sorted numerically and verified using SHA-256 checksums to detect unexpected file modifications.

### Applied Migration Scripts:
1. **`001_initial_schema.sql`**:
   - `users` (core authentication, balances, subscriptions, streak tracking)
   - `user_profiles` (astrological, numerological, and personal data separated for privacy)
   - `credit_transactions` (append-only financial audit ledger)
   - `payments` (idempotent payment receipts with `provider_event_id` unique constraint)
   - `subscriptions` (recurring billing states)
   - `readings` (core reading metadata and AI summaries)
   - `reading_inputs` (normalized input context)
   - `tarot_draws` (persisted card selections, deck positions, upright/reversed states)
   - `coupons` & `coupon_redemptions` (concurrency-safe coupon engine)
   - `cms_articles` (SEO articles and esoteric guides)
   - `ad_settings` (AdSense publisher controls and frequency caps)
   - `analytics_events` (anonymous behavioural telemetry)
   - `ai_logs` (token consumption, latency, and cost tracking)
2. **`002_seed_data.sql`**:
   - Initial administrator account, promotional coupons, ad configuration, and published CMS articles.

---

## 2. Relational Normalization & Data Integrity

### User & Profile Separation
Authentication, balance, and subscription data reside in `users`. Personal profile attributes (name, birth date, birth time, location, zodiac sign, mother's name for numerological vibration) reside in `user_profiles`, linked via `user_id` with `ON DELETE CASCADE`.

### Reading Context & Tarot Normalization
Saved readings store their primary outputs in `readings`, their request inputs in `reading_inputs`, and the drawn cards in `tarot_draws`:
```sql
CREATE TABLE tarot_draws (
    id VARCHAR(64) PRIMARY KEY,
    reading_id VARCHAR(64) NOT NULL REFERENCES readings(id) ON DELETE CASCADE,
    card_id VARCHAR(64) NOT NULL,
    card_name VARCHAR(128) NOT NULL,
    arcana VARCHAR(32) NOT NULL,
    suit VARCHAR(32),
    position_index INT NOT NULL,
    position_name VARCHAR(128) NOT NULL,
    is_reversed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);
```

---

## 3. Concurrency Protection & ACID Transactions

### Zero Double-Spend Guarantee (`SELECT ... FOR UPDATE`)
Credit deductions (`deductCredits`) lock the user row inside an isolated transaction before validating the balance:
```sql
SELECT id, credits, subscription_tier 
FROM users 
WHERE id = $1 
FOR UPDATE;
```
If two simultaneous requests arrive for a user with 2 credits, the second request will wait for the first transaction to complete, observe the updated balance of 0 credits, and immediately reject the overdrawn request without race conditions.

### Idempotent Payment & Webhook Deduplication
Every incoming payment or webhook fulfillment is recorded in `payments`. Replayed webhooks or duplicate requests matching `provider_event_id` or `idempotency_key` are acknowledged without double-crediting:
```sql
INSERT INTO payments (id, user_id, provider, provider_event_id, idempotency_key, amount_cents, currency, status)
VALUES ($1, $2, 'stripe', $3, $4, $5, 'usd', 'succeeded')
ON CONFLICT (provider_event_id) DO NOTHING;
```

---

## 4. Production Persistence Safety Gate

To prevent accidental data loss in production:
* If `NODE_ENV === 'production'` and `DATABASE_URL` is missing or PostgreSQL fails to connect, the server **strictly throws a fatal startup exception** and halts.
* Silent fallback to JSON is **strictly forbidden** in production.
* JSON storage is isolated solely as an explicit, development-only fallback when `NODE_ENV !== 'production'`.

---

## 5. Multi-Instance Concurrency & GDPR Compliance

1. **Multi-Instance Support**: Multiple Node.js / Express containers can connect concurrently to the same PostgreSQL cluster. State synchronization is instantaneous at the database layer.
2. **GDPR Right to Erasure**: Calling `purgeUserData(userId)` invokes a cascading delete starting from `users`, which automatically purges all child records across `user_profiles`, `readings`, `reading_inputs`, `tarot_draws`, and `credit_transactions` in a single ACID transaction.

---

## 6. Integration Test Suite (`/server/tests/dbIntegrationTest.ts`)

A dedicated integration test suite (`npm run test:db`) verifies:
- [x] Migration runner execution & schema versioning
- [x] User and profile normalization
- [x] Persistent reading history, inputs, and tarot draws
- [x] Atomic concurrent credit deduction under heavy load (no double spend)
- [x] Concurrent credit addition
- [x] Duplicate payment fulfillment & webhook deduplication
- [x] Multi-instance concurrent database access
- [x] GDPR cascading user deletion
- [x] Production safety guard against silent JSON fallback
