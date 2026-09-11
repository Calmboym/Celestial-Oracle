// Interactive Mystical Loading Animation with Constellation Wheel & Moon Cycles
import React, { useState, useEffect } from 'react';
import { Sparkles, Moon, Sun, Compass } from 'lucide-react';
import { useI18n } from '../i18n';

interface MysticalLoaderProps {
  message?: string;
  subMessage?: string;
}

const CYCLIC_MESSAGES_EN = [
  'Aligning celestial coordinates...',
  'Interpreting the symbolic patterns...',
  'Synthesizing Tarot archetypes & planetary houses...',
  'Weaving numerological resonances...',
  'Harmonizing reflective guidance for your inquiry...'
];

const CYCLIC_MESSAGES_FA = [
  'تنظیم مختصات و زیج کیهانی...',
  'رمزگشایی کهن‌الگوها و نشانه‌ها...',
  'ترکیب نمادهای تاروت و بیوت فلکی...',
  'محاسبه ارتعاشات فیثاغورثی و ابجد...',
  'تدوین پیام شهودی و حکمت معنوی...'
];

export const MysticalLoader: React.FC<MysticalLoaderProps> = ({
  message,
  subMessage
}) => {
  const { t, isRtl } = useI18n();
  const [msgIndex, setMsgIndex] = useState(0);

  const cyclicMessages = isRtl ? CYCLIC_MESSAGES_FA : CYCLIC_MESSAGES_EN;
  const defaultMessage = message || (isRtl ? 'در حال مشورت با حکمت کیهانی سلستیک' : 'Consulting the Celestial Oracle');

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % cyclicMessages.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [cyclicMessages.length]);

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center min-h-[380px]">
      {/* Mystical Orbit Container */}
      <div className="relative flex h-48 w-48 items-center justify-center">
        {/* Outer Rotating Astrolabe Ring */}
        <div className="absolute inset-0 animate-[spin_16s_linear_infinite] rounded-full border border-violet-500/20 border-t-amber-400/60 border-r-purple-500/40" />

        {/* Middle Counter-Rotating Celestial Ring */}
        <div className="absolute inset-3 animate-[spin_10s_linear_infinite_reverse] rounded-full border border-dashed border-amber-400/30" />

        {/* Inner Pulsing Constellation Ring */}
        <div className="absolute inset-8 animate-ping rounded-full bg-violet-600/10" />

        {/* Center Glowing Mystical Core */}
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-violet-900/80 via-purple-950/90 to-slate-950 p-4 shadow-[0_0_35px_rgba(168,85,247,0.35)] border border-amber-300/40">
          <Sparkles className="h-10 w-10 text-amber-300 animate-pulse" />
        </div>

        {/* Orbiting Moon & Sun Satellites */}
        <div className="absolute inset-0 animate-[spin_8s_linear_infinite]">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-slate-950 shadow-[0_0_12px_#fbbf24]">
            <Sun className="h-3.5 w-3.5" />
          </div>
        </div>

        <div className="absolute inset-0 animate-[spin_12s_linear_infinite_reverse]">
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex h-6 w-6 items-center justify-center rounded-full bg-violet-400 text-slate-950 shadow-[0_0_12px_#c084fc]">
            <Moon className="h-3.5 w-3.5" />
          </div>
        </div>
      </div>

      {/* Narrative Progress Messages */}
      <h3 className="mt-8 text-xl font-medium tracking-wide text-slate-100 gold-gradient-text">
        {defaultMessage}
      </h3>
      <p className="mt-2 text-sm text-violet-300/90 transition-opacity duration-500 h-6 flex items-center justify-center gap-2">
        <Compass className="h-4 w-4 animate-spin text-amber-400 shrink-0" />
        <span>{subMessage || cyclicMessages[msgIndex]}</span>
      </p>
    </div>
  );
};
