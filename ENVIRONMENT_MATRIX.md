# CELESTIAL ORACLE — PRODUCTION ENVIRONMENT MATRIX & CONFIGURATION
**Document ID:** `ENVIRONMENT_MATRIX.md`  
**Date:** August 26, 2026  
**Auditor:** DevSecOps & Release Engineering  

---

## 1. Environment Topology Matrix

| Capability | Local / Development | Staging / Pre-Production | Production Launch |
| :--- | :--- | :--- | :--- |
| **AI Provider** | Google (`gemini-3.7-flash` via `@google/genai`) + Local Fallback | Google (`gemini-3.7-flash`) | Google (`gemini-3.7-flash`) with Strict Quotas & Rate Limits |
| **Database** | In-Memory + `data_store.json` | Cloud SQL / Managed PostgreSQL | Multi-AZ High-Availability PostgreSQL |
| **Payment Provider** | `PAYMENT_PROVIDER=none` (Simulated / Disabled) | `PAYMENT_PROVIDER=stripe` (Stripe Sandbox CLI) | `PAYMENT_PROVIDER=stripe` (Live Verified Webhook) |
| **Advertising** | `ADS_PROVIDER=none` (Disabled / Clean UI) | `ADS_PROVIDER=adsense` (Test Publisher Tag) | `ADS_PROVIDER=adsense` (Live Verified `ca-pub-*`) |
| **Telemetry & Logs** | Console / Local Array | Aggregated Cloud Logging | Datadog / Google Cloud Trace & Structured JSON Logs |
| **Storage / Assets** | Local Assets & Curated CDN | Google Cloud Storage / S3 | Global CDN (Cloudflare / Cloud Storage) with Immutable Caching |
| **Auth & Sessions** | Guest UUID + Local Storage | Managed Auth / JWT Bearer Tokens | OAuth2 / Managed Auth + Cryptographic JWT Signatures |

---

## 2. Failure Condition & Resilience Analysis

| Failure Condition | Expected Behavior | Actual System Response | Mitigation / Remediation |
| :--- | :--- | :--- | :--- |
| **Server Restart** | Zero data loss, fast recovery | In-memory cache rehydrates from `data_store.json`. Hot state preserved on single-node; lost across multi-node. | Migrate to PostgreSQL (`DATABASE_MIGRATION_PLAN.md`). |
| **AI Provider Outage / Timeout** | Graceful fallback to symbolic synthesis | Seamless fallback via `generateOfflineSynthesis()`. Returns structured reading without 500 error. | System working as intended. Fallback contains zero medical/fatalistic claims. |
| **Payment Webhook Failure** | Retry with exponential backoff & idempotency | Currently simulated in client. | Implement Stripe idempotent event consumer with `idempotency_key`. |
| **Concurrent Credit Spend** | First request succeeds; second rejected with HTTP 402 | In-memory balance check is vulnerable to race conditions without locks. | Enforce PostgreSQL `FOR UPDATE` row-level locks. |
| **Expired Session** | Prompts re-authentication, keeps public tools open | Automatically creates fresh guest session with 3 initial credits. | Working as intended for guest-first exploration. |
| **AdSense Provider Disabled** | Application renders cleanly without empty boxes | Verified: `AdSlot` collapses cleanly when `ADS_PROVIDER=none`. | Working as intended. |
