// Interactive 78-Card Tarot Spread Studio
import React, { useState } from 'react';
import { UserProfile, ReadingOutput, TarotSpreadConfig } from '../types';
import { MysticalLoader } from '../components/MysticalLoader';
import { ReadingReveal } from '../components/ReadingReveal';
import { Sparkles, Layers, RefreshCw, Compass, HelpCircle } from 'lucide-react';
import { useI18n } from '../i18n';

interface TarotSpreadStudioProps {
  user: UserProfile | null;
  onUserUpdated: (user: UserProfile) => void;
  onOpenPricing: () => void;
}

interface LocalizedSpreadConfig {
  id: string;
  nameEn: string;
  nameFa: string;
  cardCount: number;
  descEn: string;
  descFa: string;
  positionsEn: Array<{ name: string; meaning: string }>;
  positionsFa: Array<{ name: string; meaning: string }>;
}

const LOCALIZED_SPREADS: LocalizedSpreadConfig[] = [
  {
    id: 'one_card',
    nameEn: 'Single Focus Anchor',
    nameFa: 'تک کارت لنگر تمرکز',
    cardCount: 1,
    descEn: 'Instant clarity on a single pressing dilemma or central theme.',
    descFa: 'وضوح سریع پیرامون یک تصمیم فوری، دوراهی یا مضمون محوری روز.',
    positionsEn: [{ name: 'Core Focus', meaning: 'The central symbolic archetype at play' }],
    positionsFa: [{ name: 'تمرکز محوری', meaning: 'کهن‌الگوی نمادین اصلی در جریان' }]
  },
  {
    id: 'three_card',
    nameEn: 'Trinity: Past • Present • Horizon',
    nameFa: 'چیدمان سه‌گانه: گذشته • اکنون • افق پیش‌رو',
    cardCount: 3,
    descEn: 'Our most popular spread exploring root origins, current crossroads, and emerging momentum.',
    descFa: 'محبوب‌ترین چیدمان برای شناخت ریشه‌های گذشته، بزنگاه کنونی و افق انرژی‌های آینده.',
    positionsEn: [
      { name: 'Foundational Root (Past)', meaning: 'Underlying origins and lessons' },
      { name: 'Current Crossroads (Present)', meaning: 'Active forces and immediate choices' },
      { name: 'Potential Horizon (Future)', meaning: 'Likely energetic trajectory' }
    ],
    positionsFa: [
      { name: 'ریشه بنیادین (گذشته)', meaning: 'سرچشمه‌ها و درس‌های سپری‌شده' },
      { name: 'بزنگاه اکنون (حال)', meaning: 'نیروهای فعال و گزینه‌های فراروی شما' },
      { name: 'افق پیش‌رو (آینده)', meaning: 'مسیر و گرایش محتمل انرژی' }
    ]
  },
  {
    id: 'love_spread',
    nameEn: 'Sacred Heart Resonance (5 Cards)',
    nameFa: 'طنین قلب مقدس و پیوند عاطفی (۵ کارت)',
    cardCount: 5,
    descEn: 'Deep relational dynamic examining your emotional posture, the partner/other, obstacles, and harmony.',
    descFa: 'کاوش ژرف در پویایی رابطه، احساسات درونی، موانع پنهان و مسیر صلح و همدلی.',
    positionsEn: [
      { name: 'Your Emotional State', meaning: 'Inner needs and vulnerabilities' },
      { name: 'Partner / Connection Aura', meaning: 'The energy they reflect back' },
      { name: 'Underlying Block or Fear', meaning: 'What creates distance or friction' },
      { name: 'Bridge of Healing', meaning: 'Path toward mutual understanding' },
      { name: 'Long-term Trajectory', meaning: 'Potential evolution of this bond' }
    ],
    positionsFa: [
      { name: 'وضعیت عاطفی شما', meaning: 'نیازها و آسیب‌پذیری‌های درونی' },
      { name: 'هاله و انرژی طرف مقابل', meaning: 'ارتعاشی که بازتاب می‌دهد' },
      { name: 'مانع یا ترس نهفته', meaning: 'ریشه فاصله یا سوءتفاهم' },
      { name: 'پل شفا و تفاهم', meaning: 'راهکار ایجاد هماهنگی و درک متقابل' },
      { name: 'چشم‌انداز بلندمدت', meaning: 'سیر تکامل این پیوند قلبی' }
    ]
  },
  {
    id: 'career_spread',
    nameEn: 'Vocation & Purpose Path (5 Cards)',
    nameFa: 'مسیر رسالت، شغل و برکت مالی (۵ کارت)',
    cardCount: 5,
    descEn: 'Explore professional ambitions, hidden talents, obstacles, and pragmatic strategies.',
    descFa: 'تحلیل رسالت شغلی، استعدادهای ناشناخته، موانع کاری و گام‌های عملیاتی.',
    positionsEn: [
      { name: 'Current Standing', meaning: 'Where your career energy sits today' },
      { name: 'Hidden Potential', meaning: 'Unused creative or strategic strengths' },
      { name: 'Outer Obstacle', meaning: 'Circumstantial or systemic challenges' },
      { name: 'Actionable Step', meaning: 'Optimal focus for the next 30 days' },
      { name: 'Harvest / Milestone', meaning: 'The long-term fruit of your dedication' }
    ],
    positionsFa: [
      { name: 'موقعیت فعلی', meaning: 'جایگاه انرژی شغلی شما در حال حاضر' },
      { name: 'پتانسیل پنهان', meaning: 'استعدادها و توانمندی‌های دست‌نخورده' },
      { name: 'چالش بیرونی', meaning: 'موانع محیطی یا سیستمی' },
      { name: 'گام عملیاتی', meaning: 'تمرکز ۳۰ روز آینده' },
      { name: 'دستاورد و ثمره', meaning: 'برکت بلندمدت تلاش‌های شما' }
    ]
  },
  {
    id: 'celtic_cross',
    nameEn: 'Grand Celtic Cross (10 Cards)',
    nameFa: 'چیدمان جامع صلیب سلتیک (۱۰ کارت)',
    cardCount: 10,
    descEn: 'The definitive classical 10-card esoteric spread covering internal, external, conscious, and subconscious forces.',
    descFa: 'کلاسیک‌ترین و جامع‌ترین چیدمان کهن‌الگویی تاروت شامل نیروهای خودآگاه، ناخودآگاه، محیطی و غایی.',
    positionsEn: [
      { name: 'The Present Crucible', meaning: 'Core situation' },
      { name: 'The Crossing Challenge', meaning: 'Immediate obstacle or catalyst' },
      { name: 'Subconscious Foundation', meaning: 'Deep psychological roots' },
      { name: 'The Passing Past', meaning: 'Forces receding' },
      { name: 'The Crown / Conscious Ideal', meaning: 'Highest aspiration' },
      { name: 'The Looming Future', meaning: 'Near-term influence' },
      { name: 'Self-Perception', meaning: 'How you see yourself' },
      { name: 'Environmental Mirror', meaning: 'How others and the world interact with you' },
      { name: 'Hopes & Fears', meaning: 'Underlying emotional anxieties or wishes' },
      { name: 'Ultimate Outcome', meaning: 'The holistic energetic resolution' }
    ],
    positionsFa: [
      { name: 'وضعیت کنونی', meaning: 'هسته موقعیت فعلی' },
      { name: 'چالش متقاطع', meaning: 'مانع فوری یا کاتالیزور' },
      { name: 'ریشه ناخودآگاه', meaning: 'لایه‌های روانی عمیق' },
      { name: 'گذشته در حال گذر', meaning: 'نیروهای در حال فروکش' },
      { name: 'تاج و آرمان خودآگاه', meaning: 'بالاترین هدف یا اندیشه' },
      { name: 'آینده نزدیک', meaning: 'تاثیرات کوتاه‌مدت پیش‌رو' },
      { name: 'دیدگاه فردی شما', meaning: 'تصویری که از خود دارید' },
      { name: 'آینه محیط و اطرافیان', meaning: 'نحوه تعامل جهان با شما' },
      { name: 'امیدها و بیم‌ها', meaning: 'آرزوها یا اضطراب‌های باطنی' },
      { name: 'سرانجام غایی', meaning: 'نتیجه‌گیری نمادین و کل‌نگر' }
    ]
  }
];

