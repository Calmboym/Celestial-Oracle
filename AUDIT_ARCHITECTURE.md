# CELESTIAL ORACLE — REAL ARCHITECTURE AUDIT REPORT
**Document ID:** `AUDIT_ARCHITECTURE.md`  
**Audit Date:** August 26, 2026  
**Auditor:** Celestial Oracle Senior Platform Auditor & Systems Architect  
**Audit Target:** Full Codebase & Execution Topology  

---

## 1. Executive Summary of Real Architecture

The current implementation of **Celestial Oracle** is a unified TypeScript full-stack web application hosted on an Express server (`server.ts`) in conjunction with Vite serving a single-page React 19 client. 

### Actual State vs. Ideal State
* **What Actually Exists:** A functional monolithic Node.js/Express service orchestrating in-memory + JSON-persisted state (`server/db.ts`), deterministic esoteric calculation engines (Tarot, Astrology, Pythagorean Numerology, Dream Keyword Matching, Quranic spiritual verses), and a multi-stage server-side AI pipeline interfacing with Google Gemini 3.7 Flash via `@google/genai` (with a rule-based fallback generator).
* **Persistence Layer:** A local JSON file store (`data_store.json`) with an in-memory caching layer inside `server/db.ts`. There is **no external PostgreSQL/Firestore database** currently connected; state is local to the container instance.
* **Authentication Layer:** Guest-first UUID session tokens generated client-side and synchronized to `server/db.ts`. There is no OAuth2 / JWT signature verification or password hashing system in place; accounts are managed via guest IDs and email profile tags.
* **Payment Layer:** Simulated checkout token generator and local credit ledger with optimistic balance updates. No external Stripe webhook processor is live.
* **AdSense & Monetization:** Programmatic placeholder slots with dynamic sizing, ad density rules, user consent detection (`localStorage`), and GDPR opt-out controls, but utilizing mock sponsor rendering prior to real publisher script injection.

---

## 2. Server Architecture & API Topology (`server.ts`)

The Express server acts as the central API gateway and static asset server. Below is the audited topology of active endpoints:

