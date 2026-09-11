// Trust, Ethics, Privacy & Governance Views
import React from 'react';
import { Shield, Sparkles, Lock, BookOpen, AlertCircle, Heart, ArrowRight, ArrowLeft } from 'lucide-react';
import { useI18n } from '../i18n';

interface TrustLegalViewProps {
  page: 'how_it_works' | 'ai_ethics' | 'privacy_policy' | 'terms_of_service' | 'ad_policy';
  onNavigate: (view: string) => void;
}

export const TrustLegalViews: React.FC<TrustLegalViewProps> = ({ page, onNavigate }) => {
  const { t, isRtl } = useI18n();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-8 animate-in fade-in">
      <button
        onClick={() => onNavigate('home')}
        className="text-xs font-semibold text-violet-300 hover:text-amber-300 transition-colors cursor-pointer flex items-center gap-1.5"
      >
        {isRtl ? (
          <>
            <ArrowRight className="h-3.5 w-3.5" /> بازگشت به محراب اصلی اوراکل
          </>
        ) : (
          <>
            <ArrowLeft className="h-3.5 w-3.5" /> Return to Oracle Sanctuary
          </>
        )}
      </button>

      {/* 1. HOW IT WORKS */}
      {page === 'how_it_works' && (
        <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-10 shadow-2xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
            <Sparkles className="h-4 w-4" /> {isRtl ? 'شفافیت ساختار و منطق سامانه' : 'System Transparency'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
            {isRtl ? 'اوراکل چگونه تفاسیر را ترکیب و تحلیل می‌کند؟' : 'How Celestial Oracle Synthesizes Readings'}
          </h1>

          <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              {isRtl
                ? 'اوراکل کیهانی سیستم‌های کهن نمادشناسی هزارساله — شامل کهن‌الگوهای ۷۸ کارت تاروت، افلاک و مواضع بطلمیوسی، و ارتعاشات عددی فیثاغورثی و ابجد — را با مدل‌های پیشرفته هوش مصنوعی در محیطی امن ترکیب می‌کند.'
                : 'Celestial Oracle integrates millennia-old symbolic systems—including classical 78-card Tarot archetypes, Ptolemaic planetary ephemeris, and Pythagorean numerological reduction—with cutting-edge server-side language models.'}
            </p>

            <h3 className="text-base font-bold text-slate-100 pt-2">
              {isRtl ? 'فرآیند گام‌به‌گام تحلیل نمادین:' : 'The 8-Stage Symbolic Pipeline:'}
            </h3>
            <ol className={`list-decimal space-y-2 text-slate-200 ${isRtl ? 'list-inside pr-2' : 'list-inside pl-2'}`}>
              <li>
                <strong>{isRtl ? 'درک نیت و پرسش:' : 'Intent Decoupling:'}</strong>{' '}
                {isRtl
                  ? 'پرسش کاربر برای ظرافت‌های روان‌شناختی و زمینه تحلیل می‌شود، بدون ذخیره اطلاعات هویتی شخصی در لاگ‌ها.'
                  : 'User questions are analyzed for emotional nuance and context without storing personal identifiers in prompt logs.'}
              </li>
              <li>
                <strong>{isRtl ? 'محاسبات نجومی زایچه:' : 'Astronomical Calculation:'}</strong>{' '}
                {isRtl
                  ? 'مختصات تولد، نشان‌های خورشید، ماه، طالع و توازن عناصر به‌صورت دقیق محاسبه می‌شوند.'
                  : 'Natal coordinates, Sun/Moon/Ascendant signs, and elemental balance percentages are mathematically calculated.'}
              </li>
              <li>
                <strong>{isRtl ? 'ماتریس فیثاغورثی و ابجد:' : 'Pythagorean Matrix:'}</strong>{' '}
                {isRtl
                  ? 'مسیر زندگی و فرکانس‌های نام مادر به ارتعاشات ریشه‌ای تک‌رقمی یا اعداد استاد کاهش می‌یابند.'
                  : 'Life Path and maternal name heritage frequencies are resolved to root single or master vibrations.'}
              </li>
              <li>
                <strong>{isRtl ? 'چیدمان کارت‌های تاروت:' : 'Tarot Spread Generation:'}</strong>{' '}
                {isRtl
                  ? 'بر زدن تصادفی کارت‌ها کهن‌الگوهای آرکانای کبیر و صغیر را با وقار مستقیم یا معکوس انتخاب می‌کند.'
                  : 'True pseudo-randomized deck shuffling draws Major and Minor arcana cards with upright or reversed dignity.'}
              </li>
              <li>
                <strong>{isRtl ? 'مهندسی پرامپت چندلایه:' : 'Prompt Construction:'}</strong>{' '}
                {isRtl
                  ? 'نمادهای استخراج‌شده در چارچوب تفسیری روان‌شناختی، خودآگاهی و غیراجباری قالب‌بندی می‌شوند.'
                  : 'Precise contextual symbolism is mapped to strict psychological, non-deterministic phrasing prompts.'}
              </li>
              <li>
                <strong>{isRtl ? 'سنتز سرورپایه با هوش مصنوعی:' : 'Server-Side Synthesis:'}</strong>{' '}
                {isRtl
                  ? 'پردازش عمیق متنی با هوش مصنوعی مستقیماً در سمت سرور و با حفاظت امنیتی کامل انجام می‌گیرد.'
                  : 'The Gemini API executes deep contextual analysis securely on our backend.'}
              </li>
              <li>
                <strong>{isRtl ? 'تضمین فال‌بک آفلاین:' : 'Fallback Guarantee:'}</strong>{' '}
                {isRtl
                  ? 'در شرایط قطعی شبکه، موتور محلی قوانین با دقت بالا خروجی تفسیری عمیق ارائه می‌دهد.'
                  : 'In offline or throttled environments, our rule-based esoteric engine immediately outputs high-fidelity symbolic interpretations.'}
              </li>
              <li>
                <strong>{isRtl ? 'پایش اخلاقی و عدم قطعیت:' : 'Ethical Safety Checks:'}</strong>{' '}
                {isRtl
                  ? 'خروجی‌ها بررسی می‌شوند تا هیچ‌گونه ادعای پزشکی، جبری، یا آسیب‌رسان ایجاد نشود.'
                  : 'Outputs are strictly verified to ensure no medical, fatalistic, or harmful claims exist.'}
              </li>
            </ol>
          </div>
        </div>
      )}

      {/* 2. AI ETHICS & ANTI-DETERMINISM CHARTER */}
      {page === 'ai_ethics' && (
        <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-10 shadow-2xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
            <Shield className="h-4 w-4" /> {isRtl ? 'منشور اخلاقی' : 'Ethical Charter'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
            {isRtl ? 'منشور اخلاقی هوش مصنوعی و نفی جبرگرایی' : 'AI Ethics & Anti-Determinism Charter'}
          </h1>

          <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              {isRtl
                ? 'ما باور داریم که ابزارهای معنوی و نمادین باید حاکمیت انسانی، تفکر نقادانه و سلامت روانی فرد را تقویت کنند.'
                : 'We believe that spiritual and esoteric tools must empower human sovereignty, critical thinking, and psychological well-being.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-slate-950/60 p-4 border border-violet-900/40">
                <h4 className="font-bold text-amber-300 text-xs uppercase mb-1">
                  {isRtl ? '۱. نفی تقدیرگرایی و اراده آزاد' : '1. Anti-Fatalism & Free Will'}
                </h4>
                <p className="text-xs text-slate-300">
                  {isRtl
                    ? 'تفاسیر نمادها را آینه‌ای برای تفکر می‌دانند، نه پیشگویی‌های اجتناب‌ناپذیر. شما حاکم بر سرنوشت خویش هستید.'
                    : 'Readings explicitly treat symbols as mirrors for reflection, never as rigid or unavoidable prophecies. You remain the sovereign creator of your path.'}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-950/60 p-4 border border-violet-900/40">
                <h4 className="font-bold text-emerald-300 text-xs uppercase mb-1">
                  {isRtl ? '۲. عدم مداخله در پزشکی و مالی' : '2. Non-Medical & Non-Financial Bound'}
                </h4>
                <p className="text-xs text-slate-300">
                  {isRtl
                    ? 'هوش مصنوعی اکیداً از تشخیص بیماری، تجویز درمان‌های پزشکی، یا مشاوره در قمار و ریسک‌های مالی منع شده است.'
                    : 'The AI is strictly barred from diagnosing illnesses, prescribing medical treatments, or advising high-risk gambling/financial speculation.'}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-950/60 p-4 border border-violet-900/40">
                <h4 className="font-bold text-purple-300 text-xs uppercase mb-1">
                  {isRtl ? '۳. لحن مشفقانه و سازنده' : '3. Compassionate Tone'}
                </h4>
                <p className="text-xs text-slate-300">
                  {isRtl
                    ? 'تفاسیر از ترس‌آفرینی و ناامیدی دوری گزیده و بر رشد آگاهانه و هشیاری درونی تمرکز دارند.'
                    : 'Readings avoid fear-mongering and doom-laden narratives, emphasizing psychological integration, mindful growth, and gentle caution.'}
                </p>
              </div>

              <div className="rounded-2xl bg-slate-950/60 p-4 border border-violet-900/40">
                <h4 className="font-bold text-rose-300 text-xs uppercase mb-1">
                  {isRtl ? '۴. اصالت متون و اشعار کهن' : '4. Respect for Sacred Texts'}
                </h4>
                <p className="text-xs text-slate-300">
                  {isRtl
                    ? 'تمام اشعار دیوان حافظ، مولانا و متون نیایش از نسخ معتبر استخراج شده و توسط هوش مصنوعی جعل یا تحریف نمی‌شوند.'
                    : 'All spiritual verses are curated from verified authentic classical sources, never hallucinated or misrepresented by generative algorithms.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. PRIVACY POLICY */}
      {page === 'privacy_policy' && (
        <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-10 shadow-2xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-violet-400">
            <Lock className="h-4 w-4" /> {isRtl ? 'حاکمیت بر داده‌ها' : 'Data Sovereignty'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
            {isRtl ? 'سیاست حفظ حریم خصوصی و حقوق کاربر' : 'Privacy Policy & User Rights'}
          </h1>

          <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              {isRtl
                ? 'اطلاعات تولد، پرسش‌ها و سوابق تفاسیر شما با محرمانگی کامل محافظت می‌شوند.'
                : 'Your personal birth data, questions, and tarot readings are treated with strict confidentiality.'}
            </p>
            <h4 className="font-bold text-slate-100">
              {isRtl ? '۱. داده‌های گردآوری‌شده:' : '1. Data Collected:'}
            </h4>
            <p>
              {isRtl
                ? 'تاریخ تولد، ساعت تولد و نام‌ها تنها برای محاسبه درجات افلاک و ابجد استفاده می‌شوند. اطلاعات شخصی هرگز فروخته نمی‌شود.'
                : 'We collect birth dates, birth times, and name inputs exclusively to calculate ephemeris degrees and numerological values. We do not sell personal data to third parties.'}
            </p>
            <h4 className="font-bold text-slate-100">
              {isRtl ? '۲. حق حذف و انتقال داده‌ها:' : '2. Right to Deletion & Portability:'}
            </h4>
            <p>
              {isRtl
                ? 'شما در هر زمان می‌توانید در بخش «سفر من» تمام تاریخچه خود را استخراج کنید یا آن را برای همیشه پاک نمایید.'
                : 'You have full rights under GDPR and CCPA to export your complete reading journal or permanently delete all stored profile records via the "My Journey" dashboard.'}
            </p>
          </div>
        </div>
      )}

      {/* 4. TERMS OF SERVICE */}
      {page === 'terms_of_service' && (
        <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-10 shadow-2xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
            <BookOpen className="h-4 w-4" /> {isRtl ? 'شرایط استفاده' : 'Legal Terms'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
            {isRtl ? 'شرایط خدمات و تذکر بازتابی' : 'Terms of Service & Entertainment Notice'}
          </h1>

          <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              {isRtl
                ? 'با ورود به اوراکل کیهانی، تصدیق می‌نمایید که تمام نمودارهای نجومی، کارت‌های تاروت، تفاسیر اعداد و تعابیر رویا صرفاً جهت تعمق شخصی، سرگرمی و خودشناسی ارائه می‌گردند.'
                : 'By accessing Celestial Oracle, you acknowledge and agree that all astrological charts, tarot readings, numerological interpretations, and dream decodings are provided for personal entertainment, reflection, and self-discovery purposes only.'}
            </p>
            <p>
              {isRtl
                ? 'دیدگاه‌های این سامانه تحت هیچ عنوان جایگزین توصیه‌های پزشکان دارای مجوز، روان‌پزشکان، مشاوران مالی یا حقوقی نمی‌باشد.'
                : 'Under no circumstances should insights from this platform substitute for advice from licensed physicians, psychiatrists, financial advisors, or attorneys. Users must be at least 18 years of age or possess parental consent to purchase credit packages.'}
            </p>
          </div>
        </div>
      )}

      {/* 5. ADVERTISING DISCLOSURE */}
      {page === 'ad_policy' && (
        <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-10 shadow-2xl space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-400">
            <Sparkles className="h-4 w-4" /> {isRtl ? 'شفافیت مالی' : 'Transparency'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
            {isRtl ? 'سیاست تبلیغات و شفافیت مالی' : 'Advertising & Monetization Disclosure'}
          </h1>

          <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <p>
              {isRtl
                ? 'اوراکل کیهانی ارائه ابزارهای نمادین رایگان خود را از طریق جایگاه‌های استاندارد تبلیغاتی غیرمزاحم و امکان خرید اختیاری بسته‌های اعتباری ویژه حفظ می‌نماید.'
                : 'Celestial Oracle sustains its free symbolic reading tools through non-intrusive banner advertising (Google AdSense compliance) and optional premium credit purchases.'}
            </p>
            <p>
              {isRtl
                ? 'کاربرانی که هرگونه بسته ویژه یا اشتراک نامحدود تهیه نمایند از تجربه کاملاً بدون تبلیغات در سراسر سامانه بهره‌مند خواهند شد.'
                : 'Users who upgrade to any premium credit tier or the Celestial Unlimited Pass enjoy a 100% ad-free experience across the entire sanctuary.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
