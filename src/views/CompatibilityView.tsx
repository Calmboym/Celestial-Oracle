// Zodiac & Elemental Compatibility Engine
import React, { useState, useEffect } from 'react';
import { Sparkles, Heart, Zap, Compass, ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n';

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

export const CompatibilityView: React.FC = () => {
  const { t, isRtl } = useI18n();
  const [signA, setSignA] = useState('Cancer');
  const [signB, setSignB] = useState('Scorpio');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const calculateCompatibility = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/astrology/compatibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ signA, signB })
      });
      const data = await res.json();
      if (data.compatibility) {
        setResult(data.compatibility);
      }
    } catch (e) {
      console.warn('Compatibility calc error:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    calculateCompatibility();
  }, [signA, signB]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8 animate-in fade-in">
      <div className="text-center space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-pink-500/20 to-purple-500/20 text-rose-300 border border-pink-500/30">
          <Heart className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
          {t('astrology.compatibilityTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
          {isRtl
            ? 'سنجش کیمیای طبیعی انرژی، هماهنگی عناصر اربعه و درس‌های تعالی میان دو نشان برج فلکی.'
            : 'Examine the natural energetic alchemy, elemental harmony, and growth lessons between any two zodiac archetypes.'}
        </p>
      </div>

      <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-2">
              {isRtl ? 'نشان اول (نشان شما)' : 'First Zodiac Sign (Your Sign)'}
            </label>
            <select
              value={signA}
              onChange={(e) => setSignA(e.target.value)}
              className="w-full rounded-2xl border border-violet-800/60 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 font-semibold focus:border-amber-400 focus:outline-none"
            >
              {ZODIAC_SIGNS.map((s) => (
                <option key={s.en} value={s.en} className="bg-slate-900">
                  {isRtl ? s.fa : s.en}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-rose-300 mb-2">
              {isRtl ? 'نشان دوم (همراه / دوست)' : 'Second Zodiac Sign (Partner / Friend)'}
            </label>
            <select
              value={signB}
              onChange={(e) => setSignB(e.target.value)}
              className="w-full rounded-2xl border border-violet-800/60 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 font-semibold focus:border-rose-400 focus:outline-none"
            >
              {ZODIAC_SIGNS.map((s) => (
                <option key={s.en} value={s.en} className="bg-slate-900">
                  {isRtl ? s.fa : s.en}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* RESULTS SHOWCASE */}
        {result && (
          <div className="mt-8 pt-8 border-t border-violet-900/40 space-y-6 animate-in fade-in">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-violet-950/50 via-purple-950/40 to-pink-950/40 p-6 border border-violet-800/40">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  {isRtl ? 'پویایی انرژی مشترک' : 'Energetic Dynamic'}
                </span>
                <h3 className="text-xl font-bold text-slate-100 mt-1">
                  {result.signA} & {result.signB}: {result.dynamic}
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  {isRtl ? 'پیوند عنصری:' : 'Elemental Bond:'} <strong>{result.sharedElements}</strong>
                </p>
              </div>

              <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-950/80 p-4 border border-amber-400/40 min-w-[120px]">
                <span className="text-[10px] uppercase font-bold text-slate-400">
                  {isRtl ? 'شاخص هماهنگی' : 'Harmony Index'}
                </span>
                <span className="text-3xl font-black text-amber-300">{result.score}%</span>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-950/60 p-5 border border-violet-900/40">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
                {isRtl ? '🗝️ توصیه باطنی برای پرورش تعادل و هم‌افزایی' : '🗝️ Soul Advice for Cultivating Balance'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {result.advice}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
