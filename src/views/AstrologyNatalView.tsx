// Natal Birth Chart & Planetary Placement Engine
import React, { useState } from 'react';
import { UserProfile, ReadingOutput, AstrologyCalculations } from '../types';
import { MysticalLoader } from '../components/MysticalLoader';
import { ReadingReveal } from '../components/ReadingReveal';
import { Compass, Sparkles, Sun, Moon, Flame, Wind, Droplets, Mountain } from 'lucide-react';
import { useI18n } from '../i18n';

interface AstrologyNatalViewProps {
  user: UserProfile | null;
  onUserUpdated: (user: UserProfile) => void;
  onOpenPricing: () => void;
}

export const AstrologyNatalView: React.FC<AstrologyNatalViewProps> = ({
  user,
  onUserUpdated,
  onOpenPricing
}) => {
  const { t, isRtl, language } = useI18n();
  const [userName, setUserName] = useState(user?.name || '');
  const [birthDate, setBirthDate] = useState(user?.birthDate || '1995-06-21');
  const [birthTime, setBirthTime] = useState(user?.birthTime || '14:30');
  const [birthLocation, setBirthLocation] = useState(user?.birthLocation || (isRtl ? 'تهران، ایران' : 'Tehran, Iran / New York, USA'));
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [reading, setReading] = useState<ReadingOutput | null>(null);

  // Pre-calculated live preview
  const [liveCalc, setLiveCalc] = useState<AstrologyCalculations | null>(null);

  const handleCalculatePreview = async () => {
    try {
      const res = await fetch('/api/astrology/natal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ birthDate, birthTime, location: birthLocation, locale: language })
      });
      const data = await res.json();
      if (data.calculations) {
        setLiveCalc(data.calculations);
      }
    } catch (e) {
      console.warn('Calculation error:', e);
    }
  };

  const handleGenerateFullReading = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/readings/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          readingType: 'astrology_natal',
          locale: language,
          language,
          userName: userName || (isRtl ? 'جوینده نور' : 'Seeker'),
          birthDate,
          birthTime,
          birthLocation,
          question: question || (isRtl
            ? 'نقشه زایچه و چارت تولد من چه رسالت روحی، تکامل کارمایی و درس‌های سرنوشت‌سازی را بازگو می‌کند؟'
            : 'What core life purpose and evolutionary lessons does my birth chart illuminate?')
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
      console.error('Error generating natal reading:', err);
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
        message={isRtl ? 'محاسبه تقویم نجومی و سیستم خانه‌های فلکی' : "Computing Astronomical Ephemeris & House Systems"}
        subMessage={isRtl ? 'محاسبه دقیق درجات خورشید، ماه، طالع و توزیع عناصر چهارگانه...' : "Calculating Sun, Moon, Rising degrees & elemental balance..."}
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
          <Compass className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
          {t('astrology.natalTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          {isRtl
            ? 'رمزگشایی از نقشه تولد کیهانی خود. محاسبه دقیق سه‌گانه بنیادین (خورشید، ماه و طالع/رایزینگ) همراه با ۱۰ جایگاه سیاره‌ای و تعادل عناصر اربعه.'
            : 'Unlock your astrological blueprint. Compute your exact Sun, Moon, and Rising sign trinity along with 10 planetary placements and elemental balance.'}
        </p>
      </div>

      <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md">
        <form onSubmit={handleGenerateFullReading} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                {t('common.name')}
              </label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder={isRtl ? 'مثلاً سارا ک.' : 'e.g. Sara K.'}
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

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                {t('common.birthTime')} ({isRtl ? 'جهت تعیین دقیق طالع و خانه‌ها' : 'For Rising Sign / Ascendant'})
              </label>
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                {t('common.birthLocation')} ({isRtl ? 'شهر و کشور' : 'City, Country'})
              </label>
              <input
                type="text"
                value={birthLocation}
                onChange={(e) => setBirthLocation(e.target.value)}
                placeholder={isRtl ? 'مثلاً تهران، ایران' : 'e.g. Tehran, Iran / London, UK'}
                className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              {isRtl ? 'پرسش یا محور مورد نظر در تحلیل زایچه' : 'Specific Life Theme or Inquiry Focus'}
            </label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={isRtl ? 'مثلاً قرارگیری زحل در چارت من چه پیامی برای مسیر شغلی و رسالتم دارد؟' : 'e.g. What does my Saturn placement reveal about my long-term vocation?'}
              className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={handleCalculatePreview}
              className="flex-1 rounded-2xl border border-violet-600/50 bg-violet-950/40 py-3 text-xs font-bold text-violet-200 hover:bg-violet-900/60 transition-colors cursor-pointer"
            >
              {isRtl ? 'محاسبه فوری مختصات سیارات 🔭' : 'Calculate Live Planetary Coordinates 🔭'}
            </button>

            <button
              type="submit"
              id="generate-natal-reading-btn"
              className="flex-1 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-500 py-3 text-xs font-extrabold text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.25)] hover:from-amber-400 hover:to-amber-500 transition-all cursor-pointer"
            >
              {isRtl ? 'سنتز و تفسیر کامل چارت تولد ✨' : 'Synthesize Full Natal Reading ✨'}
            </button>
          </div>
        </form>

        {/* LIVE PREVIEW ASTRONOMICAL DATA CARD */}
        {liveCalc && (
          <div className="mt-8 pt-8 border-t border-violet-900/40 space-y-6 animate-in fade-in">
            {/* The Big 3 Trinity */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-4">
                <Sun className="h-6 w-6 text-amber-300 mx-auto mb-2" />
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                  {isRtl ? 'نشان خورشیدی (هویت مرکزی)' : 'Sun Sign (Core Identity)'}
                </span>
                <span className="text-lg font-extrabold text-amber-300">{liveCalc.sunSign}</span>
              </div>

              <div className="rounded-2xl border border-violet-500/30 bg-violet-950/20 p-4">
                <Moon className="h-6 w-6 text-violet-300 mx-auto mb-2" />
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                  {isRtl ? 'نشان ماه (پناهگاه عاطفی)' : 'Moon Sign (Emotional Sanctuary)'}
                </span>
                <span className="text-lg font-extrabold text-violet-300">{liveCalc.moonSign}</span>
              </div>

              <div className="rounded-2xl border border-indigo-500/30 bg-indigo-950/20 p-4">
                <Compass className="h-6 w-6 text-indigo-300 mx-auto mb-2" />
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                  {isRtl ? 'طالع / رایزینگ (لنز جهان‌بینی)' : 'Ascendant / Rising (Life Lens)'}
                </span>
                <span className="text-lg font-extrabold text-indigo-300">{liveCalc.risingSign}</span>
              </div>
            </div>

            {/* Elemental Balance Bars */}
            <div className="rounded-2xl bg-slate-950/60 p-5 border border-violet-900/40">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-3">
                {isRtl ? 'توزیع تعادل عناصر چهارگانه' : 'Elemental Balance Distribution'}
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <div className="flex justify-between mb-1 text-amber-400">
                    <span className="flex items-center gap-1"><Flame className="h-3.5 w-3.5" /> {isRtl ? 'آتش' : 'Fire'}</span>
                    <span>{liveCalc.elementalBalance.fire}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-amber-500" style={{ width: `${liveCalc.elementalBalance.fire}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1 text-emerald-400">
                    <span className="flex items-center gap-1"><Mountain className="h-3.5 w-3.5" /> {isRtl ? 'خاک' : 'Earth'}</span>
                    <span>{liveCalc.elementalBalance.earth}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${liveCalc.elementalBalance.earth}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1 text-blue-400">
                    <span className="flex items-center gap-1"><Wind className="h-3.5 w-3.5" /> {isRtl ? 'هوا' : 'Air'}</span>
                    <span>{liveCalc.elementalBalance.air}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${liveCalc.elementalBalance.air}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1 text-purple-400">
                    <span className="flex items-center gap-1"><Droplets className="h-3.5 w-3.5" /> {isRtl ? 'آب' : 'Water'}</span>
                    <span>{liveCalc.elementalBalance.water}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full bg-purple-500" style={{ width: `${liveCalc.elementalBalance.water}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Planetary Placements Table */}
            <div className="overflow-x-auto rounded-2xl border border-violet-900/40 bg-slate-950/60 p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-3">
                {isRtl ? 'مختصات سیارات و امضای خانه‌های فلکی' : 'Planetary Coordinates & House Signatures'}
              </h4>
              <table className={`w-full text-xs text-slate-300 ${isRtl ? 'text-right' : 'text-left'}`}>
                <thead>
                  <tr className="border-b border-violet-900/40 text-[10px] uppercase text-slate-500">
                    <th className="pb-2">{isRtl ? 'سیاره' : 'Planet'}</th>
                    <th className="pb-2">{isRtl ? 'نشان' : 'Sign'}</th>
                    <th className="pb-2">{isRtl ? 'درجه' : 'Degree'}</th>
                    <th className="pb-2">{isRtl ? 'خانه' : 'House'}</th>
                    <th className="pb-2">{isRtl ? 'پیام اصلی' : 'Core Theme'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-900/20">
                  {liveCalc.planetaryPositions.map((p, idx) => (
                    <tr key={idx} className="hover:bg-violet-950/30">
                      <td className="py-2 font-semibold text-slate-100">{p.planet}</td>
                      <td className="py-2 text-amber-300">{p.sign}</td>
                      <td className="py-2 text-slate-400">{Math.round(p.degree)}°</td>
                      <td className="py-2 text-violet-300">{isRtl ? `خانه ${p.house}` : `House ${p.house}`}</td>
                      <td className="py-2 text-[11px] text-slate-400">{p.meaning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
