// Main Celestial Oracle Sanctuary Hub & Explore Dashboard
import React from 'react';
import { UserProfile } from '../types';
import { AdSlot } from '../components/AdSlot';
import { useI18n } from '../i18n';
import {
  Sun,
  Moon,
  Layers,
  Heart,
  Compass,
  Hash,
  BookOpen,
  Sparkles,
  Flame,
  ArrowRight,
  ArrowLeft,
  Shield,
  Eye,
  Star,
  CheckCircle2
} from 'lucide-react';

interface HomeExploreViewProps {
  user: UserProfile | null;
  onNavigate: (view: string, param?: string) => void;
  onOpenPricing: () => void;
  onOpenDailyCard: () => void;
  lang?: string;
}

export const HomeExploreView: React.FC<HomeExploreViewProps> = ({
  user,
  onNavigate,
  onOpenPricing,
  onOpenDailyCard
}) => {
  const { t, isRtl, locale } = useI18n();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-12 animate-in fade-in">
      {/* CELESTIAL HERO INTENT SECTION */}
      <section aria-labelledby="oracle-sanctuary-title" className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-b from-[#18133b] via-[#100d2b] to-[#0a081c] p-6 sm:p-12 shadow-2xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className={`space-y-4 max-w-2xl text-center ${isRtl ? 'lg:text-right' : 'lg:text-left'}`}>
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300 border border-amber-400/30">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t('home.heroBadge')}</span>
            </div>

            <h1 id="oracle-sanctuary-title" className="text-3xl sm:text-5xl font-black text-slate-100 gold-gradient-text tracking-tight leading-tight">
              {t('home.heroTitle')}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              {t('home.heroSubtitle')}
            </p>

            <div className={`flex flex-wrap items-center justify-center ${isRtl ? 'lg:justify-start' : 'lg:justify-start'} gap-3 pt-2`}>
              <button
                id="hero-start-reading-btn"
                onClick={() => onNavigate('daily_fortune')}
                className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 px-6 py-3.5 text-xs font-extrabold text-slate-950 shadow-[0_0_25px_rgba(245,158,11,0.3)] hover:from-amber-400 hover:to-amber-500 transition-all cursor-pointer"
              >
                <Sun className="h-4 w-4" />
                <span>{t('home.heroDailyCta')}</span>
              </button>

              <button
                id="hero-draw-daily-card-btn"
                onClick={onOpenDailyCard}
                className="flex items-center gap-2 rounded-2xl border border-violet-600/50 bg-violet-950/50 px-5 py-3.5 text-xs font-semibold text-violet-200 hover:bg-violet-900/60 hover:text-white transition-colors"
              >
                <Layers className="h-4 w-4 text-purple-300" />
                <span>{t('home.heroCardCta')}</span>
              </button>
            </div>
          </div>

          {/* RIGHT SIDE LIVE ENERGY DIAL */}
          <div className="w-full sm:w-80 rounded-3xl border border-violet-800/40 bg-slate-950/70 p-5 text-center space-y-4 shadow-xl backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-violet-900/40 pb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                {isRtl ? 'وضعیت کیهانی امروز' : "Today's Celestial Gauge"}
              </span>
              <span className="text-[10px] text-emerald-400 font-semibold">
                ● {isRtl ? 'زیج فلکی فعال' : 'Ephemeris Active'}
              </span>
            </div>

            <div className={`grid grid-cols-2 gap-3 ${isRtl ? 'text-right' : 'text-left'}`}>
              <div className="rounded-xl bg-[#0e1124] p-3 border border-violet-900/30">
                <span className="text-[9px] uppercase text-slate-400 block">
                  {isRtl ? 'نشان خورشید جاری' : 'Current Sun Sign'}
                </span>
                <span className="text-xs font-bold text-amber-300">
                  {isRtl ? 'حوت (ماهی) ♓' : 'Pisces ♓ (Transiting)'}
                </span>
              </div>
              <div className="rounded-xl bg-[#0e1124] p-3 border border-violet-900/30">
                <span className="text-[9px] uppercase text-slate-400 block">
                  {isRtl ? 'فاز ماه' : 'Lunar Phase'}
                </span>
                <span className="text-xs font-bold text-violet-300">
                  {isRtl ? 'تحدب فزاینده 🌔' : 'Waxing Gibbous 🌔'}
                </span>
              </div>
              <div className="rounded-xl bg-[#0e1124] p-3 border border-violet-900/30">
                <span className="text-[9px] uppercase text-slate-400 block">
                  {isRtl ? 'ارتعاش روز کیهانی' : 'Universal Vibration'}
                </span>
                <span className="text-xs font-bold text-emerald-300">
                  {isRtl ? 'عدد ۹ (عشق جهانی)' : '#9 (Universal Love)'}
                </span>
              </div>
              <div className="rounded-xl bg-[#0e1124] p-3 border border-violet-900/30">
                <span className="text-[9px] uppercase text-slate-400 block">
                  {isRtl ? 'طنین عنصر حاکم' : 'Elemental Tone'}
                </span>
                <span className="text-xs font-bold text-blue-300">
                  {isRtl ? 'آب / شهود درونی' : 'Water / Intuitive'}
                </span>
              </div>
            </div>

            <div className="text-[11px] text-slate-400 italic">
              {isRtl
                ? '«امروز بر صبر، تعمق در احساسات و ارتباط صمیمانه تمرکز کنید.»'
                : '"Focus on patience and compassionate communication today."'}
            </div>
          </div>
        </div>
      </section>

      {/* TOP AD SLOT */}
      <AdSlot
        placement="home_top_banner"
        hasAdFree={user?.hasAdFree}
        onExplorePremium={onOpenPricing}
      />

      {/* 8 CORE ESOTERIC READING ENGINES GRID */}
      <section aria-labelledby="reading-portals-title" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-violet-900/30 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              {t('home.readingEnginesTitle')}
            </span>
            <h2 id="reading-portals-title" className="text-2xl font-extrabold text-slate-100">
              {t('nav.readings')}
            </h2>
          </div>
          <p className="text-xs text-slate-400 max-w-sm">
            {t('home.readingEnginesSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 1. Daily Fortune */}
          <div
            onClick={() => onNavigate('daily_fortune')}
            className="group relative overflow-hidden rounded-3xl border border-violet-900/40 bg-[#0e1124]/90 p-5 cursor-pointer hover:border-amber-400/60 hover:bg-[#131733] transition-all duration-300 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-4 group-hover:scale-110 transition-transform">
                <Sun className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-100 group-hover:text-amber-200">
                {t('nav.dailyFortune')}
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                {isRtl
                  ? 'طالع روزانه بر پایه نشان خورشید، کارت روز، رنگ هماهنگ و تحلیل جریان انرژی.'
                  : 'Daily Sun sign transits, daily card drawing & harmonic colors for conscious presence.'}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-amber-300">
              <span>{isRtl ? 'دریافت فال روزانه' : "Consult Today's Sun"}</span>
              <ArrowIcon className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* 2. Tarot Studio */}
          <div
            onClick={() => onNavigate('tarot_reading')}
            className="group relative overflow-hidden rounded-3xl border border-violet-900/40 bg-[#0e1124]/90 p-5 cursor-pointer hover:border-purple-400/60 hover:bg-[#131733] transition-all duration-300 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/30 mb-4 group-hover:scale-110 transition-transform">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-100 group-hover:text-purple-200">
                {t('nav.tarotReading')}
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                {isRtl
                  ? 'چیدمان تک‌کارتی، ۳ کارتی زمان و صلیب سلتی ۱۰ کارتی با شبیه‌ساز واقعی بر زدن.'
                  : 'Interactive deck shuffle, 1, 3, 5-card & 10-card Celtic Cross sacred spreads.'}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-purple-300">
              <span>{isRtl ? 'ورود به استودیو تاروت' : 'Enter Tarot Studio'}</span>
              <ArrowIcon className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* 3. Love Reading */}
          <div
            onClick={() => onNavigate('love_reading')}
            className="group relative overflow-hidden rounded-3xl border border-violet-900/40 bg-[#0e1124]/90 p-5 cursor-pointer hover:border-rose-400/60 hover:bg-[#131733] transition-all duration-300 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-300 border border-rose-500/30 mb-4 group-hover:scale-110 transition-transform">
                <Heart className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-100 group-hover:text-rose-200">
                {t('nav.loveReading')}
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                {isRtl
                  ? 'بررسی رزونانس قلبی، موانع پنهان و بستر رشد عاطفی در روابط دونفره.'
                  : 'Relational dynamics, emotional balance, and hidden bridges between two souls.'}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-rose-300">
              <span>{isRtl ? 'بررسی پیوند قلبی' : 'Examine Heart Bond'}</span>
              <ArrowIcon className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* 4. Natal Birth Chart */}
          <div
            onClick={() => onNavigate('astrology_natal')}
            className="group relative overflow-hidden rounded-3xl border border-violet-900/40 bg-[#0e1124]/90 p-5 cursor-pointer hover:border-indigo-400/60 hover:bg-[#131733] transition-all duration-300 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-4 group-hover:scale-110 transition-transform">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-100 group-hover:text-indigo-200">
                {t('nav.astrologyNatal')}
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                {isRtl
                  ? 'محاسبه دقیق طالع صعودی، ۱۰ سیاره در ۱۲ خانه و تعادل عناصر چهارگانه.'
                  : 'Sun, Moon, Rising trinity, 10 planetary houses & elemental balance breakdown.'}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-indigo-300">
              <span>{isRtl ? 'محاسبه چارت تولد' : 'Compute Ephemeris'}</span>
              <ArrowIcon className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* 5. Compatibility */}
          <div
            onClick={() => onNavigate('compatibility')}
            className="group relative overflow-hidden rounded-3xl border border-violet-900/40 bg-[#0e1124]/90 p-5 cursor-pointer hover:border-pink-400/60 hover:bg-[#131733] transition-all duration-300 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pink-500/20 text-pink-300 border border-pink-500/30 mb-4 group-hover:scale-110 transition-transform">
                <Flame className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-100 group-hover:text-pink-200">
                {t('nav.compatibility')}
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                {isRtl
                  ? 'سنجش تفاهم، کشش شیمیایی عناصر و نکات کلیدی هماهنگی میان دو نشان زودیاک.'
                  : 'Compare any two zodiac archetypes for elemental chemistry and growth advice.'}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-pink-300">
              <span>{isRtl ? 'مقایسه سازگاری' : 'Compare Signs'}</span>
              <ArrowIcon className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* 6. Numerology */}
          <div
            onClick={() => onNavigate('numerology')}
            className="group relative overflow-hidden rounded-3xl border border-violet-900/40 bg-[#0e1124]/90 p-5 cursor-pointer hover:border-amber-400/60 hover:bg-[#131733] transition-all duration-300 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-yellow-500/20 text-amber-300 border border-yellow-500/30 mb-4 group-hover:scale-110 transition-transform">
                <Hash className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-100 group-hover:text-amber-200">
                {t('nav.numerology')}
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                {isRtl
                  ? 'محاسبه عدد مسیر زندگی، ارتعاش نام و عدد انگیزه درونی با متدولوژی فیثاغورث و ابجد.'
                  : "Calculate Life Path, Expression, Soul Urge, and Mother's name heritage resonance."}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-amber-300">
              <span>{isRtl ? 'محاسبه ارتعاش اعداد' : 'Calculate Numbers'}</span>
              <ArrowIcon className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* 7. Dream Decoder */}
          <div
            onClick={() => onNavigate('dream_interpretation')}
            className="group relative overflow-hidden rounded-3xl border border-violet-900/40 bg-[#0e1124]/90 p-5 cursor-pointer hover:border-cyan-400/60 hover:bg-[#131733] transition-all duration-300 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 mb-4 group-hover:scale-110 transition-transform">
                <Moon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-100 group-hover:text-cyan-200">
                {t('nav.dreamInterpretation')}
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                {isRtl
                  ? 'رمزگشایی تصاویر رویا با کهن‌الگوهای یونگی، نمادهای کهن و راهکارهای بیداری.'
                  : 'Decode subconscious symbols, nocturnal metaphors, and waking integrations.'}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-cyan-300">
              <span>{isRtl ? 'تعبیر و نمادشناسی' : 'Decode Dream'}</span>
              <ArrowIcon className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* 8. Spiritual Sanctuary */}
          <div
            onClick={() => onNavigate('spiritual_reflection')}
            className="group relative overflow-hidden rounded-3xl border border-violet-900/40 bg-[#0e1124]/90 p-5 cursor-pointer hover:border-emerald-400/60 hover:bg-[#131733] transition-all duration-300 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 mb-4 group-hover:scale-110 transition-transform">
                <BookOpen className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-100 group-hover:text-emerald-200">
                {t('nav.spiritualSanctuary')}
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                {isRtl
                  ? 'پناهگاهی از تامل در آیات حکمت‌آموز همراه با نوای مراقبه‌ای و آرامش روح.'
                  : 'Contemplative Quranic verses with authentic calligraphy and reflections on peace.'}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-emerald-300">
              <span>{isRtl ? 'ورود به حرم تاملات' : 'Enter Sanctuary'}</span>
              <ArrowIcon className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATIONAL ENCYCLOPEDIAS BENTO SECTION */}
      <section aria-labelledby="encyclopedia-title" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          onClick={() => onNavigate('tarot_encyclopedia')}
          className="rounded-3xl border border-violet-800/40 bg-gradient-to-b from-[#130f30] to-[#0a081c] p-6 cursor-pointer hover:border-amber-400/60 transition-all shadow-xl space-y-3"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Layers className="h-4 w-4" /> {isRtl ? 'دانشنامه ۷۸ کارت' : '78-Card Deck Meanings'}
          </div>
          <h3 className="text-lg font-bold text-slate-100">
            {t('nav.tarotCards')}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isRtl
              ? 'معانی مستقیم و معکوس، نمادشناسی کبالا و ستاره‌شناسی تمام کارت‌های آرکانای اعظم و صغیر.'
              : 'Search upright keywords, reversed dimensions, and planetary correlations for all 78 Rider-Waite-Smith cards.'}
          </p>
        </div>

        <div
          onClick={() => onNavigate('zodiac_encyclopedia')}
          className="rounded-3xl border border-violet-800/40 bg-gradient-to-b from-[#130f30] to-[#0a081c] p-6 cursor-pointer hover:border-violet-400/60 transition-all shadow-xl space-y-3"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-300">
            <Compass className="h-4 w-4" /> {isRtl ? '۱۲ نشان فلکی' : '12 Astrological Signs'}
          </div>
          <h3 className="text-lg font-bold text-slate-100">
            {t('nav.zodiacGuide')}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isRtl
              ? 'بررسی عناصر، سیاره حاکم، قوت‌ها، درس‌های تکاملی و کارت‌های تاروت مربوط به هر نشان زودیاک.'
              : 'Examine elements, ruling planets, major strengths, evolutionary growth lessons, and corresponding tarot keys.'}
          </p>
        </div>

        <div
          onClick={() => onNavigate('articles')}
          className="rounded-3xl border border-violet-800/40 bg-gradient-to-b from-[#130f30] to-[#0a081c] p-6 cursor-pointer hover:border-emerald-400/60 transition-all shadow-xl space-y-3"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <BookOpen className="h-4 w-4" /> {isRtl ? 'پایگاه دانش و حکمت' : 'Knowledge Hub'}
          </div>
          <h3 className="text-lg font-bold text-slate-100">
            {t('nav.articles')}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isRtl
              ? 'مجموعه مقالات تخصصی پیرامون تاروت، حرکت رتروگراد سیارات و ایجاد مناسک روزانه آرامش‌بخش.'
              : 'In-depth guides on reading tarot, interpreting retrograde transits, and building grounding daily rituals.'}
          </p>
        </div>
      </section>

      {/* TRUST & ETHICAL CHARTER BANNER */}
      <section aria-labelledby="charter-title" className="rounded-3xl border border-emerald-500/30 bg-emerald-950/15 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
            <Shield className="h-4 w-4" />
            <h3 id="charter-title">{t('legal.antiDeterminism')}</h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
            {isRtl
              ? 'سامانه سلستیک اوراکل تمام نمادهای باستانی را به عنوان آیینه‌ای برای بازتاب روان و خودآگاهی تفسیر می‌کند، نه پیش‌گویی قطعی سرنوشت. اراده آزاد و آگاهی شما تعیین‌کننده اصلی مسیر زندگی است.'
              : 'Our AI reading pipeline treats all esoteric symbols as reflective psychological mirrors—never as deterministic doom or medical advice. You hold ultimate free will and sovereignty over your destiny.'}
          </p>
        </div>
        <button
          onClick={() => onNavigate('ai_ethics')}
          className="rounded-2xl border border-emerald-500/50 bg-emerald-950/40 px-5 py-2.5 text-xs font-bold text-emerald-200 hover:bg-emerald-900/60 transition-colors shrink-0"
        >
          {isRtl ? 'مطالعه منشور اخلاقی ←' : 'Read Ethics Charter →'}
        </button>
      </section>
    </div>
  );
};
