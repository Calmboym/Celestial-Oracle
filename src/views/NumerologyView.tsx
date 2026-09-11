// Numerology & Name Vibration Calculation View
import React, { useState } from 'react';
import { UserProfile, ReadingOutput, NumerologyCalculations } from '../types';
import { MysticalLoader } from '../components/MysticalLoader';
import { ReadingReveal } from '../components/ReadingReveal';
import { Sparkles, Hash, Flame, Heart, Compass, Check } from 'lucide-react';
import { useI18n } from '../i18n';

interface NumerologyViewProps {
  user: UserProfile | null;
  onUserUpdated: (user: UserProfile) => void;
  onOpenPricing: () => void;
}

export const NumerologyView: React.FC<NumerologyViewProps> = ({
  user,
  onUserUpdated,
  onOpenPricing
}) => {
  const { t, isRtl, language } = useI18n();
  const [fullName, setFullName] = useState(user?.name || '');
  const [birthDate, setBirthDate] = useState(user?.birthDate || '1995-06-21');
  const [motherName, setMotherName] = useState(user?.motherName || '');
  const [liveCalc, setLiveCalc] = useState<NumerologyCalculations | null>(null);
  const [loading, setLoading] = useState(false);
  const [reading, setReading] = useState<ReadingOutput | null>(null);

  const handleCalculate = async () => {
    try {
      const res = await fetch('/api/numerology/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ birthDate, fullName, motherName })
      });
      const data = await res.json();
      if (data.calculations) {
        setLiveCalc(data.calculations);
      }
    } catch (e) {
      console.warn('Numerology calc error:', e);
    }
  };

  const handleGenerateFull = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/readings/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          readingType: 'numerology',
          locale: language,
          language,
          userName: fullName || (isRtl ? 'جوینده نور' : 'Seeker'),
          birthDate,
          motherName,
          question: isRtl
            ? 'اعداد مسیر زندگی، تجلی تقدیر و ارتعاش نام مادر چه هندسه مقدسی برای نقشه روح من آشکار می‌سازند؟'
            : `What do my Life Path, Expression, and Mother's Name vibrations reveal about my soul blueprint?`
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
      console.error('Error generating numerology reading:', err);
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
        message={isRtl ? 'محاسبه ماتریس‌های علم‌الاعداد و ارتعاش اسامی' : "Computing Pythagorean Numerology Matrices"}
        subMessage={isRtl ? 'محاسبه فرکانس حروف، اعداد سرنوشت، کدهای اصلی و ریشه اجدادی...' : "Summing letter frequencies, Master Numbers & ancestral root..."}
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
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8 animate-in fade-in">
      <div className="text-center space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-900/60 text-amber-300 border border-violet-700/50">
          <Hash className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
          {t('numerology.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          {isRtl
            ? 'اعداد، هندسه کیفی روح هستند. محاسبه عدد مسیر زندگی، عدد تجلی سرنوشت، اشتیاق روح و ارتعاش محافظتی نام مادر با ابجد و علم‌الاعداد فیثاغورثی.'
            : 'Numbers are the qualitative geometry of the soul. Calculate your Life Path, Expression, Soul Urge, and maternal heritage vibration.'}
        </p>
      </div>

      <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md">
        <form onSubmit={handleGenerateFull} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                {isRtl ? 'نام کامل شناسنامه‌ای (تبدیل حروف به ارتعاش اعداد)' : 'Full Birth Name (Letters converted to numbers)'}
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={isRtl ? 'مثلاً مریم سادات تقوی' : 'e.g. Katherine Grace Vance'}
                className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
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
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1.5">
              {isRtl ? 'نام مادر (ارتعاش باطنی و ریشه اجدادی محافظ)' : "Mother's First Name (Optional Symbolic Heritage Vibration)"}
            </label>
            <input
              type="text"
              value={motherName}
              onChange={(e) => setMotherName(e.target.value)}
              placeholder={isRtl ? 'مثلاً زهرا / مریم (جهت محاسبه ارتعاش میراث مادری)' : 'e.g. Maryam / Elena (Calculates maternal ancestral resonance)'}
              className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
            <span className="mt-1 text-[11px] text-slate-400 block">
              {isRtl
                ? 'در سنت‌های کهن علم‌الاعداد و حروف، ارتعاش نام مادر بیانگر بنیان‌های پنهان، لنگرگاه روانی و سپر حمایتی سرنوشت است.'
                : 'In traditional cultural numerology, maternal name vibrations reflect the root foundation and protective energetic heritage.'}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={handleCalculate}
              className="flex-1 rounded-2xl border border-violet-600/50 bg-violet-950/40 py-3 text-xs font-bold text-violet-200 hover:bg-violet-900/60 transition-colors cursor-pointer"
            >
              {isRtl ? 'محاسبه فوری ماتریس اعداد 🔢' : 'Calculate Live Numbers 🔢'}
            </button>

            <button
              type="submit"
              id="generate-numerology-reading-btn"
              className="flex-1 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 py-3 text-xs font-extrabold text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.25)] hover:from-amber-400 hover:to-amber-500 transition-all cursor-pointer"
            >
              {isRtl ? 'سنتز و تفسیر کامل علم‌الاعداد ✨' : 'Synthesize Complete Numerology Reading ✨'}
            </button>
          </div>
        </form>

        {/* LIVE NUMBERS SHOWCASE */}
        {liveCalc && (
          <div className="mt-8 pt-8 border-t border-violet-900/40 space-y-6 animate-in fade-in">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="rounded-2xl border border-amber-500/40 bg-amber-950/20 p-4 shadow-inner">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  {isRtl ? 'عدد مسیر زندگی' : 'Life Path Number'}
                </span>
                <span className="text-3xl font-black text-amber-300 mt-1 block">
                  {liveCalc.lifePathNumber}
                </span>
              </div>

              <div className="rounded-2xl border border-violet-500/40 bg-violet-950/20 p-4 shadow-inner">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  {isRtl ? 'عدد تجلی سرنوشت' : 'Expression Number'}
                </span>
                <span className="text-3xl font-black text-violet-300 mt-1 block">
                  {liveCalc.expressionNumber}
                </span>
              </div>

              <div className="rounded-2xl border border-rose-500/40 bg-rose-950/20 p-4 shadow-inner">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  {isRtl ? 'عدد اشتیاق روح' : 'Soul Urge (Vowels)'}
                </span>
                <span className="text-3xl font-black text-rose-300 mt-1 block">
                  {liveCalc.soulUrgeNumber}
                </span>
              </div>

              <div className="rounded-2xl border border-indigo-500/40 bg-indigo-950/20 p-4 shadow-inner">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  {isRtl ? 'عدد شخصیت بیرونی' : 'Personality Number'}
                </span>
                <span className="text-3xl font-black text-indigo-300 mt-1 block">
                  {liveCalc.personalityNumber}
                </span>
              </div>
            </div>

            {/* Explanations */}
            <div className="rounded-2xl bg-slate-950/60 p-5 border border-violet-900/40 space-y-3 text-xs text-slate-300">
              <div>
                <strong className="text-amber-300">{isRtl ? `مسیر زندگی ${liveCalc.lifePathNumber}:` : `Life Path ${liveCalc.lifePathNumber}:`}</strong>{' '}
                {liveCalc.interpretations.lifePath}
              </div>
              <div>
                <strong className="text-violet-300">{isRtl ? `تجلی سرنوشت ${liveCalc.expressionNumber}:` : `Destiny Expression ${liveCalc.expressionNumber}:`}</strong>{' '}
                {liveCalc.interpretations.expression}
              </div>
              {liveCalc.interpretations.motherNameSignificance && (
                <div className="rounded-xl bg-purple-950/30 p-3 border border-purple-800/30 text-purple-200">
                  <strong className="text-amber-300">{isRtl ? 'ارتعاش و رزونانس نام مادر:' : 'Maternal Heritage Vibration:'}</strong>{' '}
                  {liveCalc.interpretations.motherNameSignificance}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
