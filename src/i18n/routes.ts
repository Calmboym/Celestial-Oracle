// Centralized Route Mapping and Path Translation Engine
import { SupportedLocale } from './types';

export interface RouteDefinition {
  viewId: string;
  slugFa: string; // Persian route (root)
  slugEn: string; // English route (/en/...)
  titleFa: string;
  titleEn: string;
  metaDescFa: string;
  metaDescEn: string;
}

export const ROUTE_DEFINITIONS: RouteDefinition[] = [
  {
    viewId: 'home',
    slugFa: '',
    slugEn: '',
    titleFa: 'سلستیک اوراکل | حکمت آسمان و آیینه‌ی روح',
    titleEn: 'Celestial Oracle | Archetypal Wisdom & Soul Reflection',
    metaDescFa: 'سامانه هوشمند تفال، تاروت ۷۸ کارت، چارت تولد نجومی، علم اعداد و تاملات معنوی.',
    metaDescEn: 'AI-powered astrology, 78-card tarot studio, natal chart ephemeris, and spiritual reflections.'
  },
  {
    viewId: 'daily_fortune',
    slugFa: 'daily',
    slugEn: 'daily',
    titleFa: 'فال و انرژی روزانه | سلستیک اوراکل',
    titleEn: 'Daily Fortune & Alignment | Celestial Oracle',
    metaDescFa: 'دریافت فال روزانه و هماهنگی انرژی نشان ماه تولد با جریان‌های کیهانی.',
    metaDescEn: 'Daily cosmic energy alignment and astrological reflection for your sun sign.'
  },
  {
    viewId: 'tarot_reading',
    slugFa: 'tarot',
    slugEn: 'tarot',
    titleFa: 'استودیو تاروت ۷۸ کارت | سلستیک اوراکل',
    titleEn: 'Tarot Spread Studio | Celestial Oracle',
    metaDescFa: 'چیدمان ۳ کارتی، صلیب سلتی و تحلیل کهن‌الگوهای تاروت با خرد شهودی.',
    metaDescEn: 'Classic 3-card and Celtic Cross tarot spreads with comprehensive archetypal analysis.'
  },
  {
    viewId: 'love_reading',
    slugFa: 'love',
    slugEn: 'love',
    titleFa: 'فال عشق و پیوند دل‌ها | سلستیک اوراکل',
    titleEn: 'Love & Resonance Reading | Celestial Oracle',
    metaDescFa: 'تحلیل رزونانس عاطفی، موانع پنهان و بستر رشد در روابط دونفره.',
    metaDescEn: 'Deep emotional resonance and relationship dynamic reflection.'
  },
  {
    viewId: 'astrology_natal',
    slugFa: 'astrology',
    slugEn: 'astrology',
    titleFa: 'چارت تولد و زایچه نجومی | سلستیک اوراکل',
    titleEn: 'Natal Birth Chart | Celestial Oracle',
    metaDescFa: 'محاسبه دقیق طالع، موقعیت سیارات در خانه‌های دوازده‌گانه و تعادل عناصر چهارگانه.',
    metaDescEn: 'Planetary ephemeris, twelve houses, ascendant sign, and elemental equilibrium calculation.'
  },
  {
    viewId: 'compatibility',
    slugFa: 'compatibility',
    slugEn: 'compatibility',
    titleFa: 'سازگاری ۱۲ نشان زودیاک | سلستیک اوراکل',
    titleEn: 'Zodiac Compatibility | Celestial Oracle',
    metaDescFa: 'سنجش تفاهم، کشش عناصر و زمینه‌های رشد میان دو نشان فلکی زودیاک.',
    metaDescEn: 'Zodiac elemental harmony and interpersonal relationship compatibility analysis.'
  },
  {
    viewId: 'numerology',
    slugFa: 'numerology',
    slugEn: 'numerology',
    titleFa: 'علم اعداد و ارتعاش نام | سلستیک اوراکل',
    titleEn: 'Numerology & Name Vibration | Celestial Oracle',
    metaDescFa: 'محاسبه عدد مسیر زندگی، ارتعاش نام و عدد روح با روش فیثاغورسی و ابجد.',
    metaDescEn: 'Pythagorean Life Path calculation and ancestral name vibrational reduction.'
  },
  {
    viewId: 'dream_interpretation',
    slugFa: 'dreams',
    slugEn: 'dreams',
    titleFa: 'تعبیر و نمادشناسی رویا | سلستیک اوراکل',
    titleEn: 'Dream Symbolism Decoder | Celestial Oracle',
    metaDescFa: 'رمزگشایی تصاویر رویا با کهن‌الگوهای یونگی و نشانه‌های ناخودآگاه.',
    metaDescEn: 'Jungian archetypal dream decoding and subconscious narrative analysis.'
  },
  {
    viewId: 'spiritual_reflection',
    slugFa: 'spiritual',
    slugEn: 'spiritual',
    titleFa: 'حرم تاملات و آیات آرامش‌بخش | سلستیک اوراکل',
    titleEn: 'Spiritual Sanctuary & Verses | Celestial Oracle',
    metaDescFa: 'پناهگاه آرامش و تدبر در آیات حکمت‌آموز همراه با نوای مراقبه‌ای.',
    metaDescEn: 'Contemplative wisdom sanctuary with ambient soundscapes and spiritual verses.'
  },
  {
    viewId: 'tarot_encyclopedia',
    slugFa: 'tarot-encyclopedia',
    slugEn: 'tarot-encyclopedia',
    titleFa: 'فرهنگ کامل ۷۸ کارت تاروت | سلستیک اوراکل',
    titleEn: '78-Card Tarot Encyclopedia | Celestial Oracle',
    metaDescFa: 'دانشنامه جامع نمادها، معانی مستقیم و معکوس تمام ۲۲ آرکانای اعظم و ۵۶ آرکانای صغیر.',
    metaDescEn: 'Complete encyclopedia of 78 tarot cards, symbols, astrology links, and upright/reversed meanings.'
  },
  {
    viewId: 'zodiac_encyclopedia',
    slugFa: 'zodiac-encyclopedia',
    slugEn: 'zodiac-encyclopedia',
    titleFa: 'دانشنامه ۱۲ نشان فلکی زودیاک | سلستیک اوراکل',
    titleEn: '12 Zodiac Signs Guide | Celestial Oracle',
    metaDescFa: 'ویژگی‌های شخصیتی، سیاره حاکم، قوت‌ها و مسیر تکامل روحی ۱۲ نشان منطقة‌البروج.',
    metaDescEn: 'Guide to 12 zodiac astrological signs, personality traits, and elemental alignments.'
  },
  {
    viewId: 'articles',
    slugFa: 'articles',
    slugEn: 'articles',
    titleFa: 'مقالات و آموزه‌های عرفانی | سلستیک اوراکل',
    titleEn: 'Articles & Spiritual Essays | Celestial Oracle',
    metaDescFa: 'مجموعه مقالات تخصصی پیرامون نمادشناسی، تاریخچه تاروت و رشد معنوی.',
    metaDescEn: 'In-depth articles exploring esoteric history, archetypal symbolism, and mindfulness.'
  },
  {
    viewId: 'my_journey',
    slugFa: 'journey',
    slugEn: 'journey',
    titleFa: 'سفر من و دفترچه خودآگاهی | سلستیک اوراکل',
    titleEn: 'My Journey & Journal | Celestial Oracle',
    metaDescFa: 'آرشیو تمام فال‌ها، تحلیل‌های نجومی و یادداشت‌های شخصی شما.',
    metaDescEn: 'Your personal archived readings, elemental balance charts, and reflection history.'
  },
  {
    viewId: 'pricing',
    slugFa: 'pricing',
    slugEn: 'pricing',
    titleFa: 'تهیه اعتبار و عضویت VIP | سلستیک اوراکل',
    titleEn: 'Acquire Credits & VIP Passes | Celestial Oracle',
    metaDescFa: 'بسته‌های افزایش اعتبار و اشتراک بدون تبلیغات با دسترسی نامحدود.',
    metaDescEn: 'Credit bundles and monthly VIP passes with unlimited readings and priority AI routing.'
  },
  {
    viewId: 'how_it_works',
    slugFa: 'how-it-works',
    slugEn: 'how-it-works',
    titleFa: 'سلستیک اوراکل چگونه کار می‌کند؟ | سلستیک اوراکل',
    titleEn: 'How Celestial Oracle Works | Celestial Oracle',
    metaDescFa: 'آشنایی با متدولوژی ترکیب محاسبات نجومی، تاروت و هوش مصنوعی مسئولیت‌پذیر.',
    metaDescEn: 'Methodology uniting astrological ephemerides, tarot archetypes, and responsible AI synthesis.'
  },
  {
    viewId: 'ai_ethics',
    slugFa: 'ai-ethics',
    slugEn: 'ai-ethics',
    titleFa: 'مرام‌نامه و اخلاق هوش مصنوعی | سلستیک اوراکل',
    titleEn: 'AI Ethics & Responsibility | Celestial Oracle',
    metaDescFa: 'اصول عدم قطعیت‌گرایی جعلی، حفظ سلامت روان و شفافیت هوش مصنوعی در سلستیک اوراکل.',
    metaDescEn: 'Ethical guidelines, probabilistic boundaries, and mental wellness commitments.'
  },
  {
    viewId: 'privacy_policy',
    slugFa: 'privacy',
    slugEn: 'privacy',
    titleFa: 'سیاست حفظ حریم خصوصی | سلستیک اوراکل',
    titleEn: 'Privacy Policy | Celestial Oracle',
    metaDescFa: 'تعهد به حفظ امنیت داده‌های هویتی، تولد و تاریخچه فال مطابق استانداردهای GDPR.',
    metaDescEn: 'GDPR-compliant data protection, zero third-party selling, and user erasure rights.'
  },
  {
    viewId: 'terms_of_service',
    slugFa: 'terms',
    slugEn: 'terms',
    titleFa: 'شرایط و قوانین استفاده | سلستیک اوراکل',
    titleEn: 'Terms of Service | Celestial Oracle',
    metaDescFa: 'قوانین و شرایط استفاده از خدمات سرگرمی و معنوی سلستیک اوراکل.',
    metaDescEn: 'Terms and conditions governing the use of Celestial Oracle reflective services.'
  },
  {
    viewId: 'ad_policy',
    slugFa: 'ad-policy',
    slugEn: 'ad-policy',
    titleFa: 'خط‌مشی تبلیغات شفاف | سلستیک اوراکل',
    titleEn: 'Advertising Policy | Celestial Oracle',
    metaDescFa: 'سیاست عدم تداخل تبلیغات با آرامش کاربر و گزینه تجربه کاملاً بدون تبلیغ.',
    metaDescEn: 'Ethical ad placement standards and instant ad-free upgrade options.'
  },
  {
    viewId: 'admin',
    slugFa: 'admin',
    slugEn: 'admin',
    titleFa: 'سامانه مدیریت مرکزی | سلستیک اوراکل',
    titleEn: 'Admin Command Center | Celestial Oracle',
    metaDescFa: 'پنل مدیریت و پایش عملکرد پلتفرم سلستیک اوراکل.',
    metaDescEn: 'Administrative dashboard for platform telemetry and content management.'
  }
];

