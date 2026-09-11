// User Journey, Reading History, Credit Ledger & Privacy Controls
import React, { useState, useEffect } from 'react';
import { UserProfile, ReadingOutput, CreditTransaction } from '../types';
import { ReadingReveal } from '../components/ReadingReveal';
import {
  User,
  History,
  CreditCard,
  Trash2,
  Download,
  Flame,
  Sparkles,
  Calendar,
  Lock,
  Compass,
  Check
} from 'lucide-react';
import { useI18n } from '../i18n';

interface MyJourneyViewProps {
  user: UserProfile | null;
  onUserUpdated: (user: UserProfile) => void;
  onOpenPricing: () => void;
  onNavigate: (view: string) => void;
}

export const MyJourneyView: React.FC<MyJourneyViewProps> = ({
  user,
  onUserUpdated,
  onOpenPricing,
  onNavigate
}) => {
  const { t, isRtl, formatDate } = useI18n();
  const [activeTab, setActiveTab] = useState<'history' | 'profile' | 'wallet'>('history');
  const [readings, setReadings] = useState<ReadingOutput[]>([]);
  const [transactions, setTransactions] = useState<CreditTransaction[]>([]);
  const [selectedReading, setSelectedReading] = useState<ReadingOutput | null>(null);
  const [loading, setLoading] = useState(true);

  // Profile Form
  const [name, setName] = useState(user?.name || '');
  const [birthDate, setBirthDate] = useState(user?.birthDate || '');
  const [birthTime, setBirthTime] = useState(user?.birthTime || '');
  const [birthLocation, setBirthLocation] = useState(user?.birthLocation || '');
  const [motherName, setMotherName] = useState(user?.motherName || '');
  const [savedStatus, setSavedStatus] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setBirthDate(user.birthDate || '');
      setBirthTime(user.birthTime || '');
      setBirthLocation(user.birthLocation || '');
      setMotherName(user.motherName || '');

      // Fetch user readings
      fetch(`/api/readings/history?userId=${user.id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.readings) setReadings(data.readings);
        })
        .catch(() => {});

      // Fetch transactions
      fetch(`/api/wallet?userId=${user.id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.transactions) setTransactions(data.transactions);
        })
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      const res = await fetch('/api/auth/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          updates: { name, birthDate, birthTime, birthLocation, motherName }
        })
      });
      const data = await res.json();
      if (data.user) {
        onUserUpdated(data.user);
        setSavedStatus(true);
        setTimeout(() => setSavedStatus(false), 2500);
      }
    } catch (err) {
      console.error('Error saving profile:', err);
    }
  };

  const handleDeleteData = async () => {
    const confirmMsg = isRtl
      ? 'آیا از حذف داده‌های پروفایل خود اطمینان دارید؟ سوابق فال‌ها و کیف پول شما ناشناس خواهند شد.'
      : 'Are you sure you want to delete your personal profile data? Your readings and wallet will be anonymized.';
    if (!user || !window.confirm(confirmMsg)) return;

    try {
      const res = await fetch('/api/auth/delete-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id })
      });
      const data = await res.json();
      if (data.success) {
        window.location.reload();
      }
    } catch (e) {
      console.warn('Error deleting data:', e);
    }
  };

  if (selectedReading) {
    return (
      <ReadingReveal
        reading={selectedReading}
        user={user}
        onUnlock={() => {}}
        onOpenPricing={onOpenPricing}
        onNewReading={() => setSelectedReading(null)}
      />
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8 animate-in fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-violet-900/30 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 gold-gradient-text">
            {isRtl ? 'سلوک باطنی و آرشیو اوراکل من' : 'My Sacred Journey & Archives'}
          </h1>
          <p className="mt-1 text-xs text-slate-300">
            {isRtl
              ? 'مشاهده و مرور تفاسیر گذشته، مدیریت چارت زایچه شخصی و بررسی گزارش تراکنش‌های اعتباری.'
              : 'Review past readings, manage your astrological blueprint, and inspect credit ledgers.'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex rounded-xl bg-slate-900/80 p-1 border border-violet-800/40">
          <button
            onClick={() => setActiveTab('history')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'history' ? 'bg-violet-900/80 text-amber-300' : 'text-slate-300'
            }`}
          >
            {isRtl ? `تفاسیر و فال‌ها (${readings.length})` : `Readings (${readings.length})`}
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'profile' ? 'bg-violet-900/80 text-amber-300' : 'text-slate-300'
            }`}
          >
            {isRtl ? 'پروفایل و زایچه' : 'Profile'}
          </button>
          <button
            onClick={() => setActiveTab('wallet')}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === 'wallet' ? 'bg-violet-900/80 text-amber-300' : 'text-slate-300'
            }`}
          >
            {isRtl ? 'کیف پول و امتیازات' : 'Wallet & Ledger'}
          </button>
        </div>
      </div>

      {/* TAB 1: READINGS HISTORY */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          {readings.length === 0 ? (
            <div className="rounded-3xl border border-violet-900/40 bg-slate-950/40 p-12 text-center">
              <Compass className="h-10 w-10 text-violet-400 mx-auto mb-3 opacity-60" />
              <h3 className="text-base font-bold text-slate-200">
                {isRtl ? 'هنوز تفسیری در دفتر سلوک شما ثبت نشده است' : 'No Past Readings Yet'}
              </h3>
              <p className="mt-1 text-xs text-slate-400 max-w-sm mx-auto">
                {isRtl
                  ? 'یک فال روزانه، چیدمان تاروت یا نقشه زایچه دریافت کنید تا این دفترچه معنوی آغاز شود.'
                  : 'Consult the Oracle for a daily fortune, tarot spread, or birth chart to begin your journal.'}
              </p>
              <button
                onClick={() => onNavigate('tarot_reading')}
                className="mt-6 rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
              >
                {isRtl ? 'اجرای اولین چیدمان تاروت ✨' : 'Draw First Tarot Spread ✨'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {readings.map((r) => {
                const isCardFa = r.locale ? r.locale === 'fa' : /[\u0600-\u06FF]/.test(r.title);
                return (
                  <div
                    key={r.id}
                    onClick={() => setSelectedReading(r)}
                    dir={isCardFa ? 'rtl' : 'ltr'}
                    className={`rounded-2xl border border-violet-900/40 bg-[#0e1124]/90 p-5 cursor-pointer hover:border-amber-400/50 hover:bg-[#121630] transition-all space-y-3 shadow-lg ${isCardFa ? 'font-persian' : ''}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full bg-violet-950 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-amber-300 border border-violet-800/40">
                          {r.readingType.replace('_', ' ')}
                        </span>
                        <span className="rounded-full bg-violet-900/50 px-2 py-0.5 text-[9px] font-medium text-slate-300">
                          {r.locale === 'fa' ? 'فارسی' : 'EN'}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        {formatDate(r.createdAt)}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-100 line-clamp-1">{r.title}</h4>
                    <p className="text-xs text-slate-300 italic line-clamp-2">"{r.summary}"</p>

                    <div className="pt-2 border-t border-violet-900/30 flex items-center justify-between text-[11px] text-violet-300">
                      <span>{isRtl ? `امتیاز انطباق: ${r.qualityScore}%` : `Quality Alignment: ${r.qualityScore}%`}</span>
                      <span className="text-amber-300 hover:underline">{isRtl ? 'بازخوانی متن ←' : 'Re-examine →'}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: USER PROFILE & EPHEMERIS SETTINGS */}
      {activeTab === 'profile' && (
        <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-8 shadow-xl">
          <form onSubmit={handleSaveProfile} className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              {isRtl ? 'اطلاعات زایچه و تقویم نجومی فردی' : 'Personal Ephemeris Data'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">{t('common.name')}</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">{t('common.birthDate')}</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  {t('common.birthTime')} ({isRtl ? 'جهت تعیین دقیق طالع' : 'For Ascendant'})
                </label>
                <input
                  type="time"
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  {t('common.birthLocation')} ({isRtl ? 'شهر و کشور' : 'City & Country'})
                </label>
                <input
                  type="text"
                  value={birthLocation}
                  onChange={(e) => setBirthLocation(e.target.value)}
                  placeholder={isRtl ? 'مثلاً تهران، ایران' : 'e.g. Tehran, Iran'}
                  className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                {isRtl ? 'نام مادر (جهت ارتعاش و پیوند اجدادی)' : "Mother's First Name (For Ancestral Vibration)"}
              </label>
              <input
                type="text"
                value={motherName}
                onChange={(e) => setMotherName(e.target.value)}
                placeholder={isRtl ? 'مثلاً مریم / زهرا' : 'e.g. Maryam'}
                className="w-full rounded-xl border border-violet-800/50 bg-slate-950/80 px-4 py-2 text-xs text-slate-100 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-violet-900/30">
              <button
                type="button"
                onClick={handleDeleteData}
                className="flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" /> {isRtl ? 'حذف داده‌های هویتی من' : 'Clear / Delete My Data'}
              </button>

              <button
                type="submit"
                className="flex items-center gap-1.5 rounded-xl bg-amber-500 px-6 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 cursor-pointer"
              >
                {savedStatus ? <Check className="h-4 w-4" /> : null}
                {savedStatus
                  ? (isRtl ? 'با موفقیت ذخیره شد!' : 'Saved Successfully!')
                  : (isRtl ? 'به‌روزرسانی پروفایل' : 'Update Profile')}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 3: WALLET & TRANSACTION LEDGER */}
      {activeTab === 'wallet' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border border-amber-500/30 bg-gradient-to-r from-amber-950/30 to-violet-950/30 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-400/40">
                <Flame className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs uppercase font-bold text-amber-300">
                  {isRtl ? 'اعتبار و اشتراک فعال' : 'Available Credits'}
                </p>
                <p className="text-2xl font-black text-slate-100">
                  {user?.subscriptionTier === 'celestial_unlimited'
                    ? (isRtl ? 'اشتراک نامحدود کیهانی (VIP)' : 'Celestial Unlimited Pass (VIP)')
                    : (isRtl ? `${user?.credits || 0} اعتبار هدیه / شارژ` : `${user?.credits || 0} Credits`)}
                </p>
              </div>
            </div>

            <button
              onClick={onOpenPricing}
              className="rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400 shadow-md cursor-pointer"
            >
              {isRtl ? '+ افزایش اعتبار یا ارتقای اشتراک' : '+ Acquire Credits or Pass'}
            </button>
          </div>

          <div className="rounded-3xl border border-violet-900/40 bg-slate-950/60 p-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-4">
              {isRtl ? 'دفتر کل و ریزتراکنش‌های اعتباری' : 'Credit Ledger & Transaction History'}
            </h3>

            {transactions.length === 0 ? (
              <p className="text-xs text-slate-400">
                {isRtl ? 'هنوز تراکنشی در این حساب ثبت نشده است.' : 'No transactions recorded yet.'}
              </p>
            ) : (
              <div className="divide-y divide-violet-900/30">
                {transactions.map((tx) => (
                  <div key={tx.id} className="py-3 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-semibold text-slate-200">{tx.description}</p>
                      <span className="text-[10px] text-slate-500">
                        {formatDate(tx.createdAt)}
                      </span>
                    </div>
                    <div className={isRtl ? 'text-left' : 'text-right'}>
                      <span
                        className={`font-bold ${
                          tx.amount > 0
                            ? 'text-emerald-400'
                            : tx.amount < 0
                            ? 'text-rose-400'
                            : 'text-amber-300'
                        }`}
                      >
                        {tx.amount > 0 ? `+${tx.amount}` : tx.amount} {isRtl ? 'اعتبار' : 'Credits'}
                      </span>
                      <span className="block text-[10px] text-slate-400">
                        {isRtl ? `مانده: ${tx.balanceAfter}` : `Balance: ${tx.balanceAfter}`}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
