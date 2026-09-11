// Complete 78-Card Tarot Encyclopedia & Meanings Guide
import React, { useState, useEffect } from 'react';
import { TarotCard } from '../types';
import { TarotCardView } from '../components/TarotCardView';
import { BookOpen, Search, Sparkles, Layers, Shield } from 'lucide-react';
import { useI18n } from '../i18n';

const SUITS = [
  { id: 'all', en: 'All', fa: 'همه کارت‌ها' },
  { id: 'major', en: 'Major Arcana', fa: 'آرکانای اعظم (۲۲ کارت)' },
  { id: 'wands', en: 'Wands (Fire)', fa: 'چوب‌دست (آتش)' },
  { id: 'cups', en: 'Cups (Water)', fa: 'جام‌ها (آب)' },
  { id: 'swords', en: 'Swords (Air)', fa: 'شمشیرها (هوا)' },
  { id: 'pentacles', en: 'Pentacles (Earth)', fa: 'سکه‌ها / پنج‌پر (خاک)' }
];

export const TarotEncyclopediaView: React.FC = () => {
  const { t, isRtl } = useI18n();
  const [cards, setCards] = useState<TarotCard[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSuit, setSelectedSuit] = useState<string>('all');
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);

  useEffect(() => {
    fetch('/api/tarot/deck')
      .then((res) => res.json())
      .then((data) => {
        if (data.deck) {
          setCards(data.deck);
        }
      })
      .catch(() => {});
  }, []);

  const filteredCards = cards.filter((c) => {
    const matchesSuit = selectedSuit === 'all' || c.suit === selectedSuit;
    const matchesQuery =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase())) ||
      c.element.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSuit && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8 animate-in fade-in">
      <div className="text-center space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-900/60 text-amber-300 border border-violet-700/50">
          <Layers className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
          {t('tarot.encyclopediaTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          {isRtl
            ? 'دانشنامه مرجع و جامع ۷۸ کارت تاروت (۲۲ آرکانای اعظم و ۵۶ آرکانای اصغر) با تفاسیر مستقیم، برعکس، کلیدواژه‌های کهن‌الگو و تناظرات نجومی.'
            : 'Comprehensive guide to the 22 Major Arcana and 56 Minor Arcana cards, including upright keywords, reversed dimensions, and astrological correspondences.'}
        </p>
      </div>

      {/* SEARCH & FILTERS */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-violet-900/40 bg-slate-950/60 p-4">
        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className={`absolute ${isRtl ? 'right-3.5' : 'left-3.5'} top-3 h-4 w-4 text-slate-500`} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isRtl ? 'جستجوی کارت با نام، کلیدواژه یا نماد...' : 'Search card by name or keyword...'}
            className={`w-full rounded-xl border border-violet-800/50 bg-[#0e1124] ${isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none`}
          />
        </div>

        {/* Suit Tabs */}
        <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
          {SUITS.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedSuit(s.id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                selectedSuit === s.id
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-violet-900/30'
              }`}
            >
              {isRtl ? s.fa : s.en}
            </button>
          ))}
        </div>
      </div>

      {/* CARDS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredCards.map((c) => (
          <div
            key={c.id}
            onClick={() => setSelectedCard(c)}
            className="rounded-2xl border border-violet-900/40 bg-[#0e1124]/90 p-3 text-center cursor-pointer hover:border-amber-400 hover:scale-105 transition-all shadow-lg flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] uppercase font-bold text-amber-400/80 block truncate">
                {c.suit}
              </span>
              <div className="my-2 h-28 w-full rounded-xl bg-slate-950/80 border border-violet-800/30 flex items-center justify-center p-2">
                <span className="text-3xl">
                  {c.suit === 'major' ? '🔮' : c.suit === 'wands' ? '🪄' : c.suit === 'cups' ? '🏆' : c.suit === 'swords' ? '⚔️' : '🪙'}
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-100 truncate">{c.name}</h4>
            </div>

            <div className="mt-2 flex flex-wrap justify-center gap-1">
              {c.keywords.slice(0, 2).map((k, idx) => (
                <span key={idx} className="rounded bg-violet-950 px-1.5 py-0.5 text-[8px] text-violet-300">
                  {k}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* DETAILED CARD MODAL */}
      {selectedCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-amber-400/50 bg-[#0e1124] p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-start justify-between border-b border-violet-900/40 pb-4">
              <div>
                <span className="rounded-full bg-violet-950 px-3 py-0.5 text-[10px] font-bold uppercase text-amber-300 border border-violet-800/40">
                  {selectedCard.suit} Arcana • {isRtl ? 'عنصر:' : 'Element:'} {selectedCard.element}
                </span>
                <h3 className="mt-2 text-2xl font-extrabold text-slate-100 gold-gradient-text">
                  {selectedCard.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedCard(null)}
                className="rounded-full bg-slate-800 p-2 text-slate-400 hover:text-slate-100 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4 space-y-2">
                <span className="font-bold uppercase tracking-wider text-emerald-300 block">
                  {isRtl ? '☀️ مفهوم در حالت مستقیم' : '☀️ Upright Meanings'}
                </span>
                <p className="text-slate-200 leading-relaxed">{selectedCard.uprightMeaning}</p>
                <div className="flex flex-wrap gap-1 pt-2">
                  {selectedCard.keywords.map((k, i) => (
                    <span key={i} className="rounded bg-emerald-950 px-2 py-0.5 text-[10px] text-emerald-300">
                      {k}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-rose-500/30 bg-rose-950/20 p-4 space-y-2">
                <span className="font-bold uppercase tracking-wider text-rose-300 block">
                  {isRtl ? '🌙 مفهوم در حالت برعکس (سایه / درون‌ریزی)' : '🌙 Reversed (Shadow / Internal) Meanings'}
                </span>
                <p className="text-slate-200 leading-relaxed">{selectedCard.reversedMeaning}</p>
                <div className="flex flex-wrap gap-1 pt-2">
                  {selectedCard.reversedKeywords.map((k, i) => (
                    <span key={i} className="rounded bg-rose-950 px-2 py-0.5 text-[10px] text-rose-300">
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-950/60 p-4 border border-violet-900/40 text-xs text-slate-300 flex items-center justify-between">
              <span>
                {isRtl ? 'تناظر نجومی و فلکی:' : 'Astrological Association:'}{' '}
                <strong>{selectedCard.astrologyAssociation || (isRtl ? 'کهن‌الگوی جهانی' : 'Universal Archetype')}</strong>
              </span>
              <span>
                {isRtl ? 'شماره نماد:' : 'Harmonic Number:'}{' '}
                <strong>#{selectedCard.number}</strong>
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
