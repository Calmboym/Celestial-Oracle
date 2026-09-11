// Share Card Generator Modal with Celestial Watermark
import React, { useState } from 'react';
import { ReadingOutput } from '../types';
import { Sparkles, Copy, Check, X, Moon } from 'lucide-react';
import { useI18n } from '../i18n';

interface ShareCardModalProps {
  reading: ReadingOutput;
  isOpen: boolean;
  onClose: () => void;
}

export const ShareCardModal: React.FC<ShareCardModalProps> = ({ reading, isOpen, onClose }) => {
  const { t, isRtl } = useI18n();
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const readingLocale = reading.locale || (isRtl ? 'fa' : 'en');
  const isReadingFa = readingLocale === 'fa' || /[\u0600-\u06FF]/.test(reading.title || '');
  const readingDir = isReadingFa ? 'rtl' : 'ltr';
  const readingFontClass = isReadingFa ? 'font-persian' : '';

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-md rounded-3xl border border-amber-500/40 bg-[#0c0e22] p-6 shadow-2xl text-slate-200">
        <div className="flex items-center justify-between border-b border-violet-800/30 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-300" />
            <h3 className="text-sm font-bold text-slate-100">{t('shareModal.shareTitle')}</h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-900 p-1 text-slate-400 hover:text-white"
            aria-label={t('common.close')}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Visual Shareable Card Preview */}
        <div
          dir={readingDir}
          className={`mt-4 rounded-2xl border border-violet-600/40 bg-gradient-to-b from-[#18133b] via-[#120f2c] to-[#0a081c] p-5 shadow-inner text-center ${readingFontClass}`}
        >
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40">
            <Moon className="h-5 w-5" />
          </div>

          <h4 className="mt-3 text-base font-bold text-slate-100 gold-gradient-text">
            {reading.title}
          </h4>

          <p className="mt-2 text-xs text-slate-300 italic line-clamp-3 leading-relaxed">
            "{reading.summary}"
          </p>

          {reading.symbols && (
            <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-950/60 p-2.5 text-[11px] text-slate-300 border border-violet-900/40">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 block">
                  {t('shareModal.guidingSymbol')}
                </span>
                <span className="font-semibold text-amber-300 truncate block">
                  {reading.symbols.symbol}
                </span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 block">
                  {t('shareModal.luckyHarmony')}
                </span>
                <span className="font-semibold text-violet-300 truncate block" dir="ltr">
                  #{reading.symbols.number} • {reading.symbols.color}
                </span>
              </div>
            </div>
          )}

          <div className="mt-4 border-t border-violet-900/30 pt-2 flex items-center justify-between text-[10px] text-slate-400">
            <span>{t('shareModal.celestialOracleWatermark')}</span>
            <span>{t('shareModal.subWatermark')}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2">
          <button
            onClick={handleCopyLink}
            className="flex items-center justify-center gap-2 rounded-xl bg-amber-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-colors"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? t('shareModal.copiedBtn') : t('shareModal.copyLinkBtn')}
          </button>
        </div>
      </div>
    </div>
  );
};
