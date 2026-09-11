# CELESTIAL ORACLE — PRODUCTION DATABASE MIGRATION PLAN (PostgreSQL)
**Document ID:** `DATABASE_MIGRATION_PLAN.md`  
**Target Engine:** PostgreSQL 15+ / Cloud SQL / Supabase  
**Auditing Authority:** Data Architecture & Distributed Systems Engineering  

---

## 1. Executive Summary

The current application uses an in-memory database with a local JSON file store (`data_store.json`). This architecture is **TEMPORARY MVP ONLY** and is **UNSAFE for production release**.

This document outlines the strict production PostgreSQL schema, foreign key relationships, index topologies, ACID transaction boundaries, and data migration strategy necessary to support multi-instance horizontal scaling, zero data loss, and double-spend protection.

---

## 2. Entity Persistence Classification

| Entity | Current Storage | Production Classification | Failure Mode Under High Load / Crash |
| :--- | :--- | :--- | :--- |
| **Users & Auth** | JSON file | **UNSAFE** | Split-brain users created across multiple container instances; profile changes lost on container restart. |
| **Credit Balances** | In-memory count | **UNSAFE (CRITICAL)** | Double-spend vulnerability during concurrent reading requests. Balance resets to zero or old state on redeploy. |
| **Credit Transactions** | JSON array | **UNSAFE (CRITICAL)** | Unauditable ledger if writes collide. Lost transaction receipts. |
| **Payments / Orders** | In-memory | **UNSAFE (CRITICAL)** | Purchases credited on one node will not exist on other nodes; no idempotency key protection. |
| **Readings & Draws** | JSON object | **UNSAFE** | User readings vanish on redeployment. Broken bookmarks and history links. |
| **Subscriptions** | User profile flag | **UNSAFE** | Inability to track renewal periods, grace periods, or chargeback cancellations. |
| **Coupons** | JSON object | **UNSAFE** | Concurrent requests can exceed `maxUses` limit due to lack of row locking. |
| **CMS Articles** | JSON / Seed | **TEMPORARY MVP** | Articles edited in admin dashboard are overwritten on codebase redeploy. |
| **Ad Settings** | JSON object | **SAFE AS ENV / CONFIG** | Can be stored in database or configured via environment variables. |
| **Analytics & AI Logs** | JSON array | **UNSAFE** | Rapid file writes cause I/O bottlenecks and eventual write truncation. |

---

## 3. PostgreSQL Production Schema (DDL)

