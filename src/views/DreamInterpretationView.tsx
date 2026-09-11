// Dream Interpretation & Subconscious Symbolism View
import React, { useState } from 'react';
import { UserProfile, ReadingOutput } from '../types';
import { MysticalLoader } from '../components/MysticalLoader';
import { ReadingReveal } from '../components/ReadingReveal';
import { Moon, Sparkles, Compass, Eye, Heart, HelpCircle } from 'lucide-react';
import { useI18n } from '../i18n';

interface DreamInterpretationViewProps {
  user: UserProfile | null;
  onUserUpdated: (user: UserProfile) => void;
  onOpenPricing: () => void;
}

export const DreamInterpretationView: React.FC<DreamInterpretationViewProps> = ({
  user,
  onUserUpdated,
  onOpenPricing
}) => {
  const { t, isRtl, language } = useI18n();
  const [userName, setUserName] = useState(user?.name || '');
  const [dreamDescription, setDreamDescription] = useState('');
  const [dreamEmotions, setDreamEmotions] = useState(isRtl ? 'حیرت، آرامش یا دلهره ملایم' : 'Wonder & Curiosity');
  const [loading, setLoading] = useState(false);
  const [reading, setReading] = useState<ReadingOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dreamDescription.trim()) return;
    setLoading(true);

    try {
      const res = await fetch('/api/readings/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          readingType: 'dream_interpretation',
          locale: language,
          language,
          userName: userName || (isRtl ? 'جوینده نور' : 'Seeker'),
          dreamDescription,
          dreamEmotions,
          question: isRtl
            ? 'این رویا چه کهن‌الگوهای ناخودآگاه، پیام‌های نمادین و سرنخ‌های روانی برای بیداری من به همراه دارد؟'
            : `What subconscious archetypes and psychological themes is this dream reflecting for my waking life?`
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
      console.error('Error generating dream reading:', err);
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
        message={isRtl ? 'رمزگشایی کهن‌الگوها و نمادهای ناخودآگاه رویا' : "Decoding Subconscious Dream Archetypes"}
        subMessage={isRtl ? 'استخراج کلیدهای نمادین، لحن احساسی و تطبیق با بیداری...' : "Extracting symbolic keys, emotional tones & waking parallels..."}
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
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
          <Moon className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
          {t('dream.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
          {isRtl
            ? 'رویاها شعر شبانه ضمیر ناخودآگاه هستند. کشف کهن‌الگوها، نمادهای پنهان و یکپارچگی هیجانی در عالم خواب.'
            : 'Dreams are the nocturnal poetry of the subconscious. Explore the archetypes, hidden anxieties, and emotional integrations behind your dreams.'}
        </p>
      </div>

      <div className="mt-8 rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-8 shadow-2xl backdrop-blur-md">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              {t('common.name')}
            </label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder={isRtl ? 'مثلاً جوینده نور' : 'e.g. Seeker'}
              className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              {isRtl ? 'شرح و صحنه‌های رویا' : 'Describe Your Dream Memory'}
            </label>
            <textarea
              rows={5}
              value={dreamDescription}
              onChange={(e) => setDreamDescription(e.target.value)}
              placeholder={isRtl
                ? 'صحنه‌ها، مناظر و عناصر کلیدی رویا را بنویسید (مانند: آب زلال یا مواج، پرواز بر فراز صخره‌ها، گشودن دری باستانی، خانه‌ای آشنا با اتاق‌های ناشناخته)...'
                : 'Describe the scenes, landscapes, objects (e.g. water, soaring above cliffs, opening an ancient door, a familiar house with unfamiliar rooms)...'}
              required
              className="w-full rounded-2xl border border-violet-800/50 bg-slate-950/80 p-4 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              {isRtl ? 'احساس غالب پس از بیدار شدن' : 'Predominant Emotion Experienced Upon Waking'}
            </label>
            <input
              type="text"
              value={dreamEmotions}
              onChange={(e) => setDreamEmotions(e.target.value)}
              placeholder={isRtl
                ? 'مثلاً آرامش عمیق، حیرت، رهایی و امید، یا اضطرابی ناشناخته...'
                : 'e.g. Awe & relief, quiet anxiety, nostalgic peace, exhilaration'}
              className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            id="decode-dream-btn"
            className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-600 to-amber-500 py-3.5 text-xs font-extrabold text-white shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:from-indigo-400 hover:to-purple-500 transition-all cursor-pointer"
          >
            {isRtl ? 'رمزگشایی نمادها و پیام‌های خواب 🌙' : 'Decode Dream Symbols & Themes 🌙'}
          </button>
        </form>
      </div>
    </div>
  );
};
