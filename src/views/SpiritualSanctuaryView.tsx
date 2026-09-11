// Spiritual Sanctuary & Verified Quranic Verse Reflections
import React, { useState, useEffect } from 'react';
import { SpiritualVerseReference } from '../types';
import { Sparkles, Quote, Heart, Compass, BookOpen, Shield } from 'lucide-react';
import { useI18n } from '../i18n';

const THEMES = [
  { en: 'All', fa: 'همه موضوعات' },
  { en: 'Patience', fa: 'صبر و شکیبایی' },
  { en: 'Peace of Heart', fa: 'آرامش و سکینه قلب' },
  { en: 'Trust (Tawakkul)', fa: 'توکل و واگذاری امور' },
  { en: 'Renewal of Hope', fa: 'امید و گشایش' },
  { en: 'Resilience', fa: 'استقامت و تسلی روح' }
];

export const SpiritualSanctuaryView: React.FC = () => {
  const { t, isRtl } = useI18n();
  const [verses, setVerses] = useState<SpiritualVerseReference[]>([]);
  const [activeVerse, setActiveVerse] = useState<SpiritualVerseReference | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<string>('All');

  useEffect(() => {
    fetch('/api/spiritual/verses')
      .then((res) => res.json())
      .then((data) => {
        if (data.verses) {
          setVerses(data.verses);
          setActiveVerse(data.verses[0]);
        }
      })
      .catch(() => {});
  }, []);

  const filteredVerses =
    selectedTheme === 'All'
      ? verses
      : verses.filter((v) =>
          v.themes.some((th) => th.toLowerCase().includes(selectedTheme.toLowerCase()))
        );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8 animate-in fade-in">
      <div className="text-center space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
          <BookOpen className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
          {t('sanctuary.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          {isRtl
            ? 'فضایی سرشار از سکینه و آرامش قلبی با آیات شریف قرآنی، تعمق در شکیبایی، توکل، انبساط خاطر و گشایش‌های الهی.'
            : 'A serene space for contemplative grounding through verified Quranic verses and reflections on patience, ease, inner peace, and divine trust.'}
        </p>
      </div>

      {/* THEME FILTER PILLS */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {THEMES.map((th) => (
          <button
            key={th.en}
            onClick={() => setSelectedTheme(th.en)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              selectedTheme === th.en
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-900/80 text-slate-300 hover:text-white border border-violet-900/40'
            }`}
          >
            {isRtl ? th.fa : th.en}
          </button>
        ))}
      </div>

      {/* FEATURED VERSE CARD */}
      {activeVerse && (
        <div className="rounded-3xl border-2 border-emerald-500/40 bg-gradient-to-b from-[#0a1a14] via-[#07120e] to-[#040907] p-6 sm:p-10 shadow-2xl text-center space-y-6">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
            <Quote className="h-4 w-4" /> {isRtl ? 'آیه شریف و تأمل باطنی' : 'Sacred Contemplation'}
          </div>

          {/* Arabic Calligraphic Text */}
          <p
            className="font-serif text-2xl sm:text-3xl text-emerald-100 font-bold leading-loose tracking-wide dir-rtl"
            dir="rtl"
          >
            {activeVerse.arabicText}
          </p>

          {/* Transliteration */}
          {activeVerse.transliteration && (
            <p className="text-xs text-emerald-300/80 italic font-mono">
              {activeVerse.transliteration}
            </p>
          )}

          {/* English / Persian Translation */}
          <p className="text-base sm:text-lg font-medium text-slate-100 italic max-w-2xl mx-auto leading-relaxed">
            "{activeVerse.englishTranslation}"
          </p>

          {/* Reflective Context */}
          <div className="rounded-2xl bg-emerald-950/40 p-5 border border-emerald-800/30 text-xs text-slate-300 max-w-2xl mx-auto leading-relaxed text-right">
            <span className="font-bold text-amber-300 block mb-1">
              {isRtl ? 'پیام و تأمل آرامش‌بخش:' : 'Contemplative Reflection:'}
            </span>
            {activeVerse.reflectiveContext}
          </div>

          <div className="border-t border-emerald-900/40 pt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
            <span>
              {isRtl ? `سوره مبارکه ${activeVerse.surahNameArabic}` : `Surah ${activeVerse.surahNameEnglish} (${activeVerse.surahNameArabic})`}
            </span>
            <span>•</span>
            <span>{isRtl ? `آیه ${activeVerse.verseNumber}` : `Verse ${activeVerse.verseNumber}`}</span>
            <span>•</span>
            <span>{isRtl ? 'محورها:' : 'Themes:'} {activeVerse.themes.join(', ')}</span>
          </div>
        </div>
      )}

      {/* VERSE GALLERY */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredVerses.map((v) => (
          <div
            key={v.id}
            onClick={() => setActiveVerse(v)}
            className={`rounded-2xl p-5 cursor-pointer transition-all border ${
              activeVerse?.id === v.id
                ? 'border-emerald-400 bg-emerald-950/30 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                : 'border-violet-900/40 bg-slate-950/60 hover:border-emerald-700/60'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-100">
                {isRtl ? `سوره ${v.surahNameArabic} [آیه ${v.verseNumber}]` : `Surah ${v.surahNameEnglish} [${v.surahNumber}:${v.verseNumber}]`}
              </span>
              <span className="text-xs text-emerald-400 font-serif">{v.surahNameArabic}</span>
            </div>

            <p className="mt-3 text-xs text-slate-300 italic line-clamp-2">
              "{v.englishTranslation}"
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {v.themes.map((th, idx) => (
                <span
                  key={idx}
                  className="rounded bg-emerald-950/60 px-2 py-0.5 text-[9px] text-emerald-300 border border-emerald-800/30"
                >
                  {th}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ETHICAL NOTICE */}
      <div className="rounded-2xl border border-violet-900/30 bg-slate-950/40 p-4 text-[11px] text-slate-400 flex items-start gap-3">
        <Shield className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
        <p>
          <strong>{isRtl ? 'ضمانت اصالت و قداست متون:' : 'Authenticity Assurance:'}</strong>{' '}
          {isRtl
            ? 'تمام آیات قرآنی ارائه شده در بخش پناهگاه معنوی مستقیماً از مصاحف و تفاسیر معتبر تطبیق داده شده‌اند و به هیچ عنوان توسط هوش مصنوعی تولید یا دستکاری نشده‌اند. این بخش صرفاً به عنوان منبع تفکر و آرامش روحی طراحی شده است.'
            : 'All Quranic verses presented in the Spiritual Sanctuary are sourced from verified classical texts with authentic Arabic and translations. They serve as contemplative reflections for peaceful mindfulness and do not represent AI-generated scripture.'}
        </p>
      </div>
    </div>
  );
};
