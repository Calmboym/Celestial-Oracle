// AdSense & Display Advertising Component with Route & Consent Rules
import React, { useEffect, useState } from 'react';
import { AdPlacement, AdSettings } from '../types';
import { Sparkles, Info } from 'lucide-react';

interface AdSlotProps {
  placement: AdPlacement;
  pageType?: string;
  className?: string;
  hasAdFree?: boolean;
  onExplorePremium?: () => void;
}

export const AdSlot: React.FC<AdSlotProps> = ({
  placement,
  pageType = 'content',
  className = '',
  hasAdFree = false,
  onExplorePremium
}) => {
  const [adConfig, setAdConfig] = useState<AdSettings | null>(null);
  const [hasConsent, setHasConsent] = useState<boolean>(true);

  useEffect(() => {
    // Check consent from localStorage
    try {
      const consentRaw = localStorage.getItem('celestial_consent');
      if (consentRaw) {
        const parsed = JSON.parse(consentRaw);
        setHasConsent(parsed.advertising !== false);
      }
    } catch (e) {
      console.warn('Consent parse error:', e);
    }

    // Fetch ad settings from server
    fetch('/api/ads/config')
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setAdConfig(data.settings);
      })
      .catch((err) => console.warn('Could not fetch ad config:', err));
  }, []);

  // Check if ads should be suppressed
  if (hasAdFree) return null; // Premium users get 100% ad-free experience
  if (!hasConsent) return null; // Respect privacy consent
  if (!adConfig || !adConfig.adsEnabled) return null; // Globally disabled

  // Check route / placement rules
  if (placement.startsWith('article_') && !adConfig.articleAdsEnabled) return null;
  if (placement === 'homepage_content' && !adConfig.homepageAdsEnabled) return null;
  if (placement === 'reading_related_content' && !adConfig.readingAdsEnabled) return null;

  // Track ad impression
  const handleImpression = () => {
    fetch('/api/ads/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        placement,
        eventType: 'impression',
        device: window.innerWidth < 768 ? 'mobile' : 'desktop',
        pageType
      })
    }).catch(() => {});
  };

  const handleClick = () => {
    fetch('/api/ads/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        placement,
        eventType: 'click',
        device: window.innerWidth < 768 ? 'mobile' : 'desktop',
        pageType
      })
    }).catch(() => {});
  };

  // Dimensions & labels per placement
  let sizeClasses = 'w-full py-4 min-h-[90px]';
  if (placement === 'desktop_sidebar') {
    sizeClasses = 'w-full min-h-[250px] p-4';
  } else if (placement === 'article_mid') {
    sizeClasses = 'w-full min-h-[120px] my-6';
  }

  return (
    <aside
      id={`ad-slot-${placement}`}
      className={`my-4 mx-auto max-w-4xl rounded-xl border border-violet-900/30 bg-slate-950/40 p-3 text-center transition-all ${sizeClasses} ${className}`}
      onMouseEnter={handleImpression}
    >
      <div className="flex items-center justify-between px-2 pb-2 text-[10px] uppercase tracking-wider text-slate-500">
        <span className="flex items-center gap-1">
          <Info className="h-3 w-3" /> Sponsored Partner
        </span>
        {onExplorePremium && (
          <button
            onClick={onExplorePremium}
            className="text-violet-400 hover:text-amber-300 hover:underline cursor-pointer transition-colors"
          >
            Remove Ads with Mystic Pass
          </button>
        )}
      </div>

      {/* Dynamic Ad Placement Body (AdSense Script Container / Contextual Showcase) */}
      <div
        onClick={handleClick}
        className="group relative flex flex-col items-center justify-center overflow-hidden rounded-lg bg-gradient-to-r from-violet-950/40 via-indigo-950/30 to-purple-950/40 p-4 border border-violet-800/20 hover:border-amber-500/30 transition-all cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-900/40 text-amber-300 group-hover:scale-110 transition-transform">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-slate-200 group-hover:text-amber-200 transition-colors">
              Align with the Cosmic Rhythm: Handcrafted Crystal & Meditation Sets
            </p>
            <p className="text-xs text-slate-400">
              Ethically sourced obsidian and rose quartz tools for mindful seekers. Discover celestial balance.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
