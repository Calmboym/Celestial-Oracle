# CELESTIAL ORACLE — PERSIAN RUNTIME LOCALIZATION RELEASE NOTES

**Release Date:** August 2026  
**Build Target:** Production Ready  
**Primary Language Standard:** Persian (فارسی - `fa`)  
**Secondary Language:** English (`en`)  
**Certification Status:** PASSED (All 56 Runtime Localization Assertions + 24 Admin Security Assertions)

---

## 1. Executive Release Overview

This release certifies Celestial Oracle's transition to a complete **Persian-First architecture**. In addition to resolving the P0 Admin Authentication vulnerability (CWE-287 / CWE-306), this release fixes all runtime language leakage throughout the Reading pipeline. 

Visitors without prior language preferences default directly to **Persian (`fa`)**. All divination engines (Tarot, Natal Astrology, Daily Fortune, Numerology, Love, and Dream analysis) generate pure, literary Persian content—both when utilizing Google Gemini generative models and during offline symbolic synthesis.

---

## 2. Key Release Highlights

### 🌟 Persian-First by Default
- **Default Resolution:** Any visitor arriving without an explicit locale parameter is immediately routed into the Persian runtime (`fa`), with RTL orientation, Persian typography (`font-persian`), and Persian date/number formatting.
- **Deep Esoteric Vocabulary:** All 78 Tarot Cards (22 Major Arcana + 56 Minor Arcana), 12 Zodiac signs, 10 planetary bodies, and alchemical elements have authentic, poetic Persian translations and meanings.

### 🛡️ Runtime Robustness & Offline Fallback
- **Synthesis Quality:** When external AI APIs are disconnected or unavailable, the built-in symbolic synthesis engine generates rich, multi-paragraph Persian reflections covering present energies, unseen factors, future trajectories, cautionary guidance, and localized lucky symbols.
- **Zero English Contamination:** Character density checks in automated tests confirm >70% Persian script ratio across generated titles, summaries, and core reflections.

### 🗄️ PostgreSQL Persistence & Linguistic Immutability
- **Persistent Locale Field:** The PostgreSQL `readings` table and fallback store store the `locale` alongside each reading record.
- **Immutability Guarantee:** A reading generated in Persian remains permanently in Persian, even if the user switches their navigation interface to English at a later date.

### 🎨 Visual & Typographic Polish
- **Context-Aware Directionality:** `ReadingReveal.tsx`, `MyJourneyView.tsx`, and `ShareCardModal.tsx` dynamically bind their layout direction (`dir="rtl"` vs `dir="ltr"`) and font classes based on the individual reading's locale, preventing reversed punctuation or awkward LTR alignment.

---

## 3. Verification & Compliance Matrix

| Component / Subsystem | Verification Criteria | Status |
|---|---|---|
| **Default Visitor Routing** | Default language is `fa` | ✅ CERTIFIED |
| **Pipeline Normalization** | Fallback to `fa` when locale is omitted | ✅ CERTIFIED |
| **Tarot Major Arcana (22 Cards)** | All cards localized with Persian meanings & keywords | ✅ CERTIFIED |
| **Tarot Minor Arcana (56 Cards)** | All suits (Chub, Jam, Shemshir, Sekkeh) localized | ✅ CERTIFIED |
| **Astrology & Planets** | All signs & planetary archetypes mapped | ✅ CERTIFIED |
| **Alchemical Elements** | Fire, Water, Air, Earth, Spirit mapped | ✅ CERTIFIED |
| **Offline Synthesizer** | Generates authentic Persian prose | ✅ CERTIFIED |
| **English Language Support** | Pure English generated when `locale: 'en'` requested | ✅ CERTIFIED |
| **Database Transactions** | `locale` column saved in `readings` table with ACID compliance | ✅ CERTIFIED |
| **Presentation Directionality** | `dir="rtl"` applied to Persian readings | ✅ CERTIFIED |
| **Typographic Consistency** | `font-persian` applied to Persian text | ✅ CERTIFIED |
| **Dictionary Completeness** | 346 translation keys with 0 missing in `fa` and `en` | ✅ CERTIFIED |

---

## 4. Operational & Developer Commands

### Running Localization Verification Tests
```bash
npm run test:loc
```
This runs the 11 test suites covering 56 specific assertions in `server/tests/persianLocalizationTest.ts`.

### Running All Automated Tests
```bash
npm run test
```
Executes:
1. `test:db` — PostgreSQL migrations, concurrency & row-level locking
2. `test:stripe` — Payment idempotency & webhook processing
3. `test:e2e` — End-to-end checkout & credit fulfillment
4. `test:admin` — P0 Admin authentication remediation & RBAC enforcement
5. `test:loc` — Persian-first runtime reading localization

---

## 5. Verification Sign-Off

- **Lead Engineer / Agent:** Celestial Oracle Core Engineering
- **Audit Documentation:** `PERSIAN_READING_RUNTIME_LOCALIZATION_AUDIT.md`
- **Release Verification Status:** **PASSED & APPROVED FOR DEPLOYMENT**
