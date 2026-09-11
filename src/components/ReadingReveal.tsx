// Master Reading Reveal & Symbolic Analysis View
import React, { useState } from 'react';
import { ReadingOutput, UserProfile } from '../types';
import { TarotCardView } from './TarotCardView';
import { ShareCardModal } from './ShareCardModal';
import { AdSlot } from './AdSlot';
import { useI18n } from '../i18n';
import {
  Sparkles,
  Lock,
  Unlock,
  Share2,
  Download,
  ThumbsUp,
  HelpCircle,
  Compass,
  Flame,
  Heart,
  Briefcase,
  AlertCircle,
  Quote,
  Send,
  Check,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

interface ReadingRevealProps {
  reading: ReadingOutput;
  user: UserProfile | null;
  onUnlock: (readingId: string) => void;
  onOpenPricing: () => void;
  onNewReading: () => void;
}

export const ReadingReveal: React.FC<ReadingRevealProps> = ({
  reading,
  user,
  onUnlock,
  onOpenPricing,
  onNewReading
}) => {
  const { t, isRtl } = useI18n();
  const readingLocale = reading.locale || (isRtl ? 'fa' : 'en');
  const isReadingFa = readingLocale === 'fa' || /[\u0600-\u06FF]/.test(reading.title || '');
  const readingDir = isReadingFa ? 'rtl' : 'ltr';
  const readingFontClass = isReadingFa ? 'font-persian' : '';

  const [feedbackSent, setFeedbackSent] = useState<string | null>(reading.userResonated || null);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  // Interactive Follow-up Chat state
  const [chatQuestions, setChatQuestions] = useState<Array<{ q: string; a: string }>>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [isAsking, setIsAsking] = useState(false);

  const handleFeedback = (resonance: 'very_much' | 'somewhat' | 'not_really') => {
    setFeedbackSent(resonance);
    fetch('/api/readings/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ readingId: reading.id, resonance })
    }).catch(() => {});
  };

  const handleAskFollowUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentInput.trim() || isAsking) return;

    const question = currentInput.trim();
    setCurrentInput('');
    setIsAsking(true);

    try {
      // Free intuitive clarification using pre-established reading context
      await new Promise((r) => setTimeout(r, 1200));

      const usePersianReply = isReadingFa || isRtl;
      let answer = usePersianReply
        ? `با تعمق بیشتر در پرسش شما «${question}» از دریچه کهن‌الگوهای این خوانش: کارت‌ها نشان می‌دهند که شکیبایی در برابر ظرافت‌های احساسی کلید گشایش است. جریان عنصری ${reading.symbols?.element || 'اثیر'} شما را به تثبیت مرزهای درونی دعوت می‌کند.`
        : `Reflecting deeper on your question "${question}" through the lens of your ${reading.title}: The cards suggest that patience with emotional nuance is key here. Rather than rushing into a binary decision, look at how the subtle currents of ${reading.symbols?.element || 'Aether'} invite you to ground your inner boundaries first.`;
      
      if (question.toLowerCase().includes('love') || question.includes('عشق') || question.includes('رابطه')) {
        answer = usePersianReply
          ? `در ارتباط با پویایی این پیوند عاطفی: کهن‌الگوها بیانگر آنند که گفتگوی صریح و بدون نقاب سوءتفاهم‌ها را برطرف خواهد ساخت. از بازتاب زخم‌های پیشین بر روابط کنونی پرهیز کنید.`
          : `Regarding this relationship dynamic: The archetypes indicate that open, unarmored communication will dissolve assumptions. Be mindful of projecting past heartbreaks onto present opportunities.`;
      } else if (question.toLowerCase().includes('career') || question.toLowerCase().includes('money') || question.includes('کار') || question.includes('مالی')) {
        answer = usePersianReply
          ? `پیرامون مسیر حرفه‌ای و برکت مادی: ارتعاش فعال در خوانش شما استمرار بر مهارت‌آموزی دقیق را بر تصمیمات شتاب‌زده برتری می‌دهد.`
          : `Regarding your material path: The numerological vibration active in your reading advises steady craftsmanship over impulsive risks. Focus on strengthening fundamental skills this cycle.`;
      }

      setChatQuestions((prev) => [...prev, { q: question, a: answer }]);
    } finally {
      setIsAsking(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const isUnlocked =
    reading.isUnlocked ||
    user?.subscriptionTier === 'celestial_unlimited' ||
    user?.subscriptionTier === 'mystic';

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8 animate-in fade-in duration-300">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-violet-900/30 pb-4">
        <button
          onClick={onNewReading}
          className="flex items-center gap-1.5 text-xs font-semibold text-violet-300 hover:text-amber-300 transition-colors cursor-pointer"
        >
          {isRtl ? '← دریافت تفال یا خوانش جدید' : '← Consult Oracle for Another Topic'}
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShareModalOpen(true)}
            className="flex items-center gap-1.5 rounded-xl border border-violet-700/40 bg-slate-900/60 px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-violet-900/40 hover:text-amber-300 transition-colors cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5" /> {isRtl ? 'اشتراک‌گذاری' : 'Share Card'}
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 rounded-xl border border-violet-700/40 bg-slate-900/60 px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-violet-900/40 hover:text-amber-300 transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> {isRtl ? 'چاپ / ذخیره PDF' : 'Print / Save PDF'}
          </button>
        </div>
      </div>

      {/* Reading Title & High-Level Summary Card */}
      <header className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-b from-[#18133b] via-[#100d2b] to-[#0a081c] p-6 sm:p-10 shadow-2xl">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
          <Sparkles className="h-4 w-4" /> {isRtl ? 'سنتز و تفسیر کیهانی سلستیک' : 'Celestial Oracle Synthesis'}
        </div>

        <h1
          dir={readingDir}
          className={`mt-3 text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text leading-tight ${readingFontClass}`}
        >
          {reading.title}
        </h1>

        <p
          dir={readingDir}
          className={`mt-4 text-base sm:text-lg font-medium text-slate-200 leading-relaxed italic ${readingFontClass} ${isReadingFa ? 'border-r-2 border-amber-400/60 pr-4' : 'border-l-2 border-amber-400/60 pl-4'} py-1`}
        >
          "{reading.summary}"
        </p>

        {/* Quality Score & Transparency Indicator */}
        <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-400 border-t border-violet-900/40 pt-4">
          <span className="flex items-center gap-1 text-emerald-400 font-semibold">
            <Check className="h-3.5 w-3.5" /> {isRtl ? `شاخص هماهنگی کیفی: ${reading.qualityScore}٪` : `Quality Alignment Index: ${reading.qualityScore}%`}
          </span>
          <span>•</span>
          <span>{isRtl ? 'تفسیر تامل‌محور و غیراجباری' : 'Reflective & Probabilistic Interpretation'}</span>
        </div>
      </header>

      {/* TAROT CARDS DRAWN VISUALIZER (If present) */}
      {reading.symbolicContext?.tarotCards && reading.symbolicContext.tarotCards.length > 0 && (
        <section aria-labelledby="drawn-cards-heading" className="rounded-3xl border border-violet-800/30 bg-slate-950/50 p-6 sm:p-8">
          <h2 id="drawn-cards-heading" className="text-center text-sm font-bold uppercase tracking-widest text-amber-300">
            {isRtl ? 'چیدمان کهن‌الگوهای تاروت' : 'Archetypal Tarot Spread'}
          </h2>
          <p className="mt-1 text-center text-xs text-slate-400">
            {isRtl ? 'روی هر کارت کلیک کنید تا معانی مستقیم، معکوس و ابعاد نمادین را مشاهده فرمایید.' : 'Click any card to inspect symbolic attributes and upright/reversed dimensions.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            {reading.symbolicContext.tarotCards.map((drawn, idx) => (
              <TarotCardView
                key={idx}
                card={drawn.card}
                isReversed={drawn.isReversed}
                positionName={drawn.positionName}
                positionMeaning={drawn.positionMeaning}
                size="md"
                locale={reading.locale}
              />
            ))}
          </div>
        </section>
      )}

      {/* CORE READINGS MULTI-SECTION BREAKDOWN */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Section 1: The Energy Around You */}
        <section aria-labelledby="energy-heading" className="rounded-3xl border border-violet-800/30 bg-[#0e1124]/90 p-6 sm:p-7 shadow-lg">
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Compass className="h-4 w-4 text-amber-400" />
            <h3 id="energy-heading">{t('reading.energyAroundYou')}</h3>
          </div>
          <p dir={readingDir} className={`mt-3 text-sm text-slate-300 leading-relaxed ${readingFontClass}`}>
            {reading.energyAroundYou}
          </p>
        </section>

        {/* Section 2: What Seems To Be Changing */}
        <section aria-labelledby="changing-heading" className="rounded-3xl border border-violet-800/30 bg-[#0e1124]/90 p-6 sm:p-7 shadow-lg">
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-purple-300">
            <Sparkles className="h-4 w-4 text-purple-400" />
            <h3 id="changing-heading">{t('reading.whatIsChanging')}</h3>
          </div>
          <p dir={readingDir} className={`mt-3 text-sm text-slate-300 leading-relaxed ${readingFontClass}`}>
            {reading.whatIsChanging}
          </p>
        </section>

        {/* Section 3: What You May Not Be Seeing */}
        <section aria-labelledby="unseen-heading" className="rounded-3xl border border-violet-800/30 bg-[#0e1124]/90 p-6 sm:p-7 shadow-lg">
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-blue-300">
            <AlertCircle className="h-4 w-4 text-blue-400" />
            <h3 id="unseen-heading">{t('reading.unseenFactors')}</h3>
          </div>
          <p dir={readingDir} className={`mt-3 text-sm text-slate-300 leading-relaxed ${readingFontClass}`}>
            {reading.unseenFactors}
          </p>
        </section>

        {/* Section 4: Love & Relationships */}
        {reading.loveAndRelationships && (
          <section aria-labelledby="love-heading" className="rounded-3xl border border-violet-800/30 bg-[#0e1124]/90 p-6 sm:p-7 shadow-lg">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-rose-300">
              <Heart className="h-4 w-4 text-rose-400" />
              <h3 id="love-heading">{t('reading.loveAndRelationships')}</h3>
            </div>
            <p dir={readingDir} className={`mt-3 text-sm text-slate-300 leading-relaxed ${readingFontClass}`}>
              {reading.loveAndRelationships}
            </p>
          </section>
        )}

        {/* Section 5: Career & Abundance */}
        {reading.careerAndAbundance && (
          <section aria-labelledby="career-heading" className="rounded-3xl border border-violet-800/30 bg-[#0e1124]/90 p-6 sm:p-7 shadow-lg">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <Briefcase className="h-4 w-4 text-emerald-400" />
              <h3 id="career-heading">{t('reading.careerAndAbundance')}</h3>
            </div>
            <p dir={readingDir} className={`mt-3 text-sm text-slate-300 leading-relaxed ${readingFontClass}`}>
              {reading.careerAndAbundance}
            </p>
          </section>
        )}

        {/* Section 6: The Coming Period */}
        <section aria-labelledby="coming-heading" className="rounded-3xl border border-violet-800/30 bg-[#0e1124]/90 p-6 sm:p-7 shadow-lg">
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-indigo-300">
            <Flame className="h-4 w-4 text-indigo-400" />
            <h3 id="coming-heading">{t('reading.comingPeriod')}</h3>
          </div>
          <p dir={readingDir} className={`mt-3 text-sm text-slate-300 leading-relaxed ${readingFontClass}`}>
            {reading.comingPeriod}
          </p>
        </section>
      </div>

      {/* Section 7: What To Watch For (Cautionary Guidance) */}
      <section aria-labelledby="watch-heading" className="rounded-3xl border border-amber-500/25 bg-amber-950/15 p-6 sm:p-7">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
          <AlertCircle className="h-4 w-4 text-amber-400" />
          <h3 id="watch-heading">{t('reading.whatToWatchFor')}</h3>
        </div>
        <p dir={readingDir} className={`mt-2 text-sm text-slate-300 leading-relaxed ${readingFontClass}`}>
          {reading.whatToWatchFor}
        </p>
      </section>

      {/* Section 8: Sacred Reflection Message & Spiritual Verse (If present) */}
      {reading.symbolicContext?.spiritualVerse && (
        <section aria-labelledby="spiritual-verse-heading" className="rounded-3xl border border-emerald-500/30 bg-emerald-950/20 p-6 sm:p-8 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-300">
            <Quote className="h-4 w-4" />
            <h3 id="spiritual-verse-heading">{t('reading.spiritualVerse')}</h3>
          </div>

          <p className="font-serif text-xl sm:text-2xl text-emerald-100 font-medium dir-rtl font-persian" dir="rtl">
            {reading.symbolicContext.spiritualVerse.arabicText}
          </p>

          <p className="text-sm font-medium text-slate-200 italic max-w-2xl mx-auto">
            "{reading.symbolicContext.spiritualVerse.persianTranslation || reading.symbolicContext.spiritualVerse.englishTranslation}"
          </p>

          <div className="text-xs text-slate-400">
            {isRtl
              ? `سوره ${reading.symbolicContext.spiritualVerse.surahNamePersian || reading.symbolicContext.spiritualVerse.surahNameEnglish} [آیه ${reading.symbolicContext.spiritualVerse.verseNumber}]`
              : `Surah ${reading.symbolicContext.spiritualVerse.surahNameEnglish} [${reading.symbolicContext.spiritualVerse.surahNumber}:${reading.symbolicContext.spiritualVerse.verseNumber}]`}
          </div>
        </section>
      )}

      {/* Section 9: Lucky Symbols, Colors & Numbers */}
      {reading.symbols && (
        <section aria-labelledby="harmony-heading" className="rounded-3xl border border-violet-800/30 bg-slate-950/60 p-6">
          <h3 id="harmony-heading" className="text-xs font-bold uppercase tracking-widest text-amber-300 mb-4 text-center">
            {isRtl ? 'طنین‌ها و هماهنگی‌های کیهانی این چرخه' : 'Harmonic Resonances for this Cycle'}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="rounded-2xl border border-violet-900/40 bg-[#0e1124] p-3">
              <span className="text-[10px] uppercase text-slate-400 block">{t('reading.symbol')}</span>
              <span className="text-xs font-bold text-amber-300 mt-1 block">{reading.symbols.symbol}</span>
            </div>
            <div className="rounded-2xl border border-violet-900/40 bg-[#0e1124] p-3">
              <span className="text-[10px] uppercase text-slate-400 block">{t('reading.number')}</span>
              <span className="text-xs font-bold text-violet-300 mt-1 block">#{reading.symbols.number}</span>
            </div>
            <div className="rounded-2xl border border-violet-900/40 bg-[#0e1124] p-3">
              <span className="text-[10px] uppercase text-slate-400 block">{t('reading.color')}</span>
              <span className="text-xs font-bold text-slate-100 mt-1 block">{reading.symbols.color}</span>
            </div>
            <div className="rounded-2xl border border-violet-900/40 bg-[#0e1124] p-3">
              <span className="text-[10px] uppercase text-slate-400 block">{t('reading.element')}</span>
              <span className="text-xs font-bold text-emerald-300 mt-1 block">{reading.symbols.element}</span>
            </div>
          </div>
        </section>
      )}

      {/* PREMIUM DEEP INSIGHTS REVEAL GATE */}
      <section aria-labelledby="deep-insights-heading" className="relative overflow-hidden rounded-3xl border-2 border-purple-500/40 bg-gradient-to-b from-[#1b143d] via-[#100d2b] to-[#0a081c] p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between border-b border-violet-800/30 pb-4">
          <div className="flex items-center gap-2">
            {isUnlocked ? (
              <Unlock className="h-5 w-5 text-emerald-400" />
            ) : (
              <Lock className="h-5 w-5 text-amber-400" />
            )}
            <h3 id="deep-insights-heading" className="text-base font-bold text-slate-100 gold-gradient-text">
              {t('reading.premiumDeepAnalysis')}
            </h3>
          </div>
          {isUnlocked && (
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-300 border border-emerald-500/30">
              {isRtl ? 'بازگشایی‌شده و فعال' : 'Unlocked & Active'}
            </span>
          )}
        </div>

        {isUnlocked ? (
          <div className="mt-6 space-y-6 text-sm text-slate-300">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                {isRtl ? 'سنتز جامع ابعاد عددی و نجومی' : 'Advanced Numerological & Astrological Cross-Synthesis'}
              </h4>
              <p dir={readingDir} className={`mt-2 text-slate-200 leading-relaxed ${readingFontClass}`}>
                {reading.premiumInsights?.deepAnalysis}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-slate-950/60 p-4 border border-violet-900/40">
                <h4 className="text-xs font-bold uppercase tracking-wider text-violet-300">
                  ⚡ {t('reading.strategicAdvice')}
                </h4>
                <p dir={readingDir} className={`mt-2 text-xs text-slate-300 leading-relaxed whitespace-pre-line ${readingFontClass}`}>
                  {reading.premiumInsights?.strategicAdvice}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-950/60 p-4 border border-violet-900/40">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  🗓️ {t('reading.timelineOutlook')}
                </h4>
                <p dir={readingDir} className={`mt-2 text-xs text-slate-300 leading-relaxed whitespace-pre-line ${readingFontClass}`}>
                  {reading.premiumInsights?.timelineOutlook}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-emerald-950/30 to-violet-950/30 p-4 border border-emerald-500/30">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                🌿 {t('reading.spiritualPractice')}
              </h4>
              <p dir={readingDir} className={`mt-1 text-xs text-slate-300 leading-relaxed ${readingFontClass}`}>
                {reading.premiumInsights?.spiritualPractice}
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-6 text-center py-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 mb-4 shadow-[0_0_20px_rgba(245,158,11,0.25)]">
              <Lock className="h-7 w-7" />
            </div>

            <h4 className="text-lg font-bold text-slate-100">
              {isRtl
                ? 'بازگشایی خط زمانی ۹۰ روزه، مناسک هفتگی و سنتز عمیق کهن‌الگوها'
                : 'Unlock the Full 90-Day Timeline & Strategic Esoteric Synthesis'}
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
              {isRtl
                ? 'تحلیل جامع ارتعاش اعداد، توصیه‌های راهبردی گام‌به‌گام و پیش‌بینی روندهای آتی زندگی خود را مشاهده کنید.'
                : 'Reveal your comprehensive numerological deep analysis, practical weekly rituals, and upcoming milestone forecast.'}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                id="unlock-reading-btn"
                onClick={() => onUnlock(reading.id)}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-2.5 text-xs font-bold text-slate-950 shadow-lg hover:from-amber-400 hover:to-amber-500 transition-all cursor-pointer"
              >
                <Unlock className="h-4 w-4" /> {t('reading.unlockBtn')}
              </button>

              <button
                onClick={onOpenPricing}
                className="rounded-xl border border-violet-600/50 bg-violet-950/50 px-5 py-2.5 text-xs font-semibold text-violet-200 hover:bg-violet-900/60 transition-colors cursor-pointer"
              >
                {isRtl ? 'دریافت سکه یا اشتراک ویژه' : 'Get More Credits or VIP Pass'}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* CLARIFYING FOLLOW-UP QUESTIONS (Interactive Mini-Consultation) */}
      <section aria-labelledby="clarifying-heading" className="rounded-3xl border border-violet-800/30 bg-slate-950/60 p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-300">
          <HelpCircle className="h-4 w-4" />
          <h3 id="clarifying-heading">{t('reading.askClarification')}</h3>
        </div>
        <p className="mt-1 text-xs text-slate-400">
          {isRtl ? 'پرسش خود را پیرامون کارت‌ها یا نشانه‌های بالا مطرح کنید تا پاسخ شهودی دریافت فرمایید.' : 'Seek immediate intuitive clarification on specific cards or themes revealed above.'}
        </p>

        {chatQuestions.length > 0 && (
          <div className="mt-4 space-y-3">
            {chatQuestions.map((cq, idx) => (
              <div key={idx} className="space-y-1.5 text-xs">
                <div className="flex items-start gap-2 rounded-xl bg-violet-950/40 p-3 text-slate-200">
                  <span className="font-bold text-amber-300">{isRtl ? 'پرسش:' : 'Q:'}</span>
                  <span>{cq.q}</span>
                </div>
                <div className="flex items-start gap-2 rounded-xl bg-[#0e1124] p-3 text-slate-300 border border-violet-900/40">
                  <span className="font-bold text-purple-400">{isRtl ? 'پاسخ هاتف:' : 'Oracle:'}</span>
                  <span>{cq.a}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleAskFollowUp} className="mt-4 flex gap-2">
          <input
            type="text"
            placeholder={isRtl ? 'مثال: این کارت چه تاثیری بر تصمیم شغلی من خواهد داشت؟' : 'e.g. How does this card relate to my career transition?'}
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            className="flex-1 rounded-xl border border-violet-800/40 bg-[#0c0e22] px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={isAsking}
            className="flex items-center gap-1.5 rounded-xl bg-violet-800/60 px-5 py-2.5 text-xs font-semibold text-slate-100 hover:bg-violet-700 transition-colors disabled:opacity-50 cursor-pointer"
          >
            {isAsking ? <Compass className="h-4 w-4 animate-spin text-amber-400" /> : <Send className="h-4 w-4" />}
            <span>{isRtl ? 'پرسش' : 'Ask'}</span>
          </button>
        </form>
      </section>

      {/* RESONANCE FEEDBACK WIDGET */}
      <section aria-labelledby="feedback-heading" className="rounded-2xl border border-violet-900/30 bg-slate-950/40 p-5 text-center">
        <h3 id="feedback-heading" className="text-xs font-semibold text-slate-300">
          {t('reading.feedbackPrompt')}
        </h3>

        {feedbackSent ? (
          <p className="mt-2 text-xs font-semibold text-amber-300">
            {t('reading.feedbackThanks')}
          </p>
        ) : (
          <div className="mt-3 flex justify-center gap-3">
            <button
              id="feedback-very-much-btn"
              onClick={() => handleFeedback('very_much')}
              className="flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-950/30 px-4 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-900/50 transition-colors cursor-pointer"
            >
              <ThumbsUp className="h-3.5 w-3.5" /> {t('reading.feedbackYes')}
            </button>
            <button
              id="feedback-somewhat-btn"
              onClick={() => handleFeedback('somewhat')}
              className="rounded-xl border border-amber-500/40 bg-amber-950/30 px-4 py-1.5 text-xs font-medium text-amber-300 hover:bg-amber-900/50 transition-colors cursor-pointer"
            >
              {t('reading.feedbackSomewhat')}
            </button>
            <button
              id="feedback-not-really-btn"
              onClick={() => handleFeedback('not_really')}
              className="rounded-xl border border-slate-700 bg-slate-900/50 px-4 py-1.5 text-xs font-medium text-slate-400 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {t('reading.feedbackNo')}
            </button>
          </div>
        )}
      </section>

      {/* ADSLOT FOR FREE READINGS */}
      <AdSlot
        placement="reading_related_content"
        hasAdFree={user?.hasAdFree}
        onExplorePremium={onOpenPricing}
      />

      {/* SHARE MODAL */}
      <ShareCardModal
        reading={reading}
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />
    </article>
  );
};