```
[Client (React 19 SPA)] 
       │
       ▼ (Port 3000 / HTTP REST)
┌────────────────────────────────────────────────────────────────────────┐
│ Express Server (server.ts)                                            │
├────────────────────────────────────────────────────────────────────────┤
│ ├── Middleware: express.json(), Vite Dev Middleware / Static Handler   │
│ ├── /api/health                   -> Health check & platform status    │
│ ├── /api/auth/session             -> Session retrieval (GET)           │
│ ├── /api/auth/login               -> User profile sync (POST)          │
│ ├── /api/auth/profile             -> Profile updates (POST)            │
│ ├── /api/auth/delete-data         -> GDPR right-to-be-forgotten (POST) │
│ ├── /api/readings/generate        -> 13-stage AI Pipeline (POST)       │
│ ├── /api/readings/history         -> User reading history (GET)        │
│ ├── /api/readings/:id             -> Single reading retrieval (GET)    │
│ ├── /api/readings/unlock          -> Credit deduction & unlock (POST)  │
│ ├── /api/readings/feedback        -> Resonance recording (POST)        │
│ ├── /api/daily/card               -> Date-hashed daily Tarot draw (GET)│
│ ├── /api/tarot/cards              -> Tarot encyclopedia search (GET)   │
│ ├── /api/tarot/spreads            -> Spread configuration data (GET)   │
│ ├── /api/astrology/zodiac         -> Zodiac dictionary (GET)           │
│ ├── /api/astrology/natal          -> Natal calculation engine (POST)   │
│ ├── /api/astrology/compatibility  -> Synastry elemental scoring (POST) │
│ ├── /api/numerology/calculate     -> Pythagorean calculations (POST)   │
│ ├── /api/spiritual/verses         -> Verified Quranic verses (GET)     │
│ ├── /api/dream/analyze            -> Dream keyword matching (POST)     │
│ ├── /api/wallet                   -> Balance & transaction ledger (GET)│
│ ├── /api/wallet/redeem-coupon     -> Coupon code processor (POST)      │
│ ├── /api/monetization/products    -> Active pricing tiers (GET)        │
│ ├── /api/monetization/create-checkout -> Simulated checkout session   │
│ ├── /api/monetization/verify-payment  -> Balance credit handler        │
│ ├── /api/cms/articles             -> Published editorial articles (GET)│
│ ├── /api/cms/articles/:slug       -> Single article + related (GET)    │
│ ├── /api/ads/config               -> Ad server configuration (GET)     │
│ ├── /api/ads/track                -> Impression / Click analytics (POST│
│ ├── /api/analytics/track          -> User behavior telemetry (POST)    │
│ ├── /api/admin/metrics            -> System KPI calculations (GET)     │
│ ├── /api/admin/readings           -> Reading log audit (GET)           │
│ ├── /api/admin/users              -> User table dump (GET)             │
│ ├── /api/admin/cms/article        -> Article publishing CMS (POST)     │
│ ├── /api/admin/ads/config         -> Admin ad controls (POST)          │
│ ├── /sitemap.xml                  -> Dynamic XML sitemap generator     │
│ └── /robots.txt                   -> Web crawler directives            │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Data Flow & Subsystem Architecture

### 3.1 AI Reading Pipeline (`server/aiReadingPipeline.ts`)
The reading pipeline implements a sequential multi-stage synthesis flow:
1. **Input Normalization:** Sanitizes seeker inputs, applies fallback values (e.g. default date `1995-06-21`, question fallback).
2. **Deterministic Pre-Calculations:** Runs local astrology calculations, numerology reductions, tarot deck shuffling, and dream symbol lookup.
3. **Prompt Compilation:** Assembles system instructions enforcing strict anti-determinism guidelines (e.g., bans "100% guarantee", requires probabilistic language) and injects the mathematical calculations as grounding context.
4. **Model Execution:** Calls Gemini 3.7 Flash via `@google/genai` with `responseMimeType: 'application/json'`.
5. **Fallback Safety Engine:** If `GEMINI_API_KEY` is missing or API errors occur, seamlessly executes `generateOfflineSynthesis()` to deliver high-quality, fully populated structural readings without crashing.
6. **Scoring & Logging:** Computes deterministic quality scores, logs token/latency estimates into `server/db.ts`, and stores the reading record.

### 3.2 Esoteric Data Engines
* **Tarot Engine (`server/tarotData.ts`):** Complete 78-card Rider-Waite-Smith dataset with Upright & Reversed meanings, element, astrological correspondences, keywords, and 5 structured spreads (Single, 3-Card, Love Mirror, Career Path, Celtic Cross).
* **Astrology Engine (`server/astrologyData.ts`):** 12 Zodiac signs with traits, date boundaries, and modular calculation functions for Sun, Moon (approximate ephemeris), Ascendant (hour-offset algorithm), and planetary placements.
* **Numerology Engine (`server/numerologyEngine.ts`):** Pythagorean letter-to-number mapping (1-9), vowel separation for Soul Urge, consonant separation for Personality, and reduction preserving Master Numbers 11, 22, and 33.
* **Spiritual Sanctuary (`server/spiritualData.ts`):** 7 verified Quranic verses with authentic Arabic text, English translations, transliterations, and contemplative themes.
* **Dream Decoder (`server/dreamData.ts`):** Keyword-matching parser mapping subconscious imagery (water, flying, falling, doors, snakes, houses) to archetypes.

### 3.3 Database & State Architecture (`server/db.ts`)
* **Persistence Strategy:** File-backed JSON (`data_store.json`) with auto-rehydration on server restart.
* **Ledger Mechanics:** Double-entry credit ledger with transactions timestamped, tracking balance before and after each deduction/addition.
* **Concurrency Limitations:** File writes are synchronous (`fs.writeFileSync`). High concurrency will cause race conditions if scaled horizontally.

---

## 4. Frontend Architecture (`src/`)

* **Framework:** React 19 with Vite, Tailwind CSS v4, and `motion/react` for transitions.
* **State Management:** React hooks (`useState`, `useEffect`) lifted to `App.tsx` and container views. Local storage is used for guest user IDs (`celestial_user_id`) and GDPR consent preferences (`celestial_consent`).
* **Component Breakdown:**
  * `Navbar.tsx` & `Footer.tsx`: Global navigation, bilingual (EN/FA) toggling, wallet balance display, quick links.
  * `AdSlot.tsx`: AdSense-compliant responsive banners with impression tracking and user consent gating.
  * `ConsentBanner.tsx`: GDPR/CCPA cookie banner with granular consent management.
  * `MysticalLoader.tsx`, `ReadingReveal.tsx`, `TarotCardView.tsx`: Interactive esoteric visualization components.
  * 15 Dedicated Views: Covering readings, encyclopedias, CMS articles, user journey, admin metrics, and trust/legal pages.

---

## 5. Security, Secrets & Environment Evaluation

* **API Key Isolation:** `GEMINI_API_KEY` is strictly accessed in backend code (`server/aiReadingPipeline.ts`) and never leaked to client bundles.
* **Client-Server Contract Bug:** In `src/App.tsx`, the client attempts to fetch `/api/auth/me?userId=...`, whereas the backend provides `/api/auth/session`. This causes initial session hydration to fail silently on first load unless fixed.
* **Admin Route Protection:** `/api/admin/*` endpoints currently lack JWT/Session bearer token validation middleware; anyone with endpoint knowledge can query administrative endpoints.

---

## 6. Architecture Verdict

**Architecture Maturity Grade:** **B+ (Functional Full-Stack Prototype / Monolith)**  
The application demonstrates sophisticated domain logic, resilient fallback pipelines, comprehensive UI coverage, and clean modular code. However, before enterprise production scale, it requires a unified database (e.g., Firestore/Cloud SQL), authenticated session tokens, and webhook-driven payment validation.