export const TarotSpreadStudio: React.FC<TarotSpreadStudioProps> = ({
  user,
  onUserUpdated,
  onOpenPricing
}) => {
  const { t, isRtl, language } = useI18n();
  const [selectedSpread, setSelectedSpread] = useState<LocalizedSpreadConfig>(LOCALIZED_SPREADS[1]);
  const [question, setQuestion] = useState('');
  const [userName, setUserName] = useState(user?.name || '');
  const [birthDate, setBirthDate] = useState(user?.birthDate || '1995-06-21');
  const [isShuffling, setIsShuffling] = useState(false);
  const [drawnCardsCount, setDrawnCardsCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [reading, setReading] = useState<ReadingOutput | null>(null);

  const handleShuffle = () => {
    setIsShuffling(true);
    setDrawnCardsCount(0);
    setTimeout(() => {
      setIsShuffling(false);
    }, 1200);
  };

  const handleDrawCard = () => {
    if (drawnCardsCount < selectedSpread.cardCount) {
      setDrawnCardsCount((prev) => prev + 1);
    }
  };

  const handleExecuteReading = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/readings/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          readingType: 'tarot_reading',
          locale: language,
          language,
          userName: userName || (isRtl ? 'جوینده نور' : 'Seeker'),
          birthDate,
          question: question || (isRtl ? 'چه پیامی از حکمت کیهانی برای بالاترین خیر و هدایت من آماده آشکار شدن است؟' : 'What guidance is ready to be revealed for my highest journey?'),
          tarotSpreadType: selectedSpread.id
        })
      });
      const data = await res.json();
      if (data.reading) {
        setReading(data.reading);
      }
      if (data.user) {
        onUserUpdated(data.user);
      }
    } catch (err) {
      console.error('Error generating tarot reading:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUnlockReading = async (readingId: string) => {
    if (!user) return;
    try {
      const res = await fetch('/api/readings/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ readingId, userId: user.id })
      });
      const data = await res.json();
      if (data.reading) {
        setReading(data.reading);
      }
      if (data.user) {
        onUserUpdated(data.user);
      }
    } catch (err) {
      console.error('Error unlocking reading:', err);
    }
  };

  const currentPositions = isRtl ? selectedSpread.positionsFa : selectedSpread.positionsEn;
  const spreadName = isRtl ? selectedSpread.nameFa : selectedSpread.nameEn;

  if (loading) {
    return (
      <MysticalLoader
        message={isRtl ? `تفسیر و سنتز ${spreadName}` : `Interpreting the ${selectedSpread.nameEn}`}
        subMessage={isRtl ? 'تحلیل کهن‌الگوها، برهم‌کنش عناصر و ارتعاش فیثاغورثی...' : 'Synthesizing archetypes, elemental dignity & numerology...'}
      />
    );
  }

  if (reading) {
    return (
      <ReadingReveal
        reading={reading}
        user={user}
        onUnlock={handleUnlockReading}
        onOpenPricing={onOpenPricing}
        onNewReading={() => {
          setReading(null);
          setDrawnCardsCount(0);
        }}
      />
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8 animate-in fade-in">
      <div className="text-center space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-900/60 text-amber-300 border border-violet-700/50">
          <Layers className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
          {t('tarot.studioTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          {isRtl
            ? 'چیدمان مورد نظر خود را برگزینید، نیت قلبی خود را متمرکز سازید و کارت‌ها را به صورت تعاملی برکشید.'
            : 'Select your spread archetype, focus your intention, and draw your cards interactively.'}
        </p>
      </div>

      {/* SPREAD PICKER */}
      <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-8 shadow-xl">
        <h2 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-4">
          {isRtl ? 'گام ۱: انتخاب ساختار و چیدمان کهن‌الگویی' : 'Step 1: Choose Your Sacred Spread Architecture'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {LOCALIZED_SPREADS.map((sp) => (
            <div
              key={sp.id}
              onClick={() => {
                setSelectedSpread(sp);
                setDrawnCardsCount(0);
              }}
              className={`rounded-2xl p-4 cursor-pointer transition-all border ${
                selectedSpread.id === sp.id
                  ? 'border-amber-400 bg-amber-500/10 shadow-[0_0_15px_rgba(245,158,11,0.15)]'
                  : 'border-violet-900/40 bg-slate-950/60 hover:border-violet-700/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-100">{isRtl ? sp.nameFa : sp.nameEn}</span>
                <span className="rounded-full bg-violet-950 px-2 py-0.5 text-[10px] font-semibold text-amber-300 border border-violet-800/40">
                  {sp.cardCount} {isRtl ? 'کارت' : 'Cards'}
                </span>
              </div>
              <p className="mt-2 text-[11px] text-slate-400 leading-relaxed">{isRtl ? sp.descFa : sp.descEn}</p>
            </div>
          ))}
        </div>

        {/* QUESTION & INTENTION FORM */}
        <div className="mt-6 pt-6 border-t border-violet-900/30 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-amber-300">
            {isRtl ? 'گام ۲: نیت و پرسش محوری' : 'Step 2: Focus Your Intention & Context'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">{t('common.name')}</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder={isRtl ? 'مثلاً جوینده نور' : 'e.g. Seeker'}
                className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">{t('common.birthDate')}</label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              {isRtl ? 'پرسش یا موضوع مشخص شما' : 'Your Specific Question or Focus Theme'}
            </label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={isRtl ? 'مثلاً چه عواملی مسیر شغلی یا عاطفی من را هدایت می‌کنند؟' : 'e.g. What unseen dynamics are guiding my upcoming career decision?'}
              className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>
        </div>

        {/* INTERACTIVE DRAW STAGE */}
        <div className="mt-8 pt-6 border-t border-violet-900/30 text-center space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-amber-300">
            {isRtl
              ? `گام ۳: بر زدن و کشیدن کارت‌ها (${drawnCardsCount} از ${selectedSpread.cardCount} انتخاب شد)`
              : `Step 3: Shuffle & Draw Cards (${drawnCardsCount} of ${selectedSpread.cardCount} Drawn)`}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleShuffle}
              disabled={isShuffling}
              className="flex items-center gap-1.5 rounded-xl border border-violet-700/50 bg-violet-950/40 px-4 py-2 text-xs font-semibold text-violet-200 hover:bg-violet-900/60 transition-colors cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isShuffling ? 'animate-spin' : ''}`} />
              <span>{isShuffling ? (isRtl ? 'بر زدن کارت‌ها...' : 'Shuffling Sacred Deck...') : (isRtl ? 'بر زدن ۷۸ کارت' : 'Shuffle 78 Cards')}</span>
            </button>

            <button
              onClick={handleDrawCard}
              disabled={drawnCardsCount >= selectedSpread.cardCount || isShuffling}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-md hover:from-purple-500 hover:to-indigo-500 transition-all disabled:opacity-40 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {drawnCardsCount >= selectedSpread.cardCount
                  ? (isRtl ? 'تمام کارت‌ها کشیده شد' : 'All Cards Selected')
                  : (isRtl ? `کشیدن کارت شماره ${drawnCardsCount + 1}` : `Draw Card #${drawnCardsCount + 1}`)}
              </span>
            </button>
          </div>

          {/* SPREAD POSITIONS PLACEHOLDER SLOTS */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {currentPositions.map((pos, idx) => {
              const isFilled = idx < drawnCardsCount;
              return (
                <div
                  key={idx}
                  onClick={() => {
                    if (!isFilled && idx === drawnCardsCount) handleDrawCard();
                  }}
                  className={`rounded-2xl p-3 text-center border transition-all cursor-pointer ${
                    isFilled
                      ? 'border-amber-400/80 bg-gradient-to-b from-amber-950/30 to-violet-950/40 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                      : 'border-dashed border-violet-800/40 bg-slate-950/40 hover:border-amber-400/40'
                  }`}
                >
                  <span className="text-[10px] font-bold text-amber-300 uppercase block truncate">
                    {pos.name}
                  </span>
                  <div className="my-3 flex h-14 w-full items-center justify-center rounded-xl bg-slate-900/60 border border-violet-900/30">
                    <span className="text-xl">{isFilled ? '🔮' : '🃏'}</span>
                  </div>
                  <span className="text-[9px] text-slate-400 block truncate">
                    {isFilled ? (isRtl ? 'انتخاب و مهر شد' : 'Drawn & Sealed') : (isRtl ? 'کلیک برای کشیدن' : 'Click to Draw')}
                  </span>
                </div>
              );
            })}
          </div>

          {/* GENERATE SYNTHESIS BUTTON */}
          <div className="pt-6">
            <button
              id="synthesize-tarot-reading-btn"
              onClick={handleExecuteReading}
              className="w-full rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 py-3.5 text-xs font-extrabold text-slate-950 shadow-[0_0_25px_rgba(245,158,11,0.3)] hover:from-amber-400 hover:to-amber-500 transition-all cursor-pointer"
            >
              {isRtl ? 'تفسیر و گشایش کامل فال تاروت ✨' : 'Synthesize Complete Symbolic Tarot Reading ✨'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
