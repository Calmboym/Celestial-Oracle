# 🌐 Celestial Oracle — Localization Release Checklist & Verification

**Release Verification Date**: 2026-08-27  
**Default Language**: Persian (فارسی - `fa`)  
**Secondary Language**: English (`en`)  

---

## 1. 🛡️ Verification Checklist

### Key Resolution & i18n Dictionary
- [x] `t('reading.*')` resolves accurately in both `fa` and `en` without fallback keys showing.
- [x] `t('common.appName')` resolves to «سلستیک اوراکل» in Persian and "Celestial Oracle" in English.
- [x] `t('pricing.*')` resolves cleanly across all tiers, packages, modals, and coupon states.
- [x] `t('legal.*')` resolves to trust, methodology, and anti-determinism charter texts.
- [x] `TranslationDictionary` interface strictly matches all nested properties.
- [x] Key alias fallback in `src/i18n/index.tsx` ensures compatibility for all path forms.

### Subcomponent Localization
- [x] `TarotCardView.tsx` fully localized:
  - Card back: «دسته کارت‌های آسمانی» / «لمس برای رویاسازی و چرخش»
  - Orientation badge: «مستقیم (آشکار)» / «معکوس (سایه / درون‌گرا)»
  - Details Modal: «آرکانای اعظم»، «شرح نمادین و کهن‌الگویی»، «حکمت و پیام در حالت مستقیم»
- [x] `ShareCardModal.tsx` fully localized:
  - Modal title: «اشتراک‌گذاری کارت و پیام هشیاری»
  - Labels: «نماد راهنما»، «هم‌نوایی ارتعاشی»
  - Watermark: «سلستیک اوراکل ✨» / «سامانه هوشمند حکمت و آسترولوژی»
  - Action button: «کپی پیوند خوانش» / «پیوند با موفقیت کپی شد!»

### Bidirectional Input & RTL Layout
- [x] Coupon input in `PricingModal.tsx` configured with `dir="ltr"`, `font-mono`, and uppercase tracking.
- [x] Dynamic font switching assigns `font-persian` (Vazirmatn) for Persian and `font-english` for English.
- [x] RTL directional flip icons configured (`ArrowRight` for back in RTL, `ArrowLeft` in LTR).

---

## 2. 🧪 Test Suite & Build Verification

- **Lint (`npm run lint`)**: PASS (0 errors)
- **Compile (`npm run build`)**: PASS (0 errors)
- **Database Integration Tests (`npm run test:db`)**: 12/12 PASS
- **Stripe Integration Tests (`npm run test:stripe`)**: 31/31 PASS
- **End-to-End Test Suite (`npm run test:e2e`)**: 34/34 PASS
