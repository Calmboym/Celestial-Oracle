// Admin Governance, Quality Assurance & Telemetry Analytics
import React, { useState, useEffect } from 'react';
import { AnalyticsSummary, CMSArticle, User } from '../types';
import {
  Shield,
  Sparkles,
  Activity,
  DollarSign,
  Database,
  ThumbsUp,
  Layers,
  Check,
  RefreshCw,
  Lock,
  Unlock,
  Key,
  Users,
  FileText,
  Radio,
  LogOut,
  AlertCircle
} from 'lucide-react';
import { useI18n } from '../i18n';

interface AdminDashboardViewProps {
  onUserUpdated?: (user: any) => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({ onUserUpdated }) => {
  const { t, isRtl } = useI18n();
  const [activeTab, setActiveTab] = useState<'telemetry' | 'users' | 'cms' | 'ads'>('telemetry');
  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [usersList, setUsersList] = useState<User[]>([]);
  const [adminKeyInput, setAdminKeyInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  // Check current admin session authorization
  const verifyAdminAuth = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/metrics');
      if (res.ok) {
        setIsAuthenticated(true);
        fetchStats();
      } else {
        setIsAuthenticated(false);
        // Still load public aggregated telemetry
        fetchPublicStats();
      }
    } catch {
      setIsAuthenticated(false);
      fetchPublicStats();
    } finally {
      setLoading(false);
    }
  };

  const fetchPublicStats = () => {
    fetch('/api/analytics/summary')
      .then((res) => res.json())
      .then((data) => {
        if (data.analytics) setAnalytics(data.analytics);
      })
      .catch(() => {});
  };

