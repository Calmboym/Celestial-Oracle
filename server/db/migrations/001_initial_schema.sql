-- CELESTIAL ORACLE: PRODUCTION POSTGRESQL SCHEMA (MIGRATION 001)
-- Strict Constraints, Normalized Profiles, Reading Context, Audit Ledger, Idempotent Payments

-- 1. USERS (Core Account & Auth Identity)
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(64) PRIMARY KEY,
    email VARCHAR(255) UNIQUE,
    role VARCHAR(32) NOT NULL DEFAULT 'guest' CHECK (role IN ('guest', 'user', 'admin')),
    credits INTEGER NOT NULL DEFAULT 3 CHECK (credits >= 0),
    subscription_tier VARCHAR(64) NOT NULL DEFAULT 'free' CHECK (subscription_tier IN ('free', 'mystic', 'celestial_unlimited')),
    has_ad_free BOOLEAN NOT NULL DEFAULT FALSE,
    streak_count INTEGER NOT NULL DEFAULT 1 CHECK (streak_count >= 0),
    last_daily_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- 2. USER PROFILES (Separated Personal Astrological & Reading Attributes)
CREATE TABLE IF NOT EXISTS user_profiles (
    user_id VARCHAR(64) PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL DEFAULT 'Curious Seeker',
    birth_date DATE,
    birth_time TIME,
    birth_location VARCHAR(255),
    zodiac_sign VARCHAR(32),
    mother_name VARCHAR(255),
    preferences JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 3. CREDIT TRANSACTIONS (Append-Only Double-Entry Audit Ledger)
CREATE TABLE IF NOT EXISTS credit_transactions (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount INTEGER NOT NULL, -- Negative for spend, positive for top-up
    balance_after INTEGER NOT NULL CHECK (balance_after >= 0),
    type VARCHAR(32) NOT NULL CHECK (type IN ('purchase', 'reading_spend', 'bonus', 'coupon', 'refund')),
    description TEXT NOT NULL,
    reference_id VARCHAR(64),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_credit_transactions_user ON credit_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_credit_transactions_created ON credit_transactions(created_at DESC);

-- 4. PAYMENTS & ORDER FULFILLMENT (Idempotent Payment Modeling)
CREATE TABLE IF NOT EXISTS payments (
    id VARCHAR(64) PRIMARY KEY, -- Internal Payment ID
    provider_payment_id VARCHAR(128),
    provider_event_id VARCHAR(128) UNIQUE, -- Prevents duplicate webhook execution
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id VARCHAR(64) NOT NULL,
    amount_cents INTEGER NOT NULL CHECK (amount_cents >= 0),
    currency VARCHAR(8) NOT NULL DEFAULT 'usd',
    status VARCHAR(32) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'succeeded', 'failed', 'refunded')),
    idempotency_key VARCHAR(128) UNIQUE,
    provider VARCHAR(32) NOT NULL DEFAULT 'none',
    metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_payments_user_id ON payments(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_provider_event ON payments(provider_event_id);
CREATE INDEX IF NOT EXISTS idx_payments_idempotency ON payments(idempotency_key);

-- 5. SUBSCRIPTIONS (Authoritative Server-Side State)
CREATE TABLE IF NOT EXISTS subscriptions (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    tier VARCHAR(64) NOT NULL CHECK (tier IN ('mystic', 'celestial_unlimited')),
    status VARCHAR(32) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'past_due', 'canceled', 'trialing')),
    current_period_start TIMESTAMPTZ NOT NULL,
    current_period_end TIMESTAMPTZ NOT NULL,
    cancel_at_period_end BOOLEAN NOT NULL DEFAULT FALSE,
    provider_subscription_id VARCHAR(128) UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON subscriptions(user_id);

-- 6. READINGS (Synthesized Output & Insights)
CREATE TABLE IF NOT EXISTS readings (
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
    quality_score NUMERIC(5,2) NOT NULL DEFAULT 95.0,
    is_unlocked BOOLEAN NOT NULL DEFAULT FALSE,
    user_resonated VARCHAR(32) CHECK (user_resonated IN ('very_much', 'somewhat', 'not_really')),
    user_feedback_note TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    locale VARCHAR(10) NOT NULL DEFAULT 'fa'
);

CREATE INDEX IF NOT EXISTS idx_readings_user_id ON readings(user_id);
CREATE INDEX IF NOT EXISTS idx_readings_created ON readings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_readings_type ON readings(reading_type);
CREATE INDEX IF NOT EXISTS idx_readings_locale ON readings(locale);

-- 7. READING INPUTS (Generation Context & Grounding Parameters)
CREATE TABLE IF NOT EXISTS reading_inputs (
    id VARCHAR(64) PRIMARY KEY,
    reading_id VARCHAR(64) NOT NULL REFERENCES readings(id) ON DELETE CASCADE,
    user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    reading_type VARCHAR(64) NOT NULL,
    prompt_question TEXT,
    category VARCHAR(64),
    natal_summary JSONB,
    numerology_summary JSONB,
    spiritual_verse_id VARCHAR(64),
    dream_snippet TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_reading_inputs_reading ON reading_inputs(reading_id);

-- 8. TAROT DRAWS (Persisted Card Selections, Positions & Inversions)
CREATE TABLE IF NOT EXISTS tarot_draws (
    id VARCHAR(64) PRIMARY KEY,
    reading_id VARCHAR(64) NOT NULL REFERENCES readings(id) ON DELETE CASCADE,
    card_id VARCHAR(64) NOT NULL,
    card_name VARCHAR(128) NOT NULL,
    arcana VARCHAR(32) NOT NULL,
    suit VARCHAR(32),
    position_index INTEGER NOT NULL,
    position_name VARCHAR(128) NOT NULL,
    is_reversed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_tarot_draws_reading ON tarot_draws(reading_id);

-- 9. COUPONS (Concurrency-Safe Promotional Codes)
CREATE TABLE IF NOT EXISTS coupons (
    code VARCHAR(64) PRIMARY KEY,
    credits INTEGER NOT NULL CHECK (credits > 0),
    max_uses INTEGER NOT NULL DEFAULT 500 CHECK (max_uses >= 0),
    used_count INTEGER NOT NULL DEFAULT 0 CHECK (used_count >= 0),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 10. CMS ARTICLES (Long-Form Editorial Guides)
CREATE TABLE IF NOT EXISTS cms_articles (
    slug VARCHAR(255) PRIMARY KEY,
    id VARCHAR(64) NOT NULL,
    title VARCHAR(255) NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(64) NOT NULL,
    tags TEXT[] NOT NULL DEFAULT '{}',
    author_name VARCHAR(128) NOT NULL,
    author_role VARCHAR(128) NOT NULL,
    seo_meta_title VARCHAR(255),
    seo_meta_description TEXT,
    seo_faq_list JSONB NOT NULL DEFAULT '[]'::jsonb,
    featured_image VARCHAR(512),
    reading_time_minutes INTEGER NOT NULL DEFAULT 5,
    published_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(32) NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft', 'archived')),
    related_reading_type VARCHAR(64)
);

CREATE INDEX IF NOT EXISTS idx_cms_category ON cms_articles(category);
CREATE INDEX IF NOT EXISTS idx_cms_status ON cms_articles(status);

-- 11. AD SETTINGS (Global Configuration)
CREATE TABLE IF NOT EXISTS ad_settings (
    id VARCHAR(32) PRIMARY KEY DEFAULT 'global',
    ads_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    provider VARCHAR(32) NOT NULL DEFAULT 'none',
    publisher_id VARCHAR(64) NOT NULL DEFAULT 'ca-pub-0000000000000000',
    auto_ads_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    article_ads_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    mobile_ads_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    desktop_ads_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    reading_ads_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    homepage_ads_enabled BOOLEAN NOT NULL DEFAULT FALSE,
    ad_density VARCHAR(32) NOT NULL DEFAULT 'medium',
    ad_frequency INTEGER NOT NULL DEFAULT 3,
    excluded_routes TEXT[] NOT NULL DEFAULT '{"/checkout", "/account", "/login", "/private-reading", "/payment", "/admin"}',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 12. ANALYTICS & AUDIT EVENTS
CREATE TABLE IF NOT EXISTS analytics_events (
    id SERIAL PRIMARY KEY,
    event VARCHAR(128) NOT NULL,
    user_id VARCHAR(64),
    payload JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_analytics_event ON analytics_events(event);
CREATE INDEX IF NOT EXISTS idx_analytics_created ON analytics_events(created_at DESC);

-- 13. AI USAGE & TELEMETRY LOGS
CREATE TABLE IF NOT EXISTS ai_logs (
    id SERIAL PRIMARY KEY,
    reading_id VARCHAR(64) NOT NULL REFERENCES readings(id) ON DELETE CASCADE,
    model VARCHAR(64) NOT NULL,
    tokens INTEGER NOT NULL DEFAULT 0,
    cost NUMERIC(8,5) NOT NULL DEFAULT 0,
    latency_ms INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_ai_logs_reading ON ai_logs(reading_id);
