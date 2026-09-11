// Interactive 3D Tarot Card Component with Flip Animation & Detail View
import React, { useState } from 'react';
import { TarotCard } from '../types';
import { Sparkles, RotateCw, Eye, Info } from 'lucide-react';
import { useI18n } from '../i18n';
import { getLocalizedTarotCard, ELEMENT_LOCALIZATION } from '../utils/esotericLocalization';

interface TarotCardViewProps {
  card: TarotCard;
  isReversed?: boolean;
  positionName?: string;
  positionMeaning?: string;
  revealed?: boolean;
  interactive?: boolean;
  onFlip?: () => void;
  size?: 'sm' | 'md' | 'lg';
  locale?: string;
}

export const TarotCardView: React.FC<TarotCardViewProps> = ({
  card,
  isReversed = false,
  positionName,
  positionMeaning,
  revealed = true,
  interactive = true,
  onFlip,
  size = 'md',
  locale
}) => {
  const { t, isRtl, language } = useI18n();
  const activeLocale = locale || language || (isRtl ? 'fa' : 'en');
  const isFa = activeLocale === 'fa';
  const locCard = getLocalizedTarotCard(card, activeLocale);
  const displayName = isFa ? locCard.localizedName : card.name;
  const displayMeaning = isFa
    ? locCard.localizedMeaning
    : (isReversed ? card.reversedMeaning : card.uprightMeaning);
  const displayKeywords = isFa ? locCard.localizedKeywords : card.keywords;

  const [isFlipped, setIsFlipped] = useState(revealed);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const handleClick = () => {
    if (!interactive) return;
    if (!isFlipped) {
      setIsFlipped(true);
      if (onFlip) onFlip();
    } else {
      setShowDetailModal(true);
    }
  };

  // Dimensions based on size
  let cardDim = 'w-36 h-60 sm:w-44 sm:h-72';
  if (size === 'sm') cardDim = 'w-28 h-44 sm:w-32 sm:h-52';
  if (size === 'lg') cardDim = 'w-52 h-84 sm:w-60 sm:h-96';

  return (
    <>
      <div className="flex flex-col items-center">
        {positionName && (
          <div className="mb-2 text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              {positionName}
            </span>
            {positionMeaning && (
              <p className="text-[11px] text-slate-400 max-w-[170px] truncate">
                {positionMeaning}
              </p>
            )}
          </div>
        )}

        <div
          id={`tarot-card-${card.id}`}
          onClick={handleClick}
          className={`perspective-1000 group relative ${cardDim} cursor-pointer select-none transition-transform duration-300 hover:scale-105`}
        >
          <div
            className={`relative h-full w-full rounded-2xl transition-transform duration-700 transform-style-preserve-3d shadow-xl ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* CARD BACK (When Face Down) */}
            <div className="absolute inset-0 backface-hidden flex flex-col items-center justify-center rounded-2xl border-2 border-amber-500/40 bg-gradient-to-br from-[#120e2e] via-[#1a1442] to-[#0d0a21] p-3 shadow-[0_0_20px_rgba(147,51,234,0.3)]">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border border-dashed border-amber-400/30 p-2 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-950/80 border border-amber-400/40 text-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                  <Sparkles className="h-6 w-6 animate-pulse" />
                </div>
                <span className="mt-3 text-xs font-medium uppercase tracking-widest text-amber-200/90">
                  {t('tarotCard.celestialDeck')}
                </span>
                <span className="mt-1 text-[10px] text-violet-300/60">
                  {t('tarotCard.clickToReveal')}
                </span>
              </div>
            </div>

            {/* CARD FRONT (When Revealed) */}
            <div
              className={`absolute inset-0 rotate-y-180 backface-hidden flex flex-col justify-between rounded-2xl border-2 ${
                isReversed ? 'border-violet-500/50' : 'border-amber-400/50'
              } bg-gradient-to-b from-[#18133b] via-[#120f2c] to-[#0a081c] p-3 text-left shadow-[0_0_25px_rgba(245,158,11,0.25)] overflow-hidden`}
            >
              {/* Orientation & Suit Top Header */}
              <div className="flex items-center justify-between border-b border-violet-800/30 pb-1.5">
                <span className="text-[11px] font-bold tracking-wider text-amber-300">
                  {card.number !== undefined ? `${card.number}. ` : ''}{displayName}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${
                    isReversed ? 'bg-violet-900/60 text-violet-300' : 'bg-amber-500/20 text-amber-300'
                  }`}
                >
                  {isReversed ? t('tarotCard.reversed') : t('tarotCard.upright')}
                </span>
              </div>

              {/* Card Center Artwork Visualizer */}
              <div className="relative my-auto flex flex-col items-center justify-center rounded-xl bg-slate-950/60 border border-violet-900/40 p-3 text-center min-h-[110px]">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-violet-900/80 to-purple-800/60 text-amber-300 shadow-inner ${
                    isReversed ? 'rotate-180' : ''
                  }`}
                >
                  <span className="text-2xl">{card.arcana === 'major' ? '🔮' : '✨'}</span>
                </div>
                <p className="mt-2 text-[11px] font-medium text-slate-200 line-clamp-2 text-center">
                  {displayMeaning}
                </p>
              </div>

              {/* Card Bottom Keywords */}
              <div className="border-t border-violet-800/30 pt-1.5 flex flex-wrap gap-1 items-center">
                {displayKeywords.slice(0, 2).map((kw, i) => (
                  <span
                    key={i}
                    className="rounded bg-violet-950/70 border border-violet-800/30 px-1.5 py-0.5 text-[9px] text-slate-300"
                  >
                    {kw}
                  </span>
                ))}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowDetailModal(true);
                  }}
                  className={`${isRtl ? 'mr-auto' : 'ml-auto'} text-violet-400 hover:text-amber-300 p-1`}
                  title={t('tarotCard.cardDetails')}
                  aria-label={t('tarotCard.cardDetails')}
                >
                  <Info className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Detail Modal */}
      {showDetailModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-lg rounded-2xl border border-amber-500/40 bg-[#0e1124] p-6 shadow-2xl text-slate-200">
            <div className="flex items-start justify-between border-b border-violet-800/30 pb-3">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                  {card.arcana === 'major'
                    ? t('tarotCard.majorArcana')
                    : t('tarotCard.minorArcanaSuit', { suit: card.suit || '' })}
                </span>
                <h3 className="text-xl font-bold text-slate-100 mt-0.5">{displayName}</h3>
              </div>
              <button
                onClick={() => setShowDetailModal(false)}
                className="rounded-lg bg-slate-900 p-1.5 text-slate-400 hover:text-white"
                aria-label={t('tarotCard.closeCard')}
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm text-slate-300">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  {t('tarotCard.symbolicDescription')}
                </p>
                <p className="mt-1 text-slate-300 leading-relaxed">{isFa ? locCard.localizedDescription : card.description}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl border border-amber-500/20 bg-amber-950/20 p-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    ☀️ {t('tarotCard.uprightMeaning')}
                  </span>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">{isFa ? locCard.localizedMeaning : card.uprightMeaning}</p>
                </div>
                <div className="rounded-xl border border-violet-500/20 bg-violet-950/20 p-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-violet-300">
                    🌙 {t('tarotCard.reversedMeaning')}
                  </span>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">{isFa ? `جنبه سایه: ${locCard.localizedMeaning}` : card.reversedMeaning}</p>
                </div>
              </div>

              {card.element && (
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
                  <span>
                    <strong className="text-slate-300">{t('tarotCard.element')}:</strong>{' '}
                    {isFa && ELEMENT_LOCALIZATION[card.element as keyof typeof ELEMENT_LOCALIZATION]
                      ? ELEMENT_LOCALIZATION[card.element as keyof typeof ELEMENT_LOCALIZATION].fa
                      : card.element}
                  </span>
                  {card.astrology && (
                    <span>
                      <strong className="text-slate-300">{t('tarotCard.astrologicalCorrespondence')}:</strong> {card.astrology}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowDetailModal(false)}
                className="rounded-xl bg-violet-900/60 px-5 py-2 text-xs font-semibold text-slate-200 hover:bg-violet-800"
              >
                {t('tarotCard.closeCard')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

