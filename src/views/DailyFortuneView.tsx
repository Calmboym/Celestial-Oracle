// Fast Daily Fortune & Energy Alignment View
import React, { useState } from 'react';
import { UserProfile, ReadingOutput } from '../types';
import { MysticalLoader } from '../components/MysticalLoader';
import { ReadingReveal } from '../components/ReadingReveal';
import { Sun, Sparkles, Moon, Flame, Compass, Calendar } from 'lucide-react';
import { useI18n } from '../i18n';

interface DailyFortuneViewProps {
  user: UserProfile | null;
  onUserUpdated: (user: UserProfile) => void;
  onOpenPricing: () => void;
}

const ZODIAC_SIGNS = [
  { en: 'Aries', fa: 'برج حمل (فروردین)' },
  { en: 'Taurus', fa: 'برج ثور (اردیبهشت)' },
  { en: 'Gemini', fa: 'برج جوزا (خرداد)' },
  { en: 'Cancer', fa: 'برج سرطان (تیر)' },
  { en: 'Leo', fa: 'برج اسد (مرداد)' },
  { en: 'Virgo', fa: 'برج سنبله (شهریور)' },
  { en: 'Libra', fa: 'برج میزان (مهر)' },
  { en: 'Scorpio', fa: 'برج عقرب (آبان)' },
  { en: 'Sagittarius', fa: 'برج قوس (آذر)' },
  { en: 'Capricorn', fa: 'برج جدی (دی)' },
  { en: 'Aquarius', fa: 'برج دلو (بهمن)' },
  { en: 'Pisces', fa: 'برج حوت (اسفند)' }
];

export const DailyFortuneView: React.FC<DailyFortuneViewProps> = ({
  user,
  onUserUpdated,
  onOpenPricing
}) => {
  const { t, isRtl, language } = useI18n();
  const [userName, setUserName] = useState(user?.name || '');
  const [zodiacSign, setZodiacSign] = useState(user?.zodiacSign || 'Cancer');
  const [birthDate, setBirthDate] = useState(user?.birthDate || '1995-06-21');
  const [loading, setLoading] = useState(false);
  const [reading, setReading] = useState<ReadingOutput | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/readings/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          readingType: 'daily_fortune',
          locale: language,
          language,
          userName: userName || (isRtl ? 'جوینده نور' : 'Seeker'),
          zodiacSign,
          birthDate,
          question: isRtl
            ? `جریان‌های فرخنده و نشانه‌های انرژی پیرامون نشان ${zodiacSign} در این روز کدامند؟`
            : `What are the prevailing energetic currents and focus areas for ${zodiacSign} today?`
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
      console.error('Error generating daily fortune:', err);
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

  if (loading) {
    return (
      <MysticalLoader
        message={isRtl ? 'محاسبه هم‌ترازی افلاک و انرژی روز' : "Calculating Today's Planetary Alignment"}
        subMessage={isRtl ? 'ترکیب عبور خورشید و کهن‌الگوی امروز...' : 'Synthesizing daily solar transits and archetypal card...'}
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
        onNewReading={() => setReading(null)}
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 animate-in fade-in">
      <div className="text-center space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-400/30">
          <Sun className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
          {t('reading.dailyFortune')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
          {isRtl
            ? 'دریافت راهنمایی روزانه شخصی‌سازی‌شده حاصل از هم‌پوشانی نشان ماه تولد، کارت شهودی روز و رنگ‌های هماهنگ با فرکانس شما.'
            : 'Receive a personalized daily synthesis blending your Sun sign transits, daily card drawing, and harmonic colors for conscious presence.'}
        </p>
      </div>

      <div className="mt-8 rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md">
        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                {t('common.name')}
              </label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder={isRtl ? 'مثلاً النا' : 'e.g. Elena'}
                className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                {t('common.zodiacSign')}
              </label>
              <select
                value={zodiacSign}
                onChange={(e) => setZodiacSign(e.target.value)}
                className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
              >
                {ZODIAC_SIGNS.map((s) => (
                  <option key={s.en} value={s.en} className="bg-slate-900">
                    {isRtl ? s.fa : s.en}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              {t('common.birthDate')}
            </label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            id="generate-daily-fortune-btn"
            className="w-full rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 py-3 text-xs font-extrabold text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.25)] hover:from-amber-400 hover:to-amber-500 transition-all cursor-pointer"
          >
            {isRtl ? 'دریافت فال و هم‌ترازی انرژی روز ✨' : "Reveal Today's Celestial Currents ✨"}
          </button>
        </form>
      </div>
    </div>
  );
};
