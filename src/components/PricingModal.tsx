// Pricing, Credit Packs & Membership Modal
import React, { useState, useEffect } from 'react';
import { UserProfile, ProductItem } from '../types';
import { Sparkles, Check, Flame, Crown, Ticket, X, Shield, ArrowRight } from 'lucide-react';
import { useI18n, formatCurrency } from '../i18n';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile | null;
  onUserUpdated: (user: UserProfile) => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({
  isOpen,
  onClose,
  user,
  onUserUpdated
}) => {
  const { t, locale, isRtl } = useI18n();
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [activeTab, setActiveTab] = useState<'credits' | 'subscriptions'>('credits');
  const [couponCode, setCouponCode] = useState('');
  const [couponStatus, setCouponStatus] = useState<{ success?: boolean; message?: string } | null>(null);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [successModal, setSuccessModal] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetch('/api/monetization/products')
        .then((res) => res.json())
        .then((data) => {
          if (data.products) setProducts(data.products);
        })
        .catch(() => {});
    }
  }, [isOpen]);

  const handlePurchase = async (product: ProductItem) => {
    if (!user) return;
    setProcessingId(product.id);

    try {
      // 1. Create checkout session
      const createRes = await fetch('/api/monetization/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, userId: user.id })
      });
      const createData = await createRes.json();

      if (createData.mode === 'stripe' && createData.checkoutUrl) {
        // Redirect to Stripe Hosted Checkout (Test Mode)
        window.location.href = createData.checkoutUrl;
        return;
      }

      // 2. Fulfill & verify payment in simulated local mode
      const verifyRes = await fetch('/api/monetization/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: createData.sessionId,
          productId: product.id,
          userId: user.id
        })
      });
      const verifyData = await verifyRes.json();

      if (verifyData.success && verifyData.user) {
        onUserUpdated(verifyData.user);
        setSuccessModal(
          isRtl
            ? `بسته «${product.name}» با موفقیت فعال شد! حساب کاربری شما به‌روزرسانی گردید.`
            : `Successfully acquired ${product.name}! Your account has been updated.`
        );
      }
    } catch (err) {
      console.error('Purchase error:', err);
    } finally {
      setProcessingId(null);
    }
  };

  const handleRedeemCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !couponCode.trim()) return;

    try {
      const res = await fetch('/api/wallet/redeem-coupon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, code: couponCode })
      });
      const data = await res.json();

      if (data.success) {
        setCouponStatus({ success: true, message: data.message });
        if (data.user) onUserUpdated(data.user);
        setCouponCode('');
      } else {
        setCouponStatus({ success: false, message: data.message });
      }
    } catch (err) {
      setCouponStatus({
        success: false,
        message: isRtl ? 'خطا در برقراری ارتباط جهت ثبت کد معرف.' : 'Network error redeeming coupon.'
      });
    }
  };

  if (!isOpen) return null;

  const creditProducts = products.filter((p) => p.category === 'credits');
  const subscriptionProducts = products.filter((p) => p.category === 'subscription');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-in fade-in">
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-violet-700/50 bg-[#0c0e22] p-6 sm:p-8 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-violet-800/30 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-300" />
              <h2 className="text-xl sm:text-2xl font-bold text-slate-100 gold-gradient-text">
                {t('pricing.modalTitle')}
              </h2>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              {t('pricing.modalSubtitle')}
            </p>
          </div>
          <button
            id="close-pricing-modal-btn"
            onClick={onClose}
            className="rounded-xl bg-slate-900/80 p-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Wallet Balance Banner */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-950/30 via-violet-950/20 to-purple-950/30 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/40">
              <Flame className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                {t('pricing.currentWallet')}
              </p>
              <p className="text-lg font-bold text-slate-100">
                {user?.subscriptionTier === 'celestial_unlimited'
                  ? (isRtl ? 'اشتراک نامحدود کیهانی (فعال)' : 'Celestial Sovereign Unlimited Pass (Active)')
                  : `${user?.credits || 0} ${t('common.credits')}`}
              </p>
            </div>
          </div>
          <span className="text-xs text-slate-400">
            {t('pricing.rateDescription')}
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="mt-6 flex justify-center">
          <div className="inline-flex rounded-xl bg-slate-900/80 p-1 border border-violet-800/40">
            <button
              onClick={() => setActiveTab('credits')}
              className={`rounded-lg px-6 py-2 text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'credits'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md font-bold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t('pricing.creditsTab')}
            </button>
            <button
              onClick={() => setActiveTab('subscriptions')}
              className={`rounded-lg px-6 py-2 text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'subscriptions'
                  ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md font-bold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t('pricing.subscriptionsTab')}
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {(activeTab === 'credits' ? creditProducts : subscriptionProducts).map((prod) => (
            <div
              key={prod.id}
              className={`relative flex flex-col justify-between rounded-2xl p-5 transition-all ${
                prod.isPopular
                  ? 'border-2 border-amber-400 bg-gradient-to-b from-[#1c1642] to-[#100d2b] shadow-[0_0_30px_rgba(245,158,11,0.2)]'
                  : 'border border-violet-800/40 bg-slate-950/60 hover:border-violet-600/60'
              }`}
            >
              {prod.isPopular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-950 shadow-md">
                  {t('pricing.popularBadge')}
                </span>
              )}

              <div>
                <h3 className="text-base font-bold text-slate-100">{prod.name}</h3>
                <p className="mt-1 text-xs text-slate-400 line-clamp-2">{prod.description}</p>
                <div className="my-4 flex items-baseline gap-1">
                  <span className="text-2xl font-black text-slate-100">
                    {formatCurrency(prod.price, locale)}
                  </span>
                  {prod.category === 'subscription' && (
                    <span className="text-xs text-slate-400">
                      {isRtl ? '/ماهانه' : '/month'}
                    </span>
                  )}
                </div>

                <ul className="space-y-2 text-xs text-slate-300">
                  {prod.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                id={`buy-product-${prod.id}`}
                onClick={() => handlePurchase(prod)}
                disabled={processingId === prod.id}
                className={`mt-6 w-full rounded-xl py-2.5 text-xs font-bold transition-all cursor-pointer ${
                  prod.isPopular
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 hover:from-amber-400 hover:to-amber-500 shadow-md'
                    : 'bg-violet-900/60 text-slate-100 hover:bg-violet-800 border border-violet-700/40'
                }`}
              >
                {processingId === prod.id
                  ? (isRtl ? 'در حال آماده‌سازی...' : 'Processing...')
                  : t('pricing.buyBtn')}
              </button>
            </div>
          ))}
        </div>

        {/* Coupon Code Redemption Section */}
        <div className="mt-8 rounded-2xl border border-violet-900/40 bg-slate-950/40 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
            <Ticket className="h-4 w-4" /> {t('pricing.couponLabel')}
          </div>
          <form onSubmit={handleRedeemCoupon} className="mt-2 flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              dir="ltr"
              placeholder={isRtl ? 'CELESTIAL100' : 'e.g. CELESTIAL100, MYSTIC25'}
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="flex-1 rounded-xl border border-violet-800/40 bg-[#0e1124] px-4 py-2 text-xs font-mono tracking-wider text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none uppercase text-left"
            />
            <button
              type="submit"
              className="rounded-xl bg-violet-800/60 px-5 py-2 text-xs font-semibold text-slate-200 hover:bg-violet-700 transition-colors cursor-pointer"
            >
              {t('pricing.redeemBtn')}
            </button>
          </form>

          {couponStatus && (
            <p
              className={`mt-2 text-xs font-medium ${
                couponStatus.success ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {couponStatus.message}
            </p>
          )}
        </div>

        {/* Trust Badges */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-[11px] text-slate-400 border-t border-violet-900/30 pt-4">
          <span className="flex items-center gap-1.5">
            <Shield className="h-3.5 w-3.5 text-emerald-400" /> {t('pricing.sslEncrypted')}
          </span>
          <span className="flex items-center gap-1.5">
            <Crown className="h-3.5 w-3.5 text-amber-400" /> {t('pricing.cancelAnytime')}
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" /> {t('pricing.noExpiry')}
          </span>
        </div>

        {/* Success Modal */}
        {successModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
            <div className="w-full max-w-sm rounded-2xl border border-emerald-500/40 bg-[#0c1220] p-6 text-center shadow-2xl">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-100">
                {isRtl ? 'برکت دریافت شد' : 'Blessings Received'}
              </h3>
              <p className="mt-2 text-xs text-slate-300">{successModal}</p>
              <button
                onClick={() => setSuccessModal(null)}
                className="mt-6 w-full rounded-xl bg-emerald-600 py-2 text-xs font-bold text-white hover:bg-emerald-500 cursor-pointer"
              >
                {isRtl ? 'ادامه مسیر' : 'Continue Journey'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