export interface ParsedRoute {
  locale: SupportedLocale;
  viewId: string;
  articleSlug?: string;
}

/**
 * Parses any incoming URL pathname into the corresponding locale, viewId, and article parameter.
 * Default is ALWAYS Persian ('fa') at root. English is at '/en/...'.
 */
export function parsePathname(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  
  // Check if English route
  if (clean === '/en' || clean.startsWith('/en/')) {
    const sub = clean === '/en' ? '' : clean.replace(/^\/en\//, '');
    
    // Check article detail
    if (sub.startsWith('articles/') && sub.length > 'articles/'.length) {
      const slug = sub.replace(/^articles\//, '');
      return { locale: 'en', viewId: 'article_detail', articleSlug: slug };
    }

    const matched = ROUTE_DEFINITIONS.find((r) => r.slugEn === sub);
    if (matched) {
      return { locale: 'en', viewId: matched.viewId };
    }
    return { locale: 'en', viewId: 'home' };
  }

  // Persian route (Root)
  const sub = clean === '/' ? '' : clean.replace(/^\//, '');

  if (sub.startsWith('articles/') && sub.length > 'articles/'.length) {
    const slug = sub.replace(/^articles\//, '');
    return { locale: 'fa', viewId: 'article_detail', articleSlug: slug };
  }

  const matched = ROUTE_DEFINITIONS.find((r) => r.slugFa === sub);
  if (matched) {
    return { locale: 'fa', viewId: matched.viewId };
  }

  return { locale: 'fa', viewId: 'home' };
}

/**
 * Builds the canonical path for a given view and locale.
 * Persian produces root URLs (e.g. /tarot), English produces /en/... (e.g. /en/tarot).
 */
export function buildPath(viewId: string, locale: SupportedLocale, articleSlug?: string): string {
  if (viewId === 'article_detail' && articleSlug) {
    return locale === 'en' ? `/en/articles/${articleSlug}` : `/articles/${articleSlug}`;
  }

  const def = ROUTE_DEFINITIONS.find((r) => r.viewId === viewId);
  if (!def) {
    return locale === 'en' ? '/en' : '/';
  }

  if (locale === 'en') {
    return def.slugEn === '' ? '/en' : `/en/${def.slugEn}`;
  }

  // Persian
  return def.slugFa === '' ? '/' : `/${def.slugFa}`;
}

/**
 * Converts a current URL to the target locale while preserving the active page/context.
 */
export function switchLocalePath(currentPathname: string, targetLocale: SupportedLocale): string {
  const parsed = parsePathname(currentPathname);
  return buildPath(parsed.viewId, targetLocale, parsed.articleSlug);
}

/**
 * Returns metadata (title, description) for the active route.
 */
export function getRouteMetadata(viewId: string, locale: SupportedLocale, articleTitle?: string) {
  const def = ROUTE_DEFINITIONS.find((r) => r.viewId === viewId);
  if (!def) {
    return {
      title: locale === 'fa' ? 'سلستیک اوراکل' : 'Celestial Oracle',
      description: locale === 'fa' ? 'سامانه هوشمند تفال و خودآگاهی' : 'AI-powered archetypal wisdom'
    };
  }

  if (viewId === 'article_detail' && articleTitle) {
    return {
      title: locale === 'fa' ? `${articleTitle} | دانشنامه سلستیک اوراکل` : `${articleTitle} | Celestial Oracle Articles`,
      description: def.metaDescFa
    };
  }

  return {
    title: locale === 'fa' ? def.titleFa : def.titleEn,
    description: locale === 'fa' ? def.metaDescFa : def.metaDescEn
  };
}
