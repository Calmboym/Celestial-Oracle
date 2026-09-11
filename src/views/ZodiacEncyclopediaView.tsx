// 12 Zodiac Signs Astrological Encyclopedia
import React, { useState } from 'react';
import { Sun, Moon, Flame, Wind, Droplets, Mountain, Compass, Sparkles } from 'lucide-react';
import { useI18n } from '../i18n';

interface LocalizedZodiacProfile {
  nameEn: string;
  nameFa: string;
  symbol: string;
  elementEn: string;
  elementFa: string;
  modalityEn: string;
  modalityFa: string;
  rulingPlanetEn: string;
  rulingPlanetFa: string;
  tarotCardEn: string;
  tarotCardFa: string;
  datesEn: string;
  datesFa: string;
  traitsEn: string[];
  traitsFa: string[];
  strengthsEn: string[];
  strengthsFa: string[];
  growthLessonsEn: string[];
  growthLessonsFa: string[];
  descriptionEn: string;
  descriptionFa: string;
}

const ZODIAC_DATA: LocalizedZodiacProfile[] = [
  {
    nameEn: 'Aries',
    nameFa: 'حمل (فروردین)',
    symbol: '♈ قوچ',
    elementEn: 'Fire',
    elementFa: 'آتش',
    modalityEn: 'Cardinal',
    modalityFa: 'پیشرو (منقلب)',
    rulingPlanetEn: 'Mars',
    rulingPlanetFa: 'مریخ (بهرام)',
    tarotCardEn: 'The Emperor (IV)',
    tarotCardFa: 'امپراتور (IV)',
    datesEn: 'March 21 – April 19',
    datesFa: '۱ فروردین – ۳۱ فروردین',
    traitsEn: ['Courageous', 'Pioneering', 'Passionate', 'Direct'],
    traitsFa: ['شجاع', 'پیشگام', 'پرشور', 'صریح و قاطع'],
    strengthsEn: ['Fearless initiation', 'Catalytic momentum', 'Authenticity'],
    strengthsFa: ['آغازگری بی‌باکانه', 'تکانه و شتاب قدرتمند', 'اصالت و بی‌پروایی'],
    growthLessonsEn: ['Cultivating patience', 'Active listening before reacting'],
    growthLessonsFa: ['پرورش شکیبایی و ژرف‌اندیشی', 'گوش سپردن فعال پیش از اقدام'],
    descriptionEn: 'The first sign of the zodiac represents the spark of primal life and sovereign courage.',
    descriptionFa: 'نخستین نشان زودیاک، تجلی‌بخش شراره حیات نخستین، اراده حاکمیت و شجاعت پیشگامی در هستی است.'
  },
  {
    nameEn: 'Taurus',
    nameFa: 'ثور (اردیبهشت)',
    symbol: '♉ گاو نر',
    elementEn: 'Earth',
    elementFa: 'خاک',
    modalityEn: 'Fixed',
    modalityFa: 'ثابت',
    rulingPlanetEn: 'Venus',
    rulingPlanetFa: 'زهره (ناهید)',
    tarotCardEn: 'The Hierophant (V)',
    tarotCardFa: 'پاپ اعظم (V)',
    datesEn: 'April 20 – May 20',
    datesFa: '۱ اردیبهشت – ۳۱ اردیبهشت',
    traitsEn: ['Grounded', 'Sensual', 'Patient', 'Loyal'],
    traitsFa: ['استوار و ریشه‌دار', 'زیبادوست', 'صبور', 'وفادار'],
    strengthsEn: ['Unshakeable stability', 'Artistic appreciation', 'Perseverance'],
    strengthsFa: ['پایداری تزلزل‌ناپذیر', 'درک عمیق زیبایی و هنر', 'پشتکار فراوان'],
    growthLessonsEn: ['Releasing rigid resistance to change', 'Practicing detachment'],
    growthLessonsFa: ['رهایی از سرسختی در برابر تحول', 'تمرین عدم وابستگی مادی'],
    descriptionEn: 'Taurus anchors spiritual ideals into tangible, enduring beauty and physical devotion.',
    descriptionFa: 'ثور آرمان‌های معنوی را در کالبد زیبایی پایدار مادی، وفاداری عمیق و ثبات آرام‌بخش تجسم می‌بخشد.'
  },
  {
    nameEn: 'Gemini',
    nameFa: 'جوزا (خرداد)',
    symbol: '♊ دوپیکر',
    elementEn: 'Air',
    elementFa: 'هوا',
    modalityEn: 'Mutable',
    modalityFa: 'متغیر (مجسد)',
    rulingPlanetEn: 'Mercury',
    rulingPlanetFa: 'عطارد (تیر)',
    tarotCardEn: 'The Lovers (VI)',
    tarotCardFa: 'عاشقان (VI)',
    datesEn: 'May 21 – June 20',
    datesFa: '۱ خرداد – ۳۱ خرداد',
    traitsEn: ['Curious', 'Adaptable', 'Articulate', 'Witty'],
    traitsFa: ['کنجکاو', 'انعطاف‌پذیر', 'فصیح و سخنور', 'تیزهوش'],
    strengthsEn: ['Connecting diverse ideas', 'Linguistic eloquence', 'Mental agility'],
    strengthsFa: ['پیوند دادن اندیشه‌های گوناگون', 'بلاغت زبانی', 'چابکی شگرف ذهنی'],
    growthLessonsEn: ['Deepening concentration', 'Avoiding intellectual superficiality'],
    growthLessonsFa: ['تمرکز بر ژرفا به جای گستردگی سطحی', 'پرهیز از پراکندگی افکار'],
    descriptionEn: 'Gemini serves as the celestial messenger weaving bridges across human thoughts.',
    descriptionFa: 'جوزا پیک هوشمند کیهانی است که پل‌های ارتباط و تفکر را میان افکار و ادراکات انسانی پدید می‌آورد.'
  },
  {
    nameEn: 'Cancer',
    nameFa: 'سرطان (تیر)',
    symbol: '♋ خرچنگ',
    elementEn: 'Water',
    elementFa: 'آب',
    modalityEn: 'Cardinal',
    modalityFa: 'پیشرو (منقلب)',
    rulingPlanetEn: 'Moon',
    rulingPlanetFa: 'ماه (قمر)',
    tarotCardEn: 'The Chariot (VII)',
    tarotCardFa: 'ارابه (VII)',
    datesEn: 'June 21 – July 22',
    datesFa: '۱ تیر – ۳۱ تیر',
    traitsEn: ['Intuitive', 'Nurturing', 'Protective', 'Empathetic'],
    traitsFa: ['شهودی', 'مهرپرور', 'محافظ و همدل', 'پراحساس'],
    strengthsEn: ['Profound emotional intelligence', 'Sacred hospitality', 'Ancestral memory'],
    strengthsFa: ['هوش عاطفی عمیق', 'پناهگاه امن روحی', 'حافظه باطنی و نیاکانی'],
    growthLessonsEn: ['Protecting energetic boundaries', 'Releasing past resentments'],
    growthLessonsFa: ['حفظ مرزهای انرژی فردی', 'رهاسازی کینه‌ها و خاطرات گذشته'],
    descriptionEn: 'Cancer represents the primordial womb of emotional sanctuary and empathetic memory.',
    descriptionFa: 'سرطان زهدان پاک پناهگاه عاطفی، حافظه نیاکان و درک شهودی عمیق از پیوندهای روحی است.'
  },
  {
    nameEn: 'Leo',
    nameFa: 'اسد (مرداد)',
    symbol: '♌ شیر',
    elementEn: 'Fire',
    elementFa: 'آتش',
    modalityEn: 'Fixed',
    modalityFa: 'ثابت',
    rulingPlanetEn: 'Sun',
    rulingPlanetFa: 'خورشید (شمس)',
    tarotCardEn: 'Strength (VIII)',
    tarotCardFa: 'قدرت و تسلط (VIII)',
    datesEn: 'July 23 – August 22',
    datesFa: '۱ مرداد – ۳۱ مرداد',
    traitsEn: ['Radiant', 'Generous', 'Creative', 'Magnanimous'],
    traitsFa: ['درخشان', 'سخاوتمند', 'خلاق و باابهت', 'بزرگ‌منش'],
    strengthsEn: ['Heart-centered leadership', 'Inspirational warmth', 'Creative expression'],
    strengthsFa: ['رهبری از صمیم قلب', 'گرما و انگیزش‌بخشی', 'بیان شکوهمند خلاقانه'],
    growthLessonsEn: ['Overcoming validation dependency', 'Humility in collaboration'],
    growthLessonsFa: ['پرهیز از وابستگی به تحسین دیگران', 'فروتنی در کار جمعی'],
    descriptionEn: 'Leo radiates the golden solar consciousness of joy, devotion, and dramatic creativity.',
    descriptionFa: 'اسد آگاهی زرین خورشیدی، اصالت قلب، گرمابخشی به اطرافیان و شوکت آفرینش را متجلی می‌سازد.'
  },
  {
    nameEn: 'Virgo',
    nameFa: 'سنبله (شهریور)',
    symbol: '♍ دوشیزه / خوشه',
    elementEn: 'Earth',
    elementFa: 'خاک',
    modalityEn: 'Mutable',
    modalityFa: 'متغیر (مجسد)',
    rulingPlanetEn: 'Mercury',
    rulingPlanetFa: 'عطارد (تیر)',
    tarotCardEn: 'The Hermit (IX)',
    tarotCardFa: 'درویش و سالک (IX)',
    datesEn: 'August 23 – September 22',
    datesFa: '۱ شهریور – ۳۱ شهریور',
    traitsEn: ['Discerning', 'Devoted', 'Analytical', 'Healing'],
    traitsFa: ['دقیق و نقاد', 'فداکار', 'تحلیل‌گر', 'شفابخش'],
    strengthsEn: ['Precision craftsmanship', 'Holistic wellness', 'Selfless service'],
    strengthsFa: ['ظرافت و استادی در کار', 'دانش سلامت کل‌نگر', 'خدمت خالصانه'],
    growthLessonsEn: ['Releasing perfectionist self-criticism', 'Trusting organic flow'],
    growthLessonsFa: ['رهایی از وسواس کمال‌گرایی', 'اعتماد به جریان طبیعی رخدادها'],
    descriptionEn: 'Virgo refines matter through meticulous service, discernment, and practical alchemy.',
    descriptionFa: 'سنبله با صیقل دادن جزئیات و خدمت خاضعانه، ماده را به خلوص معنوی و نظم الهی ارتقا می‌دهد.'
  },
  {
    nameEn: 'Libra',
    nameFa: 'میزان (مهر)',
    symbol: '♎ ترازو',
    elementEn: 'Air',
    elementFa: 'هوا',
    modalityEn: 'Cardinal',
    modalityFa: 'پیشرو (منقلب)',
    rulingPlanetEn: 'Venus',
    rulingPlanetFa: 'زهره (ناهید)',
    tarotCardEn: 'Justice (XI)',
    tarotCardFa: 'عدالت (XI)',
    datesEn: 'September 23 – October 22',
    datesFa: '۱ مهر – ۳۰ مهر',
    traitsEn: ['Harmonious', 'Diplomatic', 'Aesthetic', 'Fair-minded'],
    traitsFa: ['هماهنگ‌جو', 'دیپلماتیک', 'زیباشناس', 'عدالت‌محور'],
    strengthsEn: ['Mediating conflict', 'Aesthetic sophistication', 'Relational equity'],
    strengthsFa: ['میانجی‌گری در اختلافات', 'ظرافت زیباشناختی', 'انصاف و توازن روابط'],
    growthLessonsEn: ['Asserting personal desires without fear of discord', 'Decisiveness'],
    growthLessonsFa: ['تصمیم‌گیری قاطعانه', 'بیان صریح خواسته‌ها بدون ترس از عدم توازن'],
    descriptionEn: 'Libra seeks the sacred equilibrium of cosmic justice, aesthetic beauty, and partnership.',
    descriptionFa: 'میزان در پی تعادل کیهانی، هماهنگی روح، عدالت قدسی و هم‌افزایی عاشقانه‌ی ارواح است.'
  },
  {
    nameEn: 'Scorpio',
    nameFa: 'عقرب (آبان)',
    symbol: '♏ کژدم / سیمرغ',
    elementEn: 'Water',
    elementFa: 'آب',
    modalityEn: 'Fixed',
    modalityFa: 'ثابت',
    rulingPlanetEn: 'Pluto / Mars',
    rulingPlanetFa: 'پلوتو / مریخ',
    tarotCardEn: 'Death (XIII)',
    tarotCardFa: 'دگرگونی و مرگ (XIII)',
    datesEn: 'October 23 – November 21',
    datesFa: '۱ آبان – ۳۰ آبان',
    traitsEn: ['Intense', 'Transformative', 'Perceptive', 'Magnetic'],
    traitsFa: ['ژرف و عمیق', 'متحول‌کننده', 'نافذ', 'مغناطیسی'],
    strengthsEn: ['Transmuting psychological shadows', 'Unwavering loyalty', 'Depth perception'],
    strengthsFa: ['کیمیاگری سایه‌های روانی', 'وفاداری پایدار', 'بصیرت فوق‌العاده نافذ'],
    growthLessonsEn: ['Surrendering compulsive control', 'Opening to vulnerable trust'],
    growthLessonsFa: ['واگذاری کنترل‌گری وسواسی', 'گشودگی به اعتماد صمیمانه'],
    descriptionEn: 'Scorpio journeys into the transformative underworld to birth the radiant phoenix.',
    descriptionFa: 'عقرب سفر به تاریکی‌های درون برای تولد دوباره سیمرغ روشنایی و کیمیای دگرگونی روحی است.'
  },
  {
    nameEn: 'Sagittarius',
    nameFa: 'قوس (آذر)',
    symbol: '♐ کماندار',
    elementEn: 'Fire',
    elementFa: 'آتش',
    modalityEn: 'Mutable',
    modalityFa: 'متغیر (مجسد)',
    rulingPlanetEn: 'Jupiter',
    rulingPlanetFa: 'مشتری (برجیس)',
    tarotCardEn: 'Temperance (XIV)',
    tarotCardFa: 'اعتدال و کیمیاگری (XIV)',
    datesEn: 'November 22 – December 21',
    datesFa: '۱ آذر – ۳۰ آذر',
    traitsEn: ['Philosophical', 'Expansive', 'Optimistic', 'Free-spirited'],
    traitsFa: ['فیلسوف‌منش', 'افق‌گستر', 'خوش‌بین', 'آزاداندیش'],
    strengthsEn: ['Synthesizing spiritual wisdom', 'Unbounded optimism', 'Global vision'],
    strengthsFa: ['ترکیب حکمت‌های معنوی', 'امیدبخشی بی‌پایان', 'دیدگاه کلان جهانی'],
    growthLessonsEn: ['Honoring meticulous details', 'Exercising tactful communication'],
    growthLessonsFa: ['توجه به جزئیات اجرایی', 'مراعات مصلحت در بیان حقایق'],
    descriptionEn: 'Sagittarius shoots the arrow of philosophical truth across the horizon of human understanding.',
    descriptionFa: 'قوس تیر حقیقت، حکمت و جستجوی معنای بنیادین زندگی را به دوردست‌ترین افق‌ها پرتاب می‌کند.'
  },
  {
    nameEn: 'Capricorn',
    nameFa: 'جدی (دی)',
    symbol: '♑ بز دریایی',
    elementEn: 'Earth',
    elementFa: 'خاک',
    modalityEn: 'Cardinal',
    modalityFa: 'پیشرو (منقلب)',
    rulingPlanetEn: 'Saturn',
    rulingPlanetFa: 'زحل (کیوان)',
    tarotCardEn: 'The Devil (XV)',
    tarotCardFa: 'شیطان و آزمون ماده (XV)',
    datesEn: 'December 22 – January 19',
    datesFa: '۱ دی – ۳۰ دی',
    traitsEn: ['Disciplined', 'Strategic', 'Patient', 'Masterful'],
    traitsFa: ['منضبط', 'راهبردی', 'شکیبا', 'مسلط و باوقار'],
    strengthsEn: ['Architecting enduring legacies', 'Pragmatic resilience', 'Integrity'],
    strengthsFa: ['بنا نهادن میراث‌های ماندگار', 'تاب‌آوری عمل‌گرایانه', 'استواری اخلاقی'],
    growthLessonsEn: ['Allowing softness and playfulness', 'Recognizing worth beyond achievements'],
    growthLessonsFa: ['پذیرش نشاط و سبکی روح', 'ارزش‌گذاری به خویشتن فراتر از دستاوردها'],
    descriptionEn: 'Capricorn climbs the mountain of material mastery to anchor durable spiritual wisdom.',
    descriptionFa: 'جدی از صخره‌های استقامت بالا می‌رود تا عزم راسخ، انضباط معنوی و حکمت آزموده را بر زمین مستقر سازد.'
  },
  {
    nameEn: 'Aquarius',
    nameFa: 'دلو (بهمن)',
    symbol: '♒ آب‌ریز',
    elementEn: 'Air',
    elementFa: 'هوا',
    modalityEn: 'Fixed',
    modalityFa: 'ثابت',
    rulingPlanetEn: 'Uranus / Saturn',
    rulingPlanetFa: 'اورانوس / زحل',
    tarotCardEn: 'The Star (XVII)',
    tarotCardFa: 'ستاره و امید (XVII)',
    datesEn: 'January 20 – February 18',
    datesFa: '۱ بهمن – ۲۹ بهمن',
    traitsEn: ['Visionary', 'Humanitarian', 'Original', 'Independent'],
    traitsFa: ['آینده‌نگر', 'انسان‌دوست', 'نوآور', 'مستقل و پیشرو'],
    strengthsEn: ['Architecting collective liberation', 'Innovative foresight', 'Unbiased truth'],
    strengthsFa: ['پیشگامی در رهایی جمعی', 'بینش آینده‌نگرانه', 'جستجوی بی‌تعصب حقیقت'],
    growthLessonsEn: ['Integrating emotional warmth with intellectual ideals'],
    growthLessonsFa: ['پیوند دادن گرمای عاطفی با آرمان‌های خردورزانه'],
    descriptionEn: 'Aquarius pours the crystalline waters of collective consciousness and progressive vision.',
    descriptionFa: 'دلو زلال‌ترین آب‌های آگاهی کیهانی، برابری انسانی و نوآوری‌های دگرگون‌کننده را جاری می‌سازد.'
  },
  {
    nameEn: 'Pisces',
    nameFa: 'حوت (اسفند)',
    symbol: '♓ دو ماهی',
    elementEn: 'Water',
    elementFa: 'آب',
    modalityEn: 'Mutable',
    modalityFa: 'متغیر (مجسد)',
    rulingPlanetEn: 'Neptune / Jupiter',
    rulingPlanetFa: 'نپتون / مشتری',
    tarotCardEn: 'The Moon (XVIII)',
    tarotCardFa: 'ماه و اشراق (XVIII)',
    datesEn: 'February 19 – March 20',
    datesFa: '۱ اسفند – ۲۹ اسفند',
    traitsEn: ['Mystical', 'Compassionate', 'Boundless', 'Artistic'],
    traitsFa: ['عارف‌مسلک', 'رحیم و دل‌رحم', 'بی‌مرز', 'هنرمند و شهودی'],
    strengthsEn: ['Universal empathy', 'Channeled artistic inspiration', 'Transcendence'],
    strengthsFa: ['همدلی کیهانی', 'الهام ناب هنری', 'تعالی و اتصال به کل'],
    growthLessonsEn: ['Anchoring firm personal boundaries', 'Preventing escapism'],
    growthLessonsFa: ['تحکیم مرزهای واقع‌گرایانه', 'پرهیز از فرار از واقعیت'],
    descriptionEn: 'Pisces is the mystical ocean where all individual boundaries dissolve into divine unity.',
    descriptionFa: 'حوت اقیانوس بی‌کران عرفان است؛ جایی که مرزهای فردی در وحدت وجود و عشق الهی محو می‌شوند.'
  }
];

