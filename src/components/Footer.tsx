// Celestial Oracle Global Footer & Trust Sanctuary
import React from 'react';
import { useI18n } from '../i18n';
import { Sparkles, Shield, Heart, Moon, Compass, Lock } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t, isRtl } = useI18n();

  return (
    <footer className="mt-20 border-t border-violet-900/30 bg-[#060710] text-slate-400 text-xs">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Purpose */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-300" />
              <span className="text-base font-bold text-slate-100 gold-gradient-text">
                {t('common.appName')}
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              {t('home.heroSubtitle')}
            </p>
            <div className="flex items-center gap-2 pt-2 text-[11px] text-emerald-400">
              <Shield className="h-3.5 w-3.5" />
              <span>{t('legal.dataRights')}</span>
            </div>
          </div>

          {/* Reading Engines Directory */}
          <div className="space-y-2">
            <h4 className="font-semibold uppercase tracking-wider text-slate-200 text-[11px]">
              {t('nav.readings')}
            </h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <button onClick={() => onNavigate('daily_fortune')} className="hover:text-amber-300">
                  {t('nav.dailyFortune')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tarot_reading')} className="hover:text-amber-300">
                  {t('nav.tarotReading')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('love_reading')} className="hover:text-amber-300">
                  {t('nav.loveReading')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('astrology_natal')} className="hover:text-amber-300">
                  {t('nav.astrologyNatal')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('compatibility')} className="hover:text-amber-300">
                  {t('nav.compatibility')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('numerology')} className="hover:text-amber-300">
                  {t('nav.numerology')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('dream_interpretation')} className="hover:text-amber-300">
                  {t('nav.dreamInterpretation')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('spiritual_reflection')} className="hover:text-amber-300">
                  {t('nav.spiritualSanctuary')}
                </button>
              </li>
            </ul>
          </div>

          {/* Educational Resources & Articles */}
          <div className="space-y-2">
            <h4 className="font-semibold uppercase tracking-wider text-slate-200 text-[11px]">
              {t('common.readingsHistory')}
            </h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <button onClick={() => onNavigate('tarot_encyclopedia')} className="hover:text-amber-300">
                  {t('nav.tarotCards')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('zodiac_encyclopedia')} className="hover:text-amber-300">
                  {t('nav.zodiacGuide')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('articles')} className="hover:text-amber-300">
                  {t('nav.articles')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('my_journey')} className="hover:text-amber-300">
                  {t('nav.myJourney')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('pricing')} className="hover:text-amber-300">
                  {t('pricing.title')}
                </button>
              </li>
            </ul>
          </div>

          {/* Trust, Disclaimers & Ethics */}
          <div className="space-y-2">
            <h4 className="font-semibold uppercase tracking-wider text-slate-200 text-[11px]">
              {t('legal.title')}
            </h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <button onClick={() => onNavigate('how_it_works')} className="hover:text-amber-300">
                  {t('legal.methodology')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('ai_ethics')} className="hover:text-amber-300">
                  {t('legal.antiDeterminism')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('privacy_policy')} className="hover:text-amber-300">
                  {t('legal.privacy')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('terms_of_service')} className="hover:text-amber-300">
                  {t('legal.terms')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('ad_policy')} className="hover:text-amber-300">
                  {t('legal.disclaimerTitle')}
                </button>
              </li>
              <li>
                <button
                  id="footer-admin-btn"
                  onClick={() => onNavigate('admin')}
                  className="hover:text-amber-300 flex items-center gap-1.5 transition-colors text-slate-400"
                >
                  <Lock className="h-3 w-3 text-amber-400/80" />
                  {t('admin.title')}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Non-Medical Mandatory Disclaimer */}
        <div className={`mt-10 border-t border-violet-900/30 pt-6 text-[11px] text-slate-500 space-y-2 ${isRtl ? 'text-right' : 'text-left'}`}>
          <p>
            <strong>{t('legal.disclaimerTitle')}:</strong> {t('legal.disclaimerText')}
          </p>
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 pt-4 text-slate-500">
            <p>© 2026 {t('common.appName')}. {isRtl ? 'تمامی حقوق معنوی محفوظ است.' : 'All rights reserved.'}</p>
            <div className="flex items-center gap-4">
              <span>{t('legal.gdprCompliant')}</span>
              <span>•</span>
              <button
                id="footer-admin-bottom-btn"
                onClick={() => onNavigate('admin')}
                className="hover:text-amber-300 text-slate-500 hover:underline flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Lock className="h-2.5 w-2.5 text-slate-400" />
                {t('admin.title')}
              </button>
              <span>•</span>
              <span>{t('common.statusHealthy')}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
