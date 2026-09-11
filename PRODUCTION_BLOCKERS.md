# CELESTIAL ORACLE — PRODUCTION BLOCKERS & DEFECT CLASSIFICATION
**Document ID:** `PRODUCTION_BLOCKERS.md`  
**Audit Date:** August 26, 2026  
**Auditor:** Quality Assurance & Production Release Engineering  

---

## 1. Defect Classification Matrix

Issues are categorized by severity:
* **P0 (Critical / Blocker):** Issues that cause application crashes, data loss, security vulnerabilities, or complete functionality failure. Must be resolved before any public release.
* **P1 (High Priority):** Major features that are missing, partially implemented, or reliant on simulations that impact core user flows or monetization.
* **P2 (Medium Priority):** Non-blocking functional gaps, suboptimal UX/performance, or incomplete secondary modules.
* **P3 (Low Priority / Polish):** Visual refinements, minor localization improvements, or non-critical enhancements.

---

## 2. P0 Blockers (Critical — Launch Blocking)

### P0-1: Client-Server Auth Endpoint Mismatch
* **Location:** `src/App.tsx` (Line 49) vs. `server.ts` (Line 25)
* **Description:** The client attempts to fetch user session from `/api/auth/me?userId=...`, but `server.ts` defines the session route as `/api/auth/session`.
* **Impact:** On cold reload, the frontend fails to retrieve the user's credits, subscription tier, and streak count from the server, defaulting to uninitialized guest state.
* **Fix Required:** Add `/api/auth/me` alias to `server.ts` or update `App.tsx` to call `/api/auth/session`.

### P0-2: Unprotected Administrative & CMS Endpoints
* **Location:** `server.ts` (`/api/admin/*`, `/api/admin/cms/article`, `/api/admin/ads/config`)
* **Description:** Admin endpoints do not verify an authentication header or role claim. Any visitor can trigger administrative endpoints or modify CMS articles.
* **Impact:** High security vulnerability.
* **Fix Required:** Implement middleware checking `user.role === 'admin'` or API token header.

### P0-3: File-Based Single-Node JSON Persistence
* **Location:** `server/db.ts` (`data_store.json`)
* **Description:** All data (users, transactions, articles, reading records) is written synchronously to local disk via `fs.writeFileSync`.
* **Impact:** In multi-instance or serverless environments (e.g. Cloud Run scaling beyond 1 container), instances cannot share state, and container restarts will reset modifications made outside the persistent mount.
* **Fix Required:** Migrate data layer to Firestore / Cloud SQL for production clustering.

---

## 3. P1 Blockers (High Priority)

### P1-1: Payment Gateway Integration is Simulated
* **Location:** `server.ts` (`/api/monetization/create-checkout`, `/api/monetization/verify-payment`)
* **Description:** Checkout generates a local pseudo-session URL (`/checkout?session=...`) and allows client-driven verification without real Stripe / PayPal webhook validation.
* **Impact:** No actual revenue can be collected from credit packs or subscriptions; transactions are currently self-credited.
* **Fix Required:** Implement Stripe Checkout Sessions & Webhook signature verification (`stripe.webhooks.constructEvent`).

### P1-2: AdSense Script Integration is in Sandbox Placeholder Mode
* **Location:** `src/components/AdSlot.tsx`
* **Description:** While ad slot layout, sizing, tracking, consent rules, and admin toggles exist, the actual Google AdSense `<script>` and `(adsbygoogle = window.adsbygoogle || []).push({})` tags are mocked with custom visual banners.
* **Impact:** Real AdSense advertisements will not display until live publisher script injection is enabled with the user's real `data-ad-client`.
* **Fix Required:** Add conditional loading of the official AdSense script when `publisherId` is configured with a valid `ca-pub-*` ID.

### P1-3: User Reading History Deletion Mechanics
* **Location:** `server.ts` (`/api/auth/delete-data`)
* **Description:** GDPR data deletion currently clears the user profile fields (name, birth date, mother's name) but leaves orphaned readings in `db.data.readings`.
* **Impact:** Compliance gap with full GDPR "Right to Erasure" requirements.
* **Fix Required:** Cascade deletion to remove all readings and feedback records associated with the user ID.

---

## 4. P2 Medium Priority Issues

### P2-1: Ephemeris Approximation for Lunar & Ascendant Calculations
* **Location:** `server/astrologyData.ts`
* **Description:** Moon sign and Ascendant use mean orbital and 2-hour solar approximations rather than rigorous geographic latitude trigonometry.
* **Fix Required:** Integrate astronomical library (`astronomy-engine`) for exact planetary degrees.

### P2-2: Missing Real-Time Reading Streaming
* **Location:** `server/aiReadingPipeline.ts`
* **Description:** The AI reading request waits for full generation before returning the complete JSON payload (latency ~1.5s - 3.5s).
* **Fix Required:** Implement streaming response with progressive text reveal on the frontend.

### P2-3: Limited Dream Keyword Dictionary
* **Location:** `server/dreamData.ts`
* **Description:** Dream dictionary currently contains 6 major archetypes (water, flying, falling, door, snake, house), falling back to a general "journey" archetype for unlisted words.
* **Fix Required:** Expand dictionary to 50+ classical archetypes (teeth, animals, mirrors, clocks, fire, storm, etc.).

---

## 5. P3 Polish & Minor Items

* **P3-1:** Persian (FA) localization covers core navigation, daily fortune, and headings, but reading generation output is primarily English. Add bilingual model prompt options.
* **P3-2:** Add PDF export button in Reading Reveal to generate a formatted printable report.
* **P3-3:** Add dark/light contrast adjustment controls in accessibility settings.

---

## 6. Summary of Action Items

| Priority | Issue ID | Summary | Effort Estimate |
| :--- | :--- | :--- | :--- |
| **P0** | P0-1 | Fix `/api/auth/me` vs `/api/auth/session` endpoint mismatch | 10 mins |
| **P0** | P0-2 | Secure `/api/admin/*` routes with admin verification | 30 mins |
| **P0** | P0-3 | Document Cloud DB migration strategy (Firestore/Postgres) | 1 hour |
| **P1** | P1-1 | Wire live Stripe Checkout / Webhook handlers | 2 hours |
| **P1** | P1-2 | Add real AdSense tag injection logic in `AdSlot.tsx` | 30 mins |
| **P1** | P1-3 | Add cascading deletion for GDPR in `delete-data` | 20 mins |
