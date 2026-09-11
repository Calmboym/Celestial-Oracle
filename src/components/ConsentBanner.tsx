// GDPR & AdSense Consent Management Banner
import React, { useState, useEffect } from 'react';
import { ShieldCheck, Settings, X } from 'lucide-react';
import { useI18n } from '../i18n';

export const ConsentBanner: React.FC = () => {
  const { t, isRtl } = useI18n();
  const [showBanner, setShowBanner] = useState(false);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [advertisingConsent, setAdvertisingConsent] = useState(true);
  const [analyticsConsent, setAnalyticsConsent] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('celestial_consent');
    if (!saved) {
      setShowBanner(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem(
      'celestial_consent',
      JSON.stringify({ necessary: true, analytics: true, advertising: true, timestamp: new Date().toISOString() })
    );
    setShowBanner(false);
    setShowCustomModal(false);
  };

  const handleSaveCustom = () => {
    localStorage.setItem(
      'celestial_consent',
      JSON.stringify({
        necessary: true,
        analytics: analyticsConsent,
        advertising: advertisingConsent,
        timestamp: new Date().toISOString()
      })
    );
    setShowBanner(false);
    setShowCustomModal(false);
  };

  if (!showBanner) return null;

  return (
    <>
      <div
        id="consent-banner"
        className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-2xl border border-violet-700/40 bg-[#0c0f24]/95 p-5 shadow-2xl backdrop-blur-xl animate-in slide-in-from-bottom-5 duration-300"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-900/60 text-amber-300 border border-violet-700/40">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-100">
                {isRtl ? 'حفظ حریم خصوصی و امنیت داده‌های شما' : 'Your Privacy & Sacred Sanctuary'}
              </h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                {isRtl
                  ? 'سلستیک اوراکل از ذخیره‌سازی محلی جهت ثبت تاریخچه خوانش‌ها، محاسبات موقعیت سیارات و حمایت حامیان مالی استفاده می‌کند. حریم شخصی شما در امنیت کامل است.'
                  : 'Celestial Oracle uses cookies and local storage to preserve your reading history, calculate planetary alignments, and display non-intrusive sponsor support. You have complete sovereignty over your data.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
            <button
              onClick={() => setShowCustomModal(true)}
              className="flex items-center gap-1 rounded-xl border border-violet-700/40 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-violet-900/30 transition-colors cursor-pointer"
            >
              <Settings className="h-3.5 w-3.5" /> {isRtl ? 'شخصی‌سازی' : 'Customize'}
            </button>
            <button
              onClick={handleAcceptAll}
              className="rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-2 text-xs font-semibold text-slate-950 shadow-md hover:from-amber-400 hover:to-amber-500 transition-all cursor-pointer"
            >
              {isRtl ? 'پذیرش و ورود به معبد' : 'Accept All & Enter Sanctuary'}
            </button>
          </div>
        </div>
      </div>

      {/* Customize Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="w-full max-w-md rounded-2xl border border-violet-800/40 bg-[#0e1124] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-violet-800/30 pb-3">
              <h3 className="text-base font-bold text-slate-100">
                {isRtl ? 'تنظیمات حریم خصوصی' : 'Privacy Preferences'}
              </h3>
              <button onClick={() => setShowCustomModal(false)} className="text-slate-400 hover:text-white cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs text-slate-300">
              <div className="flex items-center justify-between rounded-xl bg-slate-900/50 p-3 border border-violet-900/30">
                <div>
                  <p className="font-semibold text-slate-200">
                    {isRtl ? 'کوکی‌های ضروری و سیستمی' : 'Strictly Necessary Cookies'}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {isRtl ? 'جهت حفظ کیف پول و خوانش‌های تولید شده.' : 'Essential for reading generation and wallet persistence.'}
                  </p>
                </div>
                <span className="text-[11px] font-bold text-amber-400">
                  {isRtl ? 'همیشه فعال' : 'Always Active'}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-slate-900/50 p-3 border border-violet-900/30">
                <div>
                  <p className="font-semibold text-slate-200">
                    {isRtl ? 'تحلیل کیفیت و پایداری سامانه' : 'Analytics & Quality Telemetry'}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {isRtl ? 'جهت ارزیابی سرعت پاسخ‌دهی هوش مصنوعی.' : 'Helps us evaluate reading resonance and AI response time.'}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsConsent}
                  onChange={(e) => setAnalyticsConsent(e.target.checked)}
                  className="h-4 w-4 rounded accent-amber-500 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between rounded-xl bg-slate-900/50 p-3 border border-violet-900/30">
                <div>
                  <p className="font-semibold text-slate-200">
                    {isRtl ? 'تبلیغات حمایتی' : 'Sponsored Ads (Google AdSense)'}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {isRtl ? 'جهت تامین هزینه‌های رایگان سامانه.' : 'Supports free readings and server maintenance.'}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={advertisingConsent}
                  onChange={(e) => setAdvertisingConsent(e.target.checked)}
                  className="h-4 w-4 rounded accent-amber-500 cursor-pointer"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={handleSaveCustom}
                className="rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
              >
                {isRtl ? 'ذخیره تنظیمات' : 'Save Choices'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
