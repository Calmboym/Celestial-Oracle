# CELESTIAL ORACLE — CRITICAL REMEDIATION PLAN (P0 / P1)
**Document ID:** `CRITICAL_REMEDIATION_PLAN.md`  
**Evaluation Date:** August 26, 2026  
**Auditor:** Systems Security & Reliability Engineering  

---

## 1. P0 Critical Issues Matrix (Launch Blocking)

### Issue P0-1: Client-Server Auth Endpoint Mismatch
* **Current State:** **RESOLVED ✅**
* **Severity:** **P0 (Critical UX & State Hydration)**
* **Technical Cause:** `src/App.tsx` called `/api/auth/me?userId=...` whereas `server.ts` originally only listened on `/api/auth/session`.
* **Affected Components:** `src/App.tsx`, `server.ts`.
* **Required Fix:** Route aliasing `app.get(['/api/auth/session', '/api/auth/me'], ...)` in `server.ts`.
* **Status:** **Fixed & Verified** in previous build turn.
* **Verification Method:** Successful HTTP GET to `/api/auth/me` returns `{ user: { id: ..., credits: 3 } }`.

---

### Issue P0-2: Unprotected Administrative & CMS Endpoints
* **Current State:** **OPEN ❌ (Requires Remediation)**
* **Severity:** **P0 (Critical Security & Privilege Escalation)**
* **Technical Cause:** Express routes `/api/admin/metrics`, `/api/admin/readings`, `/api/admin/users`, `/api/admin/cms/article`, and `/api/admin/ads/config` lacked authentication middleware checking the user's role claim or API key.
* **Affected Components:** `server.ts` lines 343–370.
* **Required Fix:** Introduce an `adminAuthMiddleware` verifying an `x-admin-token` or authenticated user session where `user.role === 'admin'`. Return HTTP 403 Forbidden for unauthorized requests.
* **Status:** **In Progress / Open**.
* **Verification Method:** Curl requests to `/api/admin/users` without admin credentials must receive HTTP 401/403.

---

### Issue P0-3: File-Based Single-Node JSON Persistence
* **Current State:** **OPEN ❌ (Requires Database Migration)**
* **Severity:** **P0 (Critical Data Loss & Horizontal Scaling Failure)**
* **Technical Cause:** All state is saved to `data_store.json` via synchronous `fs.writeFileSync`. In Cloud Run or multi-instance containers, file writes are isolated to ephemeral container instances. Restarting or scaling out causes split-brain data loss.
* **Affected Components:** `server/db.ts`, `data_store.json`.
* **Required Fix:** Complete migration to PostgreSQL as detailed in `DATABASE_MIGRATION_PLAN.md`.
* **Status:** **Architectural Block - Pre-Production Schema Defined**.
* **Verification Method:** Load testing with concurrent server restarts and multi-container cluster requests.

---

## 2. P1 High Priority Issues Matrix

### Issue P1-1: Payment Gateway Integration is Simulated
* **Current State:** **OPEN ❌ (Requires Stripe Webhook)**
* **Severity:** **P1 (Financial Integrity & Fraud Risk)**
* **Technical Cause:** `/api/monetization/create-checkout` returns a fake checkout URL, and `/api/monetization/verify-payment` credits users based on a client-submitted POST body without signature verification from Stripe.
* **Affected Components:** `server.ts`, `src/components/PricingModal.tsx`, `server/db.ts`.
* **Required Fix:** 
  1. Default `PAYMENT_PROVIDER=none` in development/demo mode to prevent fake purchase fulfillment.
  2. Implement Stripe Checkout Session creation (`stripe.checkout.sessions.create`).
  3. Implement webhook handler `/api/webhooks/stripe` using `express.raw({ type: 'application/json' })` and `stripe.webhooks.constructEvent(rawBody, sig, secret)`.
* **Status:** **Open / Documented for Production Gateway Integration**.
* **Verification Method:** Stripe CLI webhook test triggering `checkout.session.completed` with cryptographic signature verification.

---

### Issue P1-2: AdSense Configuration & Crawler Verification
* **Current State:** **PARTIALLY RESOLVED ⚠️**
* **Severity:** **P1 (Monetization & Ad Operations)**
* **Technical Cause:** Missing `/ads.txt` route for Google AdSense crawler verification and lack of `ADS_PROVIDER=none` fallback handling.
* **Affected Components:** `server.ts`, `src/components/AdSlot.tsx`.
* **Required Fix:** 
  1. Route `/ads.txt` serving valid text representation (**Fixed ✅**).
  2. Guard ad rendering when `ADS_PROVIDER=none` so the platform renders cleanly without broken placeholder artifacts (**Fixed ✅**).
* **Status:** **Scaffold Ready; Live Ads Gated by Verified Publisher ID**.
* **Verification Method:** HTTP GET `/ads.txt` returns `google.com, pub-XXXX, DIRECT, f08c47fec0942fa0` with `text/plain` header.

---

### Issue P1-3: Non-Cascading GDPR Right to Erasure
* **Current State:** **OPEN ❌ (Requires Remediation)**
* **Severity:** **P1 (Privacy & GDPR Compliance)**
* **Technical Cause:** `/api/auth/delete-data` clears profile fields but does not purge user readings and transaction records from the database store.
* **Affected Components:** `server.ts`, `server/db.ts`.
* **Required Fix:** Update `db.deleteUserData(userId)` to cascade delete all associated readings, feedback entries, and transaction history.
* **Status:** **Open**.
* **Verification Method:** Inspect database store after calling `/api/auth/delete-data` to confirm zero records remain for the given `userId`.

---

## 3. Summary of P0/P1 Status

| Issue ID | Severity | Description | Status |
| :--- | :--- | :--- | :--- |
| **P0-1** | P0 | Auth endpoint mismatch (`/api/auth/me`) | **FIXED ✅** |
| **P0-2** | P0 | Unprotected `/api/admin/*` endpoints | **REMEDIATION REQUIRED** |
| **P0-3** | P0 | JSON file persistence in serverless container | **DATABASE MIGRATION REQUIRED** |
| **P1-1** | P1 | Simulated payment verification | **STRIPE WEBHOOK REQUIRED** |
| **P1-2** | P1 | AdSense ads.txt & provider toggling | **FIXED & GATED ✅** |
| **P1-3** | P1 | GDPR cascading deletion | **REMEDIATION REQUIRED** |