  const fetchStats = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/analytics/summary').then((r) => r.json()),
      fetch('/api/admin/users').then((r) => (r.ok ? r.json() : { users: [] }))
    ])
      .then(([analyticsData, usersData]) => {
        if (analyticsData.analytics) setAnalytics(analyticsData.analytics);
        if (usersData.users) setUsersList(usersData.users);
        setIsAuthenticated(true);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    verifyAdminAuth();
  }, []);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const res = await fetch('/api/auth/admin-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminKey: adminKeyInput })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        setAdminKeyInput('');
        fetchStats();
        if (data.user && onUserUpdated) {
          onUserUpdated(data.user);
        }
      } else {
        setAuthError(data.error || (isRtl ? 'کلید امنیتی نامعتبر است' : 'Invalid administrative key'));
      }
    } catch (err: any) {
      setAuthError(err.message);
    }
  };

  const handleDevQuickLogin = async () => {
    setAuthError(null);
    try {
      const res = await fetch('/api/auth/dev-admin-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        fetchStats();
        if (data.user && onUserUpdated) {
          onUserUpdated(data.user);
        }
      } else {
        setAuthError(data.error || 'Dev bootstrap error');
      }
    } catch (err: any) {
      setAuthError(err.message);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setIsAuthenticated(false);
      fetchPublicStats();
      if (onUserUpdated) {
        onUserUpdated({ role: 'user' });
      }
    } catch {}
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8 animate-in fade-in" id="admin-governance-root">
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-violet-900/40 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
            <Shield className="h-4 w-4" /> {isRtl ? 'سامانه نظارت و حاکمیت کیهانی' : 'Celestial Oracle Governance Suite'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text mt-1">
            {isRtl ? 'داشبورد سلامت سیستم و ارزیابی کیفیت هوش مصنوعی' : 'System Telemetry & Quality Assurance'}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 px-3 py-1 text-xs font-semibold text-emerald-300">
                <Check className="h-3.5 w-3.5" />
                {isRtl ? 'احراز هویت شده (ادمین)' : 'Session Verified (Admin)'}
              </span>
              <button
                id="btn-admin-logout"
                onClick={handleLogout}
                className="flex items-center gap-1 rounded-xl border border-rose-800/40 bg-rose-950/30 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-900/50 transition-colors cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                {isRtl ? 'خروج' : 'Logout'}
              </button>
            </div>
          ) : (
            <span className="flex items-center gap-1.5 rounded-full bg-amber-950/80 border border-amber-500/40 px-3 py-1 text-xs font-semibold text-amber-300">
              <Lock className="h-3.5 w-3.5" />
              {isRtl ? 'دسترسی عمومی (فقط مشاهده)' : 'Public View Mode'}
            </span>
          )}

          <button
            id="btn-admin-refresh"
            onClick={isAuthenticated ? fetchStats : fetchPublicStats}
            className="flex items-center gap-1.5 rounded-xl border border-violet-700/50 bg-violet-950/40 px-4 py-2 text-xs font-semibold text-violet-200 hover:bg-violet-900/60 transition-colors cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            {isRtl ? 'به‌روزرسانی داده‌ها' : 'Refresh Telemetry'}
          </button>
        </div>
      </div>

      {/* ADMIN AUTHENTICATION CARD (IF NOT AUTHENTICATED) */}
      {!isAuthenticated && (
        <div className="rounded-3xl border border-amber-500/30 bg-[#0e1124]/95 p-6 shadow-2xl relative overflow-hidden" id="admin-auth-card">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                <Key className="h-4 w-4" />
                {isRtl ? 'ورود امن به پنل مدیریت' : 'Administrative Authentication'}
              </div>
              <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
                {isRtl
                  ? 'دسترسی به ابزارهای مدیریتی نیازمند سشن امن سرور و کلید مدیریت است. هیچ شناسه جعلی کلاینت پذیرفته نمی‌شود.'
                  : 'Administrative capabilities require a cryptographically signed server session with verified PostgreSQL RBAC.'}
              </p>
            </div>

            <form onSubmit={handleAdminLogin} className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
              <input
                type="password"
                placeholder={isRtl ? 'کلید امنیتی ادمین...' : 'Enter Secret Key...'}
                value={adminKeyInput}
                onChange={(e) => setAdminKeyInput(e.target.value)}
                className="rounded-xl border border-violet-700/50 bg-slate-950 px-4 py-2 text-xs text-slate-100 focus:outline-none focus:border-amber-400 min-w-[200px]"
                id="input-admin-key"
              />
              <button
                type="submit"
                id="btn-admin-login-submit"
                className="flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 transition-colors cursor-pointer"
              >
                <Unlock className="h-3.5 w-3.5" />
                {isRtl ? 'تایید و ورود' : 'Authenticate'}
              </button>

              <button
                type="button"
                onClick={handleDevQuickLogin}
                id="btn-admin-dev-login"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-violet-600/60 bg-violet-900/40 hover:bg-violet-800/60 px-3 py-2 text-xs font-semibold text-violet-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                {isRtl ? 'ورود سریع تستی' : 'Local Dev Login'}
              </button>
            </form>
          </div>

          {authError && (
            <div className="mt-4 flex items-center gap-2 text-xs text-rose-400 bg-rose-950/40 border border-rose-800/40 rounded-xl p-3">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {authError}
            </div>
          )}
        </div>
      )}

      {/* NAVIGATION TABS (WHEN AUTHENTICATED) */}
      {isAuthenticated && (
        <div className="flex items-center gap-2 border-b border-violet-900/40 pb-3 overflow-x-auto">
          <button
            onClick={() => setActiveTab('telemetry')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'telemetry'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-300 hover:bg-violet-950/50'
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            {isRtl ? 'تله‌متری و کیفیت AI' : 'Telemetry & AI QA'}
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'users'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-300 hover:bg-violet-950/50'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            {isRtl ? 'کاربران و اشتراک‌ها' : 'Users & Subscriptions'}
          </button>
        </div>
      )}

      {/* TAB CONTENT: TELEMETRY & QA */}
      {activeTab === 'telemetry' && analytics && (
        <>
          {/* TOP METRICS BENTO GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" id="admin-bento-grid">
            <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-5 shadow-lg">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                {isRtl ? 'تعداد کل تفاسیر' : 'Total Readings Synthesized'}
              </span>
              <span className="text-3xl font-black text-slate-100 mt-2 block">
                {analytics.totalReadings}
              </span>
              <span className="text-[10px] text-emerald-400 mt-1 block">
                {isRtl ? 'محاسبات زنده و فال‌بک فعال' : 'Live Ephemeris & Fallback Active'}
              </span>
            </div>

            <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-5 shadow-lg">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                {isRtl ? 'درآمد شبیه‌سازی / تجمیعی' : 'Platform Revenue (Simulated & Stripe)'}
              </span>
              <span className="text-3xl font-black text-amber-300 mt-2 block">
                ${analytics.totalRevenueUSD.toFixed(2)}
              </span>
              <span className="text-[10px] text-amber-400/80 mt-1 block">
                {isRtl ? 'بسته‌های اعتباری و اشتراک' : 'Tiered Packs & Subscriptions'}
              </span>
            </div>

            <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-5 shadow-lg">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                {isRtl ? 'امتیازات مصرف‌شده' : 'Credits Circulated'}
              </span>
              <span className="text-3xl font-black text-purple-300 mt-2 block">
                {analytics.totalCreditsSpent}
              </span>
              <span className="text-[10px] text-slate-400 mt-1 block">
                {isRtl ? 'گشایش تفاسیر پیشرفته' : 'Unlocks & Deep Timelines'}
              </span>
            </div>

            <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-5 shadow-lg">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                {isRtl ? 'شاخص کیفیت و اخلاق' : 'Quality Alignment Index'}
              </span>
              <span className="text-3xl font-black text-emerald-400 mt-2 block">
                {analytics.averageQualityScore}%
              </span>
              <span className="text-[10px] text-emerald-300/80 mt-1 block">
                {isRtl ? 'پایش عدم قطعیت‌گرایی و اخلاق' : 'Ethical Anti-Fatalism Checked'}
              </span>
            </div>
          </div>

          {/* READINGS BY TYPE & RESONANCE FEEDBACK */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Readings by Category */}
            <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 shadow-xl space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                {isRtl ? 'تفکیک حجم تفاسیر بر پایه موتور تحلیلی' : 'Synthesis Volume by Engine'}
              </h3>
              <div className="space-y-3">
                {Object.entries(analytics.readingsByType).map(([type, count]) => (
                  <div key={type} className="text-xs">
                    <div className="flex justify-between mb-1 text-slate-300 capitalize">
                      <span>{type.replace('_', ' ')}</span>
                      <span className="font-bold text-amber-400">
                        {count} {isRtl ? 'تفسیر' : 'readings'}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-violet-500 to-amber-400"
                        style={{
                          width: `${Math.min(100, Math.max(10, (Number(count) / (analytics.totalReadings || 1)) * 100))}%`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* User Resonance Feedback */}
            <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 shadow-xl space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                {isRtl ? 'بازخورد ارتعاشی و رضایت کاربران' : 'User Qualitative Resonance Feedback'}
              </h3>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-emerald-950/30 p-4 border border-emerald-500/30">
                  <span className="text-[10px] uppercase text-emerald-400 block font-bold">
                    {isRtl ? 'بسیار زیاد' : 'Very Much'}
                  </span>
                  <span className="text-2xl font-extrabold text-emerald-300 mt-1 block">
                    {analytics.feedbackStats.very_much}
                  </span>
                </div>
                <div className="rounded-2xl bg-amber-950/30 p-4 border border-amber-500/30">
                  <span className="text-[10px] uppercase text-amber-400 block font-bold">
                    {isRtl ? 'تا حدودی' : 'Somewhat'}
                  </span>
                  <span className="text-2xl font-extrabold text-amber-300 mt-1 block">
                    {analytics.feedbackStats.somewhat}
                  </span>
                </div>
                <div className="rounded-2xl bg-slate-900/60 p-4 border border-slate-700">
                  <span className="text-[10px] uppercase text-slate-400 block font-bold">
                    {isRtl ? 'کم / نامنطبق' : 'Not Really'}
                  </span>
                  <span className="text-2xl font-extrabold text-slate-300 mt-1 block">
                    {analytics.feedbackStats.not_really}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-950/60 p-4 border border-violet-900/30 text-xs text-slate-300 leading-relaxed">
                <strong className="text-amber-300">
                  {isRtl ? 'گاردریل‌های امنیتی و حاکمیت داده:' : 'Safety & Reliability Guardrails:'}
                </strong>{' '}
                {isRtl
                  ? 'تمام فراخوانی‌های هوش مصنوعی منحصراً از طریق سرور پروکسی امن انجام می‌شوند. در صورت عدم دسترسی به مدل، موتورهای بومی ستاره‌شناسی و فال‌بک تضمین‌کننده پایداری ۱۰۰٪ سیستم هستند.'
                  : 'Gemini API calls are strictly executed server-side. Fallback synthesis is automated with comprehensive rule-based ephemeris engines ensuring 100% platform uptime.'}
              </div>
            </div>
          </div>
        </>
      )}

      {/* TAB CONTENT: USERS DIRECTORY */}
      {activeTab === 'users' && isAuthenticated && (
        <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 shadow-xl space-y-4" id="admin-users-table">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <Users className="h-4 w-4" />
              {isRtl ? 'فهرست کاربران ثبت‌شده در دیتابیس PostgreSQL' : 'PostgreSQL Authoritative User Directory'}
            </h3>
            <span className="text-xs text-slate-400">
              {usersList.length} {isRtl ? 'کاربر' : 'Users Registered'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 border-collapse">
              <thead>
                <tr className="border-b border-violet-900/40 text-[10px] uppercase text-slate-400">
                  <th className="py-2.5 px-3">User ID</th>
                  <th className="py-2.5 px-3">Name</th>
                  <th className="py-2.5 px-3">Email</th>
                  <th className="py-2.5 px-3">Role</th>
                  <th className="py-2.5 px-3">Tier</th>
                  <th className="py-2.5 px-3">Credits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-violet-950/60">
                {usersList.map((u) => (
                  <tr key={u.id} className="hover:bg-violet-950/30">
                    <td className="py-2.5 px-3 font-mono text-slate-400">{u.id}</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-200">{u.name}</td>
                    <td className="py-2.5 px-3 text-slate-400">{u.email || '—'}</td>
                    <td className="py-2.5 px-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          u.role === 'admin'
                            ? 'bg-amber-950 text-amber-300 border border-amber-500/40'
                            : 'bg-slate-900 text-slate-400'
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-purple-300">{u.subscriptionTier}</td>
                    <td className="py-2.5 px-3 font-bold text-amber-400">{u.credits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
