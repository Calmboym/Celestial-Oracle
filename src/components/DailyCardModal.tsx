// Free Daily Tarot Card Modal
import React, { useState, useEffect } from 'react';
import { TarotCard } from '../types';
import { TarotCardView } from './TarotCardView';
import { Sparkles, Moon, X, Compass } from 'lucide-react';
import { useI18n } from '../i18n';

interface DailyCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DailyCardModal: React.FC<DailyCardModalProps> = ({ isOpen, onClose }) => {
  const { t, isRtl } = useI18n();
  const [dailyCard, setDailyCard] = useState<TarotCard | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      fetch('/api/daily/card')
        .then((res) => res.json())
        .then((data) => {
          if (data.card) setDailyCard(data.card);
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-lg rounded-3xl border border-amber-500/40 bg-[#0c0e22] p-6 sm:p-8 shadow-2xl text-center">
        <div className="flex items-center justify-between border-b border-violet-800/30 pb-3">
          <div className="flex items-center gap-2">
            <Moon className="h-5 w-5 text-amber-300" />
            <h3 className="text-base font-bold text-slate-100 gold-gradient-text">
              {isRtl ? 'کارت روز تاروت (رایگان)' : 'Card of the Day (Free)'}
            </h3>
          </div>
          <button onClick={onClose} className="rounded-lg bg-slate-900 p-1.5 text-slate-400 hover:text-white cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        {loading ? (
          <div className="py-12 flex flex-col items-center justify-center text-xs text-violet-300">
            <Compass className="h-6 w-6 animate-spin text-amber-400 mb-2" />
            {isRtl ? 'در حال کشیدن راهنمای کهن‌الگوی امروز...' : "Drawing today's archetypal guide..."}
          </div>
        ) : dailyCard ? (
          <div className="mt-6 flex flex-col items-center">
            <TarotCardView card={dailyCard} size="md" />

            <div className={`mt-6 rounded-2xl bg-slate-950/60 p-4 border border-violet-900/40 ${isRtl ? 'text-right' : 'text-left'}`}>
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                {isRtl ? 'تامل و پرسش روزانه' : 'Daily Contemplative Prompt'}
              </h4>
              <p className="mt-1 text-xs text-slate-200 leading-relaxed">
                {isRtl ? (
                  <>
                    در طول تعاملات و امور روزمره، توجه کنید که انرژی نمادین <strong>{dailyCard.name}</strong> چگونه خود را متجلی می‌سازد. اجازه دهید این نماد به عنوان لنگری برای حضور در لحظه و هوشیاری شما عمل کند.
                  </>
                ) : (
                  <>
                    As you navigate today's tasks and conversations, observe where the energy of{' '}
                    <strong>{dailyCard.name}</strong> ({dailyCard.keywords.slice(0, 3).join(', ')}) appears.
                    Allow this symbol to act as a mindful anchor rather than a rigid instruction.
                  </>
                )}
              </p>
            </div>

            <button
              onClick={onClose}
              className="mt-6 rounded-xl bg-violet-900/60 px-6 py-2 text-xs font-bold text-slate-200 hover:bg-violet-800 transition-colors cursor-pointer"
            >
              {isRtl ? 'پذیرش و پیوند با حکمت' : 'Integrate Guidance'}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
};
