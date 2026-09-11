/**
 * Celestial Oracle - AI-Powered Astrology, Tarot, Numerology & Spiritual Reflection Sanctuary
 * @license Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { UserProfile } from './types';
import { I18nProvider, useI18n, parsePathname, buildPath, getRouteMetadata } from './i18n';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PricingModal } from './components/PricingModal';
import { DailyCardModal } from './components/DailyCardModal';
import { ConsentBanner } from './components/ConsentBanner';

// Views
import { HomeExploreView } from './views/HomeExploreView';
import { DailyFortuneView } from './views/DailyFortuneView';
import { TarotSpreadStudio } from './views/TarotSpreadStudio';
import { LoveReadingView } from './views/LoveReadingView';
import { AstrologyNatalView } from './views/AstrologyNatalView';
import { CompatibilityView } from './views/CompatibilityView';
import { NumerologyView } from './views/NumerologyView';
import { DreamInterpretationView } from './views/DreamInterpretationView';
import { SpiritualSanctuaryView } from './views/SpiritualSanctuaryView';
import { MyJourneyView } from './views/MyJourneyView';
import { TarotEncyclopediaView } from './views/TarotEncyclopediaView';
import { ZodiacEncyclopediaView } from './views/ZodiacEncyclopediaView';
import { ArticleReaderView } from './views/ArticleReaderView';
import { AdminDashboardView } from './views/AdminDashboardView';
import { TrustLegalViews } from './views/TrustLegalViews';

function AppContent() {
  const { locale, isRtl, setLocale, t } = useI18n();
  const [user, setUser] = useState<UserProfile | null>(null);

  // Initialize view from current URL (persian root or /en/...)
  const [currentView, setCurrentView] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const parsed = parsePathname(window.location.pathname);
      return parsed.viewId;
    }
    return 'home';
  });

  const [articleSlug, setArticleSlug] = useState<string | undefined>(() => {
    if (typeof window !== 'undefined') {
      const parsed = parsePathname(window.location.pathname);
      return parsed.articleSlug;
    }
    return undefined;
  });

  // Modals
  const [pricingModalOpen, setPricingModalOpen] = useState(false);
  const [dailyCardModalOpen, setDailyCardModalOpen] = useState(false);

  // Synchronize document metadata on view or locale change
  useEffect(() => {
    const meta = getRouteMetadata(currentView, locale);
    document.title = meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', meta.description);
    }
  }, [currentView, locale]);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const parsed = parsePathname(window.location.pathname);
      setCurrentView(parsed.viewId);
      setArticleSlug(parsed.articleSlug);
      if (parsed.locale !== locale) {
        setLocale(parsed.locale);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [locale, setLocale]);

  // Initialize or fetch user
  useEffect(() => {
    let storedUserId = localStorage.getItem('celestial_user_id');
    if (!storedUserId) {
      storedUserId = 'usr_' + Math.random().toString(36).substring(2, 10);
      localStorage.setItem('celestial_user_id', storedUserId);
    }

    fetch(`/api/auth/me?userId=${storedUserId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
        }
      })
      .catch((err) => console.warn('Could not initialize user profile:', err));

    // Handle return from Stripe checkout
    const urlParams = new URLSearchParams(window.location.search);
    const stripeSessionId = urlParams.get('session_id');
    const productId = urlParams.get('product');
    if (stripeSessionId && productId && storedUserId) {
      fetch('/api/monetization/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId: stripeSessionId, productId, userId: storedUserId })
      })
        .then((res) => res.json())
        .then((resData) => {
          if (resData.user) setUser(resData.user);
          window.history.replaceState({}, document.title, window.location.pathname);
        })
        .catch((e) => console.warn('Payment return verification error:', e));
    }
  }, []);

  const handleNavigate = useCallback((view: string, param?: string) => {
    setCurrentView(view);
    if (view === 'article_detail' && param) {
      setArticleSlug(param);
    } else {
      setArticleSlug(undefined);
    }
    if (view === 'pricing') {
      setPricingModalOpen(true);
    }

    // Update browser URL seamlessly with correct locale prefix
    if (typeof window !== 'undefined') {
      const newPath = buildPath(view, locale, param);
      if (newPath !== window.location.pathname) {
        window.history.pushState({}, '', newPath);
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [locale]);

  const handleUserUpdated = (updatedUser: UserProfile) => {
    setUser(updatedUser);
  };

  return (
    <div
      className={`min-h-screen bg-[#070913] text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950 ${
        isRtl ? 'font-persian dir-rtl' : 'font-english'
      }`}
      dir={isRtl ? 'rtl' : 'ltr'}
      lang={locale}
    >
      {/* GLOBAL CELESTIAL NAVBAR */}
      <Navbar
        user={user}
        activeView={currentView}
        onNavigate={handleNavigate}
        onOpenPricing={() => setPricingModalOpen(true)}
        onOpenDailyCard={() => setDailyCardModalOpen(true)}
      />

      {/* MAIN VIEW CONTAINER */}
      <main className="flex-1 w-full">
        {currentView === 'home' && (
          <HomeExploreView
            user={user}
            onNavigate={handleNavigate}
            onOpenPricing={() => setPricingModalOpen(true)}
            onOpenDailyCard={() => setDailyCardModalOpen(true)}
            lang={locale}
          />
        )}

        {currentView === 'daily_fortune' && (
          <DailyFortuneView
            user={user}
            onUserUpdated={handleUserUpdated}
            onOpenPricing={() => setPricingModalOpen(true)}
          />
        )}

        {currentView === 'tarot_reading' && (
          <TarotSpreadStudio
            user={user}
            onUserUpdated={handleUserUpdated}
            onOpenPricing={() => setPricingModalOpen(true)}
          />
        )}

        {currentView === 'love_reading' && (
          <LoveReadingView
            user={user}
            onUserUpdated={handleUserUpdated}
            onOpenPricing={() => setPricingModalOpen(true)}
          />
        )}

        {currentView === 'astrology_natal' && (
          <AstrologyNatalView
            user={user}
            onUserUpdated={handleUserUpdated}
            onOpenPricing={() => setPricingModalOpen(true)}
          />
        )}

        {currentView === 'compatibility' && <CompatibilityView />}

        {currentView === 'numerology' && (
          <NumerologyView
            user={user}
            onUserUpdated={handleUserUpdated}
            onOpenPricing={() => setPricingModalOpen(true)}
          />
        )}

        {currentView === 'dream_interpretation' && (
          <DreamInterpretationView
            user={user}
            onUserUpdated={handleUserUpdated}
            onOpenPricing={() => setPricingModalOpen(true)}
          />
        )}

        {currentView === 'spiritual_reflection' && <SpiritualSanctuaryView />}

        {currentView === 'my_journey' && (
          <MyJourneyView
            user={user}
            onUserUpdated={handleUserUpdated}
            onOpenPricing={() => setPricingModalOpen(true)}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'tarot_encyclopedia' && <TarotEncyclopediaView />}

        {currentView === 'zodiac_encyclopedia' && <ZodiacEncyclopediaView />}

        {currentView === 'articles' && (
          <ArticleReaderView
            onNavigate={handleNavigate}
            hasAdFree={user?.hasAdFree}
            onOpenPricing={() => setPricingModalOpen(true)}
          />
        )}

        {currentView === 'article_detail' && (
          <ArticleReaderView
            slug={articleSlug}
            onNavigate={handleNavigate}
            hasAdFree={user?.hasAdFree}
            onOpenPricing={() => setPricingModalOpen(true)}
          />
        )}

        {currentView === 'admin' && <AdminDashboardView onUserUpdated={setUser} />}

        {(currentView === 'how_it_works' ||
          currentView === 'ai_ethics' ||
          currentView === 'privacy_policy' ||
          currentView === 'terms_of_service' ||
          currentView === 'ad_policy') && (
          <TrustLegalViews
            page={currentView as any}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* FOOTER */}
      <Footer onNavigate={handleNavigate} />

      {/* GLOBAL MODALS */}
      <PricingModal
        isOpen={pricingModalOpen}
        onClose={() => setPricingModalOpen(false)}
        user={user}
        onUserUpdated={handleUserUpdated}
      />

      <DailyCardModal
        isOpen={dailyCardModalOpen}
        onClose={() => setDailyCardModalOpen(false)}
      />

      {/* GDPR / CONSENT BANNER */}
      <ConsentBanner />
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  );
}
