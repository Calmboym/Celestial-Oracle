// Love, Partnership & Emotional Resonance Reading View
import React, { useState } from 'react';
import { UserProfile, ReadingOutput } from '../types';
import { MysticalLoader } from '../components/MysticalLoader';
import { ReadingReveal } from '../components/ReadingReveal';
import { Heart, Sparkles, Flame, Compass } from 'lucide-react';
import { useI18n } from '../i18n';

interface LoveReadingViewProps {
  user: UserProfile | null;
  onUserUpdated: (user: UserProfile) => void;
  onOpenPricing: () => void;
}

const ZODIAC_LIST = [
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

const STATUS_LIST = [
  { en: 'Single & Seeking Clarity', fa: 'مجرد و در جستجوی روشنایی مسیر' },
  { en: 'Deepening an Existing Bond', fa: 'در رابطه‌ای برای تعمیق پیوند قلبی' },
  { en: 'Navigating Uncertainty or Space', fa: 'گذر از دوران تردید، فاصله یا سوءتفاهم' },
  { en: 'Long-Distance Connection', fa: 'ارتباط و پیوند از راه دور' },
  { en: 'Married / Life Partners', fa: 'همسران / همراهان پایدار زندگی' },
  { en: 'Healing After Separation / Closure', fa: 'دوران التیام، رهایی و عبور از جدایی' }
];

export const LoveReadingView: React.FC<LoveReadingViewProps> = ({
  user,
  onUserUpdated,
  onOpenPricing
}) => {
  const { t, isRtl, language } = useI18n();
  const [userName, setUserName] = useState(user?.name || '');
  const [userZodiac, setUserZodiac] = useState(user?.zodiacSign || 'Cancer');
  const [partnerName, setPartnerName] = useState('');
  const [partnerZodiac, setPartnerZodiac] = useState('Scorpio');
  const [relationshipStatus, setRelationshipStatus] = useState(STATUS_LIST[0].en);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);
  const [reading, setReading] = useState<ReadingOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/readings/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          readingType: 'love_reading',
          locale: language,
          language,
          userName: userName || (isRtl ? 'جوینده نور' : 'Seeker'),
          zodiacSign: userZodiac,
          partnerName: partnerName || (isRtl ? 'همدل / آینه روحی' : 'Beloved / Mirror'),
          partnerZodiac,
          relationshipStatus,
          question: question || (isRtl
            ? `چه پیوندهای عاطفی، موانع پنهان و مسیرهای هم‌دلی میان ${userName || 'من'} و ${partnerName || 'همراه من'} در جریان است؟`
            : `What emotional and spiritual dynamics are unfolding between ${userName || 'me'} and ${partnerName || 'my connection'}?`),
          tarotSpreadType: 'love_spread'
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
      console.error('Error generating love reading:', err);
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
        message={isRtl ? 'هماهنگ‌سازی جریان‌های عنصری و پیوند عاطفی' : "Harmonizing Relational & Elemental Currents"}
        subMessage={isRtl ? `ارزیابی رزونانس ${userZodiac} و ${partnerZodiac} و کشیدن کارت‌های قلب مقدس...` : `Evaluating ${userZodiac} & ${partnerZodiac} resonance and drawing sacred heart cards...`}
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
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-500/20 text-rose-300 border border-rose-400/30">
          <Heart className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
          {t('reading.loveReading')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
          {isRtl
            ? 'بررسی لایه‌های زیرین احساسات، نیازهای ناگفته و دوراهی‌های پیش‌رو میان دو روح با نگاهی همدلانه و ژرف.'
            : 'Examine the emotional undercurrents, unspoken needs, and potential crossroads between two souls with deep empathetic guidance.'}
        </p>
      </div>

      <div className="mt-8 rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* SEEKER SECTION */}
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300 block mb-3">
              {isRtl ? 'لنگر انرژی شما' : 'Your Energetic Anchor'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">{t('common.name')}</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder={isRtl ? 'مثلاً لیلا' : 'e.g. Layla'}
                  className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">{t('common.zodiacSign')}</label>
                <select
                  value={userZodiac}
                  onChange={(e) => setUserZodiac(e.target.value)}
                  className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                >
                  {ZODIAC_LIST.map((z) => (
                    <option key={z.en} value={z.en} className="bg-slate-900">
                      {isRtl ? z.fa : z.en}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* PARTNER SECTION */}
          <div className="pt-4 border-t border-violet-900/30">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-300 block mb-3">
              {isRtl ? 'همراه یا پویایی آینه روحی' : 'Partner or Mirror Dynamic'}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  {isRtl ? 'نام طرف مقابل (اختیاری)' : 'Partner Name (Optional)'}
                </label>
                <input
                  type="text"
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  placeholder={isRtl ? 'مثلاً دارا' : 'e.g. Darien'}
                  className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  {isRtl ? 'نشان ماه تولد طرف مقابل' : "Partner's Zodiac Sign"}
                </label>
                <select
                  value={partnerZodiac}
                  onChange={(e) => setPartnerZodiac(e.target.value)}
                  className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                >
                  {ZODIAC_LIST.map((z) => (
                    <option key={z.en} value={z.en} className="bg-slate-900">
                      {isRtl ? z.fa : z.en}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* STATUS & QUESTION */}
          <div className="pt-4 border-t border-violet-900/30 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                {isRtl ? 'فصل کنونی ارتباط عاطفی' : 'Current Relationship Chapter'}
              </label>
              <select
                value={relationshipStatus}
                onChange={(e) => setRelationshipStatus(e.target.value)}
                className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
              >
                {STATUS_LIST.map((st) => (
                  <option key={st.en} value={st.en} className="bg-slate-900">
                    {isRtl ? st.fa : st.en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                {isRtl ? 'چه پرسشی در اعماق قلب شماست؟' : 'What question lies in your heart?'}
              </label>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={isRtl ? 'مثلاً پل التیام و تفاهم میان ما چگونه ساخته می‌شود؟' : 'e.g. What is the bridge needed to heal our recent distance?'}
                className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            id="generate-love-reading-btn"
            className="w-full rounded-2xl bg-gradient-to-r from-rose-500 via-pink-600 to-amber-500 py-3.5 text-xs font-extrabold text-white shadow-[0_0_25px_rgba(244,63,94,0.3)] hover:from-rose-400 hover:to-pink-500 transition-all cursor-pointer"
          >
            {isRtl ? 'گشایش پیام و هدایت قلب مقدس 💖' : 'Reveal Sacred Heart Guidance 💖'}
          </button>
        </form>
      </div>
    </div>
  );
};