export const ZodiacEncyclopediaView: React.FC = () => {
  const { t, isRtl } = useI18n();
  const [selectedZodiac, setSelectedZodiac] = useState<LocalizedZodiacProfile>(ZODIAC_DATA[3]); // Cancer default

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8 animate-in fade-in">
      <div className="text-center space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-900/60 text-amber-300 border border-violet-700/50">
          <Compass className="h-6 w-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 gold-gradient-text">
          {t('zodiac.title')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          {isRtl
            ? 'شناخت عمیق ۱۲ نشان زودیاک، کهن‌الگوهای فلکی، عناصر اربعه، حاکمان سیاره‌ای و تناظرات عرفانی تاروت.'
            : 'Explore the profound psychological and spiritual dimensions of each astrological sign.'}
        </p>
      </div>

      {/* 12 SIGNS SELECTOR PILLS */}
      <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2">
        {ZODIAC_DATA.map((z) => (
          <button
            key={z.nameEn}
            onClick={() => setSelectedZodiac(z)}
            className={`rounded-2xl p-2.5 text-center transition-all border cursor-pointer ${
              selectedZodiac.nameEn === z.nameEn
                ? 'border-amber-400 bg-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.2)]'
                : 'border-violet-900/40 bg-slate-950/60 hover:border-violet-700'
            }`}
          >
            <span className="text-xs font-bold text-slate-100 block truncate">
              {isRtl ? z.nameFa.split(' ')[0] : z.nameEn}
            </span>
            <span className="text-[10px] text-slate-400 block">
              {isRtl ? z.elementFa : z.elementEn}
            </span>
          </button>
        ))}
      </div>

      {/* DETAILED SIGN SPOTLIGHT */}
      <div className="rounded-3xl border border-violet-800/40 bg-[#0e1124]/90 p-6 sm:p-10 shadow-2xl space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-violet-900/40 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              {selectedZodiac.symbol} • {isRtl ? selectedZodiac.datesFa : selectedZodiac.datesEn}
            </span>
            <h2 className="text-3xl font-extrabold text-slate-100 gold-gradient-text mt-1">
              {isRtl ? selectedZodiac.nameFa : selectedZodiac.nameEn}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-amber-950/60 px-3 py-1 text-amber-300 border border-amber-500/30">
              {isRtl ? `عنصر: ${selectedZodiac.elementFa}` : `Element: ${selectedZodiac.elementEn}`}
            </span>
            <span className="rounded-full bg-violet-950/60 px-3 py-1 text-violet-300 border border-violet-800/40">
              {isRtl ? `کیفیت: ${selectedZodiac.modalityFa}` : `Modality: ${selectedZodiac.modalityEn}`}
            </span>
            <span className="rounded-full bg-slate-900 px-3 py-1 text-slate-200 border border-slate-700">
              {isRtl ? `کوکب حاکم: ${selectedZodiac.rulingPlanetFa}` : `Ruler: ${selectedZodiac.rulingPlanetEn}`}
            </span>
          </div>
        </div>

        <p className={`text-base text-slate-200 leading-relaxed italic ${isRtl ? 'border-r-2 border-amber-400 pr-4' : 'border-l-2 border-amber-400 pl-4'}`}>
          "{isRtl ? selectedZodiac.descriptionFa : selectedZodiac.descriptionEn}"
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-5 space-y-2">
            <span className="font-bold uppercase tracking-wider text-emerald-300 block">
              {isRtl ? '✨ نقاط قوت و ارتعاشات متعالی' : '✨ Core Strengths'}
            </span>
            <ul className="space-y-1.5 text-slate-200 list-disc list-inside">
              {(isRtl ? selectedZodiac.strengthsFa : selectedZodiac.strengthsEn).map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-5 space-y-2">
            <span className="font-bold uppercase tracking-wider text-amber-300 block">
              {isRtl ? '🌱 درس‌های تکامل و رشد روحی' : '🌱 Evolutionary Growth Lessons'}
            </span>
            <ul className="space-y-1.5 text-slate-200 list-disc list-inside">
              {(isRtl ? selectedZodiac.growthLessonsFa : selectedZodiac.growthLessonsEn).map((g, idx) => (
                <li key={idx}>{g}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-purple-500/30 bg-purple-950/20 p-5 space-y-2">
            <span className="font-bold uppercase tracking-wider text-purple-300 block">
              {isRtl ? '🔮 تناظر با کارت تاروت' : '🔮 Sacred Tarot Association'}
            </span>
            <p className="text-slate-100 font-bold text-sm">
              {isRtl ? selectedZodiac.tarotCardFa : selectedZodiac.tarotCardEn}
            </p>
            <p className="text-slate-400 text-[11px] leading-relaxed pt-1">
              {isRtl
                ? 'دارای پیوند نمادین عمیق با کهن‌الگوی این کارت آرکانای اعظم در حکمت باطنی.'
                : 'Shares deep symbolic and philosophical correspondence with this major arcana archetype.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
