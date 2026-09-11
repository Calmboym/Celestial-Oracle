// Top Navigation Bar for Celestial Oracle
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { useI18n } from '../i18n';
import {
  Sparkles,
  Compass,
  BookOpen,
  User,
  Menu,
  X,
  CreditCard,
  Moon,
  Flame,
  Globe,
  Lock,
  ChevronDown
} from 'lucide-react';

interface NavbarProps {
  user: UserProfile | null;
  activeView: string;
  onNavigate: (view: string) => void;
  onOpenPricing: () => void;
  onOpenDailyCard: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  activeView,
  onNavigate,
  onOpenPricing,
  onOpenDailyCard
}) => {
  const { locale, isRtl, setLocale, toggleLocale, t, formatNumber } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [readingsDropdown, setReadingsDropdown] = useState(false);

  const readingLinks = [
    { id: 'daily_fortune', label: t('nav.dailyFortune'), icon: '☀️' },
    { id: 'tarot_reading', label: t('nav.tarotReading'), icon: '🃏' },
    { id: 'love_reading', label: t('nav.loveReading'), icon: '💖' },
    { id: 'astrology_natal', label: t('nav.astrologyNatal'), icon: '🌌' },
    { id: 'compatibility', label: t('nav.compatibility'), icon: '✨' },
    { id: 'numerology', label: t('nav.numerology'), icon: '🔢' },
    { id: 'dream_interpretation', label: t('nav.dreamInterpretation'), icon: '🌙' },
    { id: 'spiritual_reflection', label: t('nav.spiritualSanctuary'), icon: '🕊️' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-violet-900/30 bg-[#080914]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 cursor-pointer group"
          id="nav-logo"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-900 via-purple-800 to-amber-500/80 p-0.5 shadow-[0_0_15px_rgba(168,85,247,0.3)] group-hover:scale-105 transition-transform">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
              <Sparkles className="h-5 w-5 text-amber-300" />
            </div>
          </div>
          <div>
            <span className="text-lg font-semibold tracking-wide text-slate-100 gold-gradient-text">
              {t('common.appName')}
            </span>
            <span className="hidden sm:block text-[10px] tracking-widest text-violet-300/70">
              {t('common.tagline')}
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
          {/* Readings Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setReadingsDropdown(true)}
            onMouseLeave={() => setReadingsDropdown(false)}
          >
            <button
              id="nav-readings-dropdown-btn"
              className={`flex items-center gap-1.5 py-2 hover:text-amber-300 transition-colors ${
                readingLinks.some((r) => r.id === activeView) ? 'text-amber-300 font-semibold' : ''
              }`}
            >
              <Compass className="h-4 w-4 text-violet-400" />
              <span>{t('nav.readings')}</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </button>

            {readingsDropdown && (
              <div className={`absolute ${isRtl ? 'right-0' : 'left-0'} top-full w-64 rounded-xl border border-violet-800/30 bg-[#0e1122]/95 p-2 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-150`}>
                {readingLinks.map((link) => (
                  <button
                    key={link.id}
                    id={`nav-link-${link.id}`}
                    onClick={() => {
                      onNavigate(link.id);
                      setReadingsDropdown(false);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 ${isRtl ? 'text-right' : 'text-left'} text-xs transition-colors hover:bg-violet-900/40 hover:text-amber-300 ${
                      activeView === link.id ? 'bg-violet-900/60 text-amber-300' : 'text-slate-200'
                    }`}
                  >
                    <span>{link.icon}</span>
                    <span>{link.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            id="nav-link-tarot-cards"
            onClick={() => onNavigate('tarot_encyclopedia')}
            className={`hover:text-amber-300 transition-colors ${
              activeView === 'tarot_encyclopedia' ? 'text-amber-300 font-semibold' : ''
            }`}
          >
            {t('nav.tarotCards')}
          </button>

          <button
            id="nav-link-zodiac-guide"
            onClick={() => onNavigate('zodiac_encyclopedia')}
            className={`hover:text-amber-300 transition-colors ${
              activeView === 'zodiac_encyclopedia' ? 'text-amber-300 font-semibold' : ''
            }`}
          >
            {t('nav.zodiacGuide')}
          </button>

          <button
            id="nav-link-articles"
            onClick={() => onNavigate('articles')}
            className={`flex items-center gap-1 hover:text-amber-300 transition-colors ${
              activeView === 'articles' ? 'text-amber-300 font-semibold' : ''
            }`}
          >
            <BookOpen className="h-4 w-4 text-violet-400" />
            {t('nav.articles')}
          </button>

          <button
            id="nav-link-journey"
            onClick={() => onNavigate('my_journey')}
            className={`flex items-center gap-1 hover:text-amber-300 transition-colors ${
              activeView === 'my_journey' ? 'text-amber-300 font-semibold' : ''
            }`}
          >
            <User className="h-4 w-4 text-violet-400" />
            {t('nav.myJourney')}
          </button>
        </nav>

        {/* Right Actions & Badges */}
        <div className="flex items-center gap-3">
          {/* Daily Card Free Shortcut */}
          <button
            id="nav-daily-card-btn"
            onClick={onOpenDailyCard}
            className="hidden sm:flex items-center gap-1.5 rounded-full border border-violet-600/40 bg-violet-950/40 px-3 py-1.5 text-xs text-violet-200 hover:border-amber-400/50 hover:bg-violet-900/60 transition-all"
            title={t('home.quickDailyCard')}
          >
            <Moon className="h-3.5 w-3.5 text-amber-300" />
            <span>{t('home.quickDailyCard')}</span>
          </button>

          {/* Credit Wallet Badge */}
          <button
            id="nav-credits-badge-btn"
            onClick={onOpenPricing}
            className="flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 hover:border-amber-400 transition-all cursor-pointer shadow-[0_0_12px_rgba(245,158,11,0.15)]"
          >
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            <span>
              {user?.subscriptionTier === 'celestial_unlimited'
                ? t('pricing.unlimited')
                : `${formatNumber(user?.credits || 0)} ${t('pricing.creditsUnit')}`}
            </span>
          </button>

          {/* BILINGUAL LOCALE SWITCHER (Persian Primary / English Secondary) */}
          <button
            id="nav-lang-toggle-btn"
            onClick={toggleLocale}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-violet-800/40 bg-slate-900/80 text-xs font-medium text-slate-200 hover:text-amber-300 hover:border-amber-400/40 transition-colors"
            title={locale === 'fa' ? 'تغییر زبان به انگلیسی (Switch to English)' : 'تغییر زبان به فارسی (Switch to Persian)'}
          >
            <Globe className="h-3.5 w-3.5 text-amber-400" />
            <span className="font-semibold">{locale === 'fa' ? 'FA' : 'EN'}</span>
            <span className="text-[10px] text-slate-400">{locale === 'fa' ? 'فا' : 'En'}</span>
          </button>

          {/* Admin shortcut button */}
          <button
            id="nav-admin-btn"
            onClick={() => onNavigate('admin')}
            title={t('admin.title')}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition-colors cursor-pointer ${
              user?.role === 'admin'
                ? 'border-purple-500/50 bg-purple-950/60 text-purple-200 hover:bg-purple-900/80 font-semibold shadow-sm shadow-purple-950'
                : 'border-violet-800/40 bg-slate-900/60 text-slate-300 hover:text-amber-300 hover:border-amber-400/40'
            }`}
          >
            <Lock className="h-3 w-3 text-amber-400" />
            <span className="hidden sm:inline">{user?.role === 'admin' ? t('admin.title') : t('nav.admin')}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            id="nav-mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet-900/50 bg-slate-900 text-slate-300 lg:hidden hover:text-white"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-violet-900/40 bg-[#0a0c1a] px-4 py-4 space-y-2 animate-in fade-in duration-200">
          <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-violet-400">
            {t('nav.readings')}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {readingLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2 rounded-lg p-2 text-xs transition-colors ${
                  activeView === link.id ? 'bg-violet-900/70 text-amber-300' : 'bg-slate-900/60 text-slate-200'
                }`}
              >
                <span>{link.icon}</span>
                <span className="truncate">{link.label}</span>
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-violet-900/30 flex flex-col gap-1 text-sm text-slate-300">
            <button
              onClick={() => {
                onNavigate('tarot_encyclopedia');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-violet-950 text-left text-xs"
            >
              🃏 {t('nav.tarotCards')}
            </button>
            <button
              onClick={() => {
                onNavigate('zodiac_encyclopedia');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-violet-950 text-left text-xs"
            >
              ♈ {t('nav.zodiacGuide')}
            </button>
            <button
              onClick={() => {
                onNavigate('articles');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-violet-950 text-left text-xs"
            >
              📖 {t('nav.articles')}
            </button>
            <button
              onClick={() => {
                onNavigate('my_journey');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-violet-950 text-left text-xs text-amber-300"
            >
              👤 {t('nav.myJourney')}
            </button>
            <button
              id="nav-mobile-admin-btn"
              onClick={() => {
                onNavigate('admin');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-violet-950 text-left text-xs text-slate-400"
            >
              <Lock className="h-3.5 w-3.5 text-purple-400" /> {t('nav.admin')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