```sql
-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. USERS TABLE
CREATE TABLE users (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL DEFAULT 'Curious Seeker',
    email VARCHAR(255) UNIQUE,
    role VARCHAR(32) NOT NULL DEFAULT 'user', -- 'guest', 'user', 'admin'
    credits INTEGER NOT NULL DEFAULT 3 CHECK (credits >= 0),
    subscription_tier VARCHAR(64) NOT NULL DEFAULT 'free', -- 'free', 'mystic', 'celestial_unlimited'
    has_ad_free BOOLEAN NOT NULL DEFAULT FALSE,
    birth_date DATE,
    birth_time TIME,
    birth_location VARCHAR(255),
    zodiac_sign VARCHAR(32),
    mother_name VARCHAR(255),
    streak_count INTEGER NOT NULL DEFAULT 1,
    last_daily_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- 3. CREDIT TRANSACTIONS LEDGER (DOUBLE-ENTRY & AUDITABLE)
CREATE TABLE credit_transactions (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount INTEGER NOT NULL, -- Positive for top-up, negative for spend
    balance_after INTEGER NOT NULL,
    type VARCHAR(32) NOT NULL, -- 'purchase', 'reading_spend', 'bonus', 'coupon', 'refund'
    description TEXT NOT NULL,
    reference_id VARCHAR(64), -- reading_id, payment_id, or coupon_code
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transactions_user_id ON credit_transactions(user_id);
CREATE INDEX idx_transactions_created_at ON credit_transactions(created_at DESC);

-- 4. PAYMENTS & ORDER FULFILLMENT (IDEMPOTENT)
CREATE TABLE payments (
    id VARCHAR(64) PRIMARY KEY, -- payment provider checkout session ID / payment_intent
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id VARCHAR(64) NOT NULL,
    amount_cents INTEGER NOT NULL,
    currency VARCHAR(8) NOT NULL DEFAULT 'usd',
    provider VARCHAR(32) NOT NULL DEFAULT 'stripe',
    status VARCHAR(32) NOT NULL, -- 'pending', 'succeeded', 'failed', 'refunded'
    idempotency_key VARCHAR(128) UNIQUE,
    raw_payload JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_payments_user ON payments(user_id);
CREATE INDEX idx_payments_status ON payments(status);

-- 5. SUBSCRIPTIONS TABLE
CREATE TABLE subscriptions (
    id VARCHAR(64) PRIMARY KEY, -- Stripe subscription ID
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    tier VARCHAR(64) NOT NULL,
    status VARCHAR(32) NOT NULL, -- 'active', 'past_due', 'canceled', 'trialing'
    current_period_start TIMESTAMPTZ NOT NULL,
    current_period_end TIMESTAMPTZ NOT NULL,
    cancel_at_period_end BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_subs_user_id ON subscriptions(user_id);

-- 6. READINGS TABLE
CREATE TABLE readings (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reading_type VARCHAR(64) NOT NULL,
    title VARCHAR(255) NOT NULL,
    summary TEXT NOT NULL,
    energy_around_you TEXT NOT NULL,
    what_is_changing TEXT NOT NULL,
    unseen_factors TEXT NOT NULL,
    love_and_relationships TEXT,
    career_and_abundance TEXT,
    coming_period TEXT NOT NULL,
    what_to_watch_for TEXT NOT NULL,
    reflection_message TEXT NOT NULL,
    symbols JSONB NOT NULL,
    premium_insights JSONB,
    symbolic_context JSONB NOT NULL,
    quality_score NUMERIC(5,2) NOT NULL DEFAULT 95.0,
    is_unlocked BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_readings_user_created ON readings(user_id, created_at DESC);
CREATE INDEX idx_readings_type ON readings(reading_type);

-- 7. READING FEEDBACK
CREATE TABLE reading_feedback (
    id SERIAL PRIMARY KEY,
    reading_id VARCHAR(64) NOT NULL REFERENCES readings(id) ON DELETE CASCADE,
    user_id VARCHAR(64) REFERENCES users(id) ON DELETE SET NULL,
    resonance VARCHAR(32) NOT NULL, -- 'deeply_resonant', 'mostly_accurate', 'partially', 'unclear'
    note TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_feedback_reading ON reading_feedback(reading_id);

-- 8. COUPONS TABLE (CONCURRENCY-SAFE)
CREATE TABLE coupons (
    code VARCHAR(64) PRIMARY KEY,
    credits INTEGER NOT NULL,
    max_uses INTEGER NOT NULL DEFAULT 500,
    used_count INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 9. AI USAGE & TELEMETRY LOGS
CREATE TABLE ai_usage_logs (
    id SERIAL PRIMARY KEY,
    reading_id VARCHAR(64) NOT NULL REFERENCES readings(id) ON DELETE CASCADE,
    model VARCHAR(64) NOT NULL,
    tokens INTEGER NOT NULL DEFAULT 0,
    cost_usd NUMERIC(8,5) NOT NULL DEFAULT 0,
    latency_ms INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

---

## 4. Transaction Boundaries & Concurrency Isolation

### 4.1 Atomic Credit Consumption (`deduct_credits`)
To eliminate race conditions and double-spending, all credit deductions must execute within a strict serializable transaction with row-level locks:

```sql
BEGIN TRANSACTION;

-- Lock the user row for update
SELECT credits, subscription_tier 
FROM users 
WHERE id = $1 
FOR UPDATE;

-- If subscription is active, consume 0 credits and log transaction
-- If credits >= required_cost:
UPDATE users 
SET credits = credits - $cost, updated_at = NOW() 
WHERE id = $1;

INSERT INTO credit_transactions (id, user_id, amount, balance_after, type, description, reference_id)
VALUES ($tx_id, $1, -$cost, $new_balance, 'reading_spend', $desc, $reading_id);

UPDATE readings 
SET is_unlocked = TRUE 
WHERE id = $reading_id;

COMMIT;
```

### 4.2 Webhook Idempotency for Payment Fulfillment
```sql
BEGIN TRANSACTION;

-- Check if payment event has already been processed
SELECT id FROM payments WHERE idempotency_key = $stripe_event_id FOR UPDATE;

-- If not found, insert payment record
INSERT INTO payments (id, user_id, product_id, amount_cents, provider, status, idempotency_key, raw_payload)
VALUES ($payment_id, $user_id, $product_id, $amount, 'stripe', 'succeeded', $stripe_event_id, $payload);

-- Lock user and add credits
UPDATE users 
SET credits = credits + $credit_val, updated_at = NOW() 
WHERE id = $user_id 
RETURNING credits;

INSERT INTO credit_transactions (id, user_id, amount, balance_after, type, description, reference_id)
VALUES ($tx_id, $user_id, $credit_val, $new_balance, 'purchase', $desc, $payment_id);

COMMIT;
```

---

## 5. Data Migration & Rollback Strategy

1. **Step 1 (Pre-migration Export):** Parse existing `data_store.json` and generate an SQL seed script (`seed_migration.sql`).
2. **Step 2 (Schema Creation):** Apply DDL schema with migrations tool (e.g. Drizzle or Prisma).
3. **Step 3 (Dual-Write / Verification):** Deploy database-backed API services in staging; run data integrity assertions comparing balances.
4. **Step 4 (Cutover):** Switch `DATABASE_URL` in production container environment.
5. **Rollback Strategy:** If database connection latency exceeds 200ms or migration fails, failover to static read-only maintenance mode with snapshot backup restoration.
