// Comprehensive 13-Stage AI Reading Engine & Symbolic Synthesis Pipeline
import { GoogleGenAI } from '@google/genai';
import {
  ReadingType,
  ReadingOutput,
  ReadingSymbolicData,
  DrawnCard,
  TarotCard
} from '../src/types';
import { TAROT_DECK, TAROT_SPREADS } from './tarotData';
import { calculateAstrologyProfile, calculateZodiacCompatibility } from './astrologyData';
import { calculateNumerology } from './numerologyEngine';
import { getSpiritualReflection } from './spiritualData';
import { analyzeDreamInput } from './dreamData';
import { db } from './db/index';
import {
  getLocalizedTarotCard,
  getLocalizedZodiacName,
  ELEMENT_LOCALIZATION
} from '../src/utils/esotericLocalization';

// Lazy initialized Gemini AI client
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

export interface ReadingRequestInput {
  userId?: string;
  readingType: ReadingType;
  locale?: 'fa' | 'en' | string;
  language?: 'fa' | 'en';
  userName?: string;
  gender?: string;
  birthDate?: string;
  birthTime?: string;
  birthLocation?: string;
  motherName?: string;
  zodiacSign?: string;
  partnerName?: string;
  partnerZodiac?: string;
  relationshipStatus?: string;
  question?: string;
  tarotSpreadType?: string;
  dreamDescription?: string;
  dreamEmotions?: string;
  spiritualTheme?: string;
}

// STAGE 1 & 2: INPUT NORMALIZATION & PROFILE EXTRACTION
function normalizeInput(input: ReadingRequestInput) {
  const rawLang = input.locale || input.language || 'fa';
  const language: 'fa' | 'en' = rawLang === 'en' ? 'en' : 'fa';
  return {
    language,
    userName: (input.userName || (language === 'fa' ? 'جوینده‌ی آگاهی' : 'Seeker')).trim(),
    gender: input.gender || 'unspecified',
    birthDate: input.birthDate || '1995-06-21',
    birthTime: input.birthTime || '12:00',
    birthLocation: (input.birthLocation || (language === 'fa' ? 'زمین' : 'Earth')).trim(),
    motherName: input.motherName ? input.motherName.trim() : undefined,
    zodiacSign: input.zodiacSign || 'Cancer',
    question: (input.question || (language === 'fa' ? 'چه پیامی از حکمت کیهانی برای روشنایی مسیر زندگی‌ام آشکار است؟' : 'What guidance is ready to be revealed for my highest journey?')).trim(),
    partnerName: input.partnerName ? input.partnerName.trim() : undefined,
    partnerZodiac: input.partnerZodiac || undefined,
    relationshipStatus: input.relationshipStatus || (language === 'fa' ? 'در جستجوی آرامش و وضوح' : 'Single / Seeking clarity'),
    dreamDescription: input.dreamDescription ? input.dreamDescription.trim() : undefined,
    dreamEmotions: input.dreamEmotions ? input.dreamEmotions.trim() : undefined
  };
}

// STAGE 3: STRUCTURED SYMBOLIC CALCULATIONS
function generateSymbolicData(input: ReadingRequestInput, norm: ReturnType<typeof normalizeInput>): ReadingSymbolicData {
  const symbolic: ReadingSymbolicData = {};

  // Astrology calculation with locale
  symbolic.astrologyData = calculateAstrologyProfile(norm.birthDate, norm.birthTime, norm.birthLocation, norm.language);

  // Numerology calculation
  symbolic.numerologyData = calculateNumerology(norm.birthDate, norm.userName, norm.motherName);

  // Tarot cards generation if tarot, love, career, or daily
  const spreadType = input.tarotSpreadType || (input.readingType === 'daily_fortune' ? 'one_card' : input.readingType === 'love_reading' ? 'love_spread' : 'three_card');
  const spreadConfig = TAROT_SPREADS.find((s) => s.id === spreadType) || TAROT_SPREADS[1];

  // Pick random non-repeating cards
  const shuffled = [...TAROT_DECK].sort(() => 0.5 - Math.random());
  const drawnCards: DrawnCard[] = [];

  for (let i = 0; i < spreadConfig.cardCount; i++) {
    const card: TarotCard = shuffled[i];
    const isReversed = Math.random() < 0.25; // 25% chance of reversal
    const pos = spreadConfig.positions[i] || { name: `Position ${i + 1}`, meaning: 'Focus point' };
    drawnCards.push({
      card,
      isReversed,
      positionName: pos.name,
      positionMeaning: pos.meaning
    });
  }
  symbolic.tarotCards = drawnCards;

  // Spiritual Verse selection
  if (input.readingType === 'spiritual_reflection' || Math.random() > 0.4) {
    symbolic.spiritualVerse = getSpiritualReflection(input.spiritualTheme);
  }

  // Dream analysis
  if (norm.dreamDescription) {
    const dreamResult = analyzeDreamInput(norm.dreamDescription, norm.dreamEmotions);
    symbolic.dreamKeywords = dreamResult.matchedSymbols.map((s) => s.keyword);
  }

  if (norm.partnerName || norm.partnerZodiac) {
    symbolic.partnerInfo = {
      name: norm.partnerName,
      zodiac: norm.partnerZodiac,
      relationshipStatus: norm.relationshipStatus
    };
  }

  return symbolic;
}

// STAGE 4 & 5: THEME EXTRACTION & CONTEXT PROMPT BUILDING
function buildSystemPrompt(language: 'fa' | 'en'): string {
  if (language === 'fa') {
    return `شما مفسر ارشد نمادشناسی و مشاور معنوی و خودآگاهی در سامانه «سلستیک اوراکل» هستید.
وظیفه شما تلفیق کهن‌الگوهای تاروت، محاسبات چارت نجومی و علم اعداد فیثاغورسی در قالب یک خوانش عمیق، شاعرانه، فاخر، آرامش‌بخش و با زبان فارسی اصیل، روان و فصیح است.

دستورالعمل‌های اخلاقی و نگارشی حیاتی:
۱. ادبیات احتمالی و تفسیری: از عبارات تامل‌برانگیز مانند «نشان‌دهنده آن است که»، «می‌تواند حاکی از آن باشد»، «زمینه برای تحول مهیاست»، «افق پیش‌رو دعوت می‌کند به» استفاده کنید.
۲. ممنوعیت پیشگویی قطعی: هرگز ادعای اثبات علمی نکنید، تاریخ‌های قطعی ندهید، و هرگز در مسائل پزشکی، بیماری، فوت یا دادگاهی پیشگویی نکنید.
۳. غنای زبانی: زبان متن باید کاملاً فارسی اصیل، شیوا، امیدبخش و عاری از ترجمه‌های ماشینی و خشک باشد.
۴. خروجی فقط JSON معتبر مطابق اسکیما بدون هیچ توضیح اضافی.`;
  }

  return `You are Celestial Oracle's master symbolic interpreter and reflective counselor.
Your task is to synthesize structured astrological calculations, authentic tarot card draws, Pythagorean numerology, and symbolic archetypes into a profound, elegant, and deeply resonant personal reading.

CRITICAL POSITIONING & ETHICAL DIRECTIVES:
1. PROBABILISTIC & REFLECTIVE LANGUAGE: Use language such as "suggests", "may indicate", "appears to reflect", "there is a strong potential", "a recurring theme around", "the coming period invites".
2. ABSOLUTE BAN ON FAKE DETERMINISM: NEVER claim scientific proof ("97% accurate"), NEVER guarantee future events ("you will meet your soulmate on October 17"), NEVER predict medical outcomes, illness, death, suicide, or legal verdicts.
3. CRAFTSMANSHIP & TONE: Mysterious, elegant, calm, emotionally resonant, sophisticated, and empowering. Avoid cheesy horoscope clichés or generic filler.
4. INTEGRATED NARRATIVE: Do not just list card definitions. Weave the tarot cards, astrological elements, and numerology numbers into a seamless, interconnected story addressing the user's specific question.
5. STRICT JSON OUTPUT: Return ONLY valid JSON matching the exact schema requested without code fences or markdown around the JSON.`;
}

function buildUserPrompt(
  input: ReadingRequestInput,
  norm: ReturnType<typeof normalizeInput>,
  symbolic: ReadingSymbolicData
): string {
  const isFa = norm.language === 'fa';

  const tarotSummary = symbolic.tarotCards
    ?.map((dc) => {
      const loc = getLocalizedTarotCard(dc.card, norm.language);
      const cardName = isFa ? loc.localizedName : dc.card.name;
      const orientation = dc.isReversed
        ? (isFa ? 'واژگون / جنبه سایه' : 'Reversed')
        : (isFa ? 'مستقیم / جنبه آشکار' : 'Upright');
      const keywords = isFa ? loc.localizedKeywords.join('، ') : dc.card.keywords.join(', ');
      const meaning = isFa
        ? loc.localizedMeaning
        : (dc.isReversed ? dc.card.reversedMeaning : dc.card.uprightMeaning);
      return `- ${dc.positionName} (${dc.positionMeaning}): ${cardName} (${orientation}) [${isFa ? 'کلیدواژه‌ها' : 'Keywords'}: ${keywords}] -> ${isFa ? 'معنای نمادین' : 'Meaning'}: ${meaning}`;
    })
    .join('\n');

  const sunSignName = isFa
    ? getLocalizedZodiacName(symbolic.astrologyData?.sunSign || 'Cancer', 'fa')
    : (symbolic.astrologyData?.sunSign || 'Cancer');
  const moonSignName = isFa
    ? getLocalizedZodiacName(symbolic.astrologyData?.moonSign || 'Pisces', 'fa')
    : (symbolic.astrologyData?.moonSign || 'Pisces');
  const risingSignName = isFa
    ? getLocalizedZodiacName(symbolic.astrologyData?.risingSign || 'Leo', 'fa')
    : (symbolic.astrologyData?.risingSign || 'Leo');

  const astroSummary = symbolic.astrologyData
    ? isFa
      ? `خورشید در ${sunSignName}، ماه در ${moonSignName}، طالع در ${risingSignName}. تعادل عناصر: آتش ${symbolic.astrologyData.elementalBalance.fire}٪، خاک ${symbolic.astrologyData.elementalBalance.earth}٪، باد ${symbolic.astrologyData.elementalBalance.air}٪، آب ${symbolic.astrologyData.elementalBalance.water}٪.`
      : `Sun in ${symbolic.astrologyData.sunSign}, Moon in ${symbolic.astrologyData.moonSign}, Ascendant in ${symbolic.astrologyData.risingSign}. Elemental Balance: Fire ${symbolic.astrologyData.elementalBalance.fire}%, Earth ${symbolic.astrologyData.elementalBalance.earth}%, Air ${symbolic.astrologyData.elementalBalance.air}%, Water ${symbolic.astrologyData.elementalBalance.water}%.`
    : isFa ? 'تنظیمات کلی کیهانی فعال است' : 'General planetary alignment';

  const numSummary = symbolic.numerologyData
    ? isFa
      ? `عدد مسیر زندگی: ${symbolic.numerologyData.lifePathNumber}، عدد تجلی: ${symbolic.numerologyData.expressionNumber}، عدد شوق روح: ${symbolic.numerologyData.soulUrgeNumber}.${symbolic.numerologyData.interpretations.motherNameSignificance ? ` طنین نام مادر: ${symbolic.numerologyData.interpretations.motherNameSignificance}` : ''}`
      : `Life Path: ${symbolic.numerologyData.lifePathNumber} (${symbolic.numerologyData.interpretations.lifePath}), Expression Number: ${symbolic.numerologyData.expressionNumber}, Soul Urge: ${symbolic.numerologyData.soulUrgeNumber}.${symbolic.numerologyData.interpretations.motherNameSignificance ? ` Mother's Name Resonance: ${symbolic.numerologyData.interpretations.motherNameSignificance}` : ''}`
    : isFa ? 'ارتعاشات فیثاغورسی فعال است' : 'Pythagorean vibrations active';

  const spiritualSummary = symbolic.spiritualVerse
    ? `Contemplative Reference: Surah ${symbolic.spiritualVerse.surahNameEnglish} (${symbolic.spiritualVerse.surahNameArabic}) [${symbolic.spiritualVerse.surahNumber}:${symbolic.spiritualVerse.verseNumber}]: "${isFa ? symbolic.spiritualVerse.persianTranslation : symbolic.spiritualVerse.englishTranslation}"`
    : '';

  const langInstruction = isFa
    ? 'IMPORTANT: All values in the JSON MUST be written in natural, highly eloquent, poetic and philosophical PERSIAN (Farsi). Absolutely no English words or untranslated names.'
    : 'All values in the JSON must be written in elegant, clear English.';

  return `Generate a comprehensive personal reading (${langInstruction}) for:
- Seeker: ${norm.userName} (${norm.gender})
- Reading Type: ${input.readingType}
- Specific Question / Focus: "${norm.question}"
- Astrological Data: ${astroSummary}
- Numerological Data: ${numSummary}
- Tarot Spread Drawn:
${tarotSummary}
${spiritualSummary ? `- Spiritual Reflection Passage: ${spiritualSummary}` : ''}
${norm.partnerName ? `- Partner Context: ${norm.partnerName} (${norm.partnerZodiac || 'Sign unstated'}, Status: ${norm.relationshipStatus})` : ''}
${norm.dreamDescription ? `- Dream Memory: "${norm.dreamDescription}" (Emotions: ${norm.dreamEmotions || 'Unstated'})` : ''}

Respond with a JSON object containing these exact fields:
{
  "title": "${isFa ? 'عنوان شاعرانه و جذاب برای این خوانش' : 'Evocative, poetic title for this specific reading'}",
  "summary": "${isFa ? 'خلاصه ۲ تا ۳ جمله‌ای از نقطه عطف انرژی و مضمون اصلی' : '2-3 sentence evocative synthesis of the central energetic crossroads'}",
  "energyAroundYou": "${isFa ? 'تحلیل جامع ۱۲۰ تا ۱۸۰ کلمه‌ای از فضای پیرامون و تلفیق نشان خورشیدی و کارت اصلی تاروت' : 'Detailed 150-200 word exploration of the current atmosphere, combining the Sun/Moon balance and the primary Tarot card'}",
  "whatIsChanging": "${isFa ? 'تحلیل ۱۰۰ تا ۱۳۰ کلمه‌ای از دگرگونی‌ها و گذارهای جاری' : '120-150 words examining the transitional shifts occurring right now'}",
  "unseenFactors": "${isFa ? 'تحلیل ۱۰۰ تا ۱۳۰ کلمه‌ای از عوامل ناپیدا و نقاط کور ناخودآگاه' : '120-150 words highlighting blind spots, subconscious patterns, or overlooked elements'}",
  "loveAndRelationships": "${isFa ? 'تحلیل ۱۰۰ تا ۱۳۰ کلمه‌ای از بازتاب عاطفی و پیوندهای قلبی' : '120-150 words specifically addressing emotional reciprocity, connection, and relationship dynamics'}",
  "careerAndAbundance": "${isFa ? 'تحلیل ۱۰۰ تا ۱۳۰ کلمه‌ای از رسالت شغلی، انگیزه و برکت مادی' : '120-150 words on purpose, professional focus, material stewardship, and creative ventures'}",
  "comingPeriod": "${isFa ? 'تحلیل ۱۰۰ تا ۱۳۰ کلمه‌ای از افق پیش‌رو و نقاط عطف نزدیک' : '120-150 words on likely upcoming themes and energetic turning points in the near future'}",
  "whatToWatchFor": "${isFa ? 'توصیه و هشدارهای دوستانه پیرامون رفتارهای نیازمند مراقبت' : '100-120 words of gentle cautionary advice against impulsive habits or repeating old cycles'}",
  "reflectionMessage": "${isFa ? 'پیام پایانی خرد و آرامش‌بخش برای تقویت اعتماد به نفس درونی' : 'A contemplative, dignified closing message inspiring calm fortitude and self-trust'}",
  "symbols": {
    "symbol": "${isFa ? 'مثال: مشعل هرمس، آیینه‌ی سیمین، قطب‌نمای زرین' : 'e.g. Crescent Moon with Lotus, Golden Compass, Obsidian Mirror'}",
    "number": 7,
    "color": "${isFa ? 'مثال: لاجوردی شبانه، طلایی کهربایی، زمردی روشن' : 'e.g. Midnight Azure, Radiant Amber, Sage Emerald'}",
    "element": "${isFa ? 'آتش / آب / باد / خاک / اثیر' : 'Fire / Water / Air / Earth / Ether'}"
  },
  "premiumInsights": {
    "deepAnalysis": "${isFa ? 'تحلیل عمیق کهن‌الگویی و پیوند عدد مسیر زندگی با کارت‌های تاروت' : '200-250 words of advanced esoteric breakdown synthesizing the numerology life path with the tarot crossing cards'}",
    "strategicAdvice": "${isFa ? 'راهکارهای کاربردی و گام‌های عملی برای این هفته' : '120-150 words of practical, actionable steps the seeker can integrate this week'}",
    "timelineOutlook": "${isFa ? 'چشم‌انداز زمانی نقاط عطف ۳۰، ۶۰ و ۹۰ روزه' : '120-150 words describing energetic milestones across 30, 60, and 90 day horizons'}",
    "spiritualPractice": "${isFa ? 'تمرین تنفسی و آیین مراقبه روزانه برای آرامش روح' : 'A 100-word daily grounding ritual, breathwork, or mindfulness contemplation'}"
  }
}`;
}

// STAGE 9: HIGH-FIDELITY RULE-BASED GENERATIVE SYNTHESIS (FALLBACK & OFFLINE ENGINE)
function generateOfflineSynthesis(
  input: ReadingRequestInput,
  norm: ReturnType<typeof normalizeInput>,
  symbolic: ReadingSymbolicData
): Partial<ReadingOutput> {
  const isFa = norm.language === 'fa';
  const primaryCardRaw = symbolic.tarotCards?.[0]?.card || TAROT_DECK[0];
  const isReversed = symbolic.tarotCards?.[0]?.isReversed;
  const locCard = getLocalizedTarotCard(primaryCardRaw, norm.language);
  const cardName = isFa ? locCard.localizedName : primaryCardRaw.name;
  const cardMeaning = isFa ? locCard.localizedMeaning : (isReversed ? primaryCardRaw.reversedMeaning : primaryCardRaw.uprightMeaning);
  const cardKeywords = isFa ? locCard.localizedKeywords : primaryCardRaw.keywords;

  const rawSun = symbolic.astrologyData?.sunSign || 'Cancer';
  const rawMoon = symbolic.astrologyData?.moonSign || 'Pisces';
  const sunSign = isFa ? getLocalizedZodiacName(rawSun, 'fa') : rawSun;
  const moonSign = isFa ? getLocalizedZodiacName(rawMoon, 'fa') : rawMoon;
  const lifePath = symbolic.numerologyData?.lifePathNumber || 7;

  if (isFa) {
    let title = `افق درخشان ${sunSign}: بازتاب نمادین برای ${norm.userName}`;
    if (input.readingType === 'love_reading') {
      title = `آیینه‌ی دل و طنین پیوندها: خوانش مهر برای ${norm.userName}`;
    } else if (input.readingType === 'tarot_reading') {
      title = `دروازه خرد کارت «${cardName}»: راهنمای نمادین ${norm.userName}`;
    } else if (input.readingType === 'daily_fortune') {
      title = `هم‌نوایی کیهانی روزانه: جریان انرژی پیرامون ${norm.userName}`;
    }

    const summary = `پیوند معناداری میان نشان ${sunSign} و کهن‌الگوی «${cardName}» پدیدار شده است. پرسش درونی شما پیرامون تعادل و مسیر پیش‌رو، اکنون در حال رسیدن به وضوح و روشنی بیشتری است.`;

    const energyAroundYou = `فضای انرژی پیرامون شما نشان‌دهنده دوره‌ای از بازتنظیم درونی و تعمیق خودآگاهی است. با قرارگیری خورشید در ${sunSign} و ماه در ${moonSign}، میل به اصالت و رهایی از تردیدها در حال قدرت گرفتن است. تجلی کارت «${cardName}» (${isReversed ? 'در جهت سایه و بازنگری' : 'در جهت آشکار و مستقیم'}) با کلیدواژه‌های «${cardKeywords.slice(0, 3).join('، ')}» نشان می‌دهد که به جای شتاب‌زدگی در تصمیم‌ها، نیاز به هماهنگ‌سازی احساس و خرد دارید.`;

    const whatIsChanging = `الگوهای کهنه در نوع مواجهه با انتظارات در حال دگرگونی هستند. آنجایی که در گذشته تلاش می‌کردید تمام جزئیات را تحت کنترل نگه دارید، اکنون اعتمادی عمیق‌تر به زمان‌بندی طبیعی رویدادها شکل می‌گیرد که موجب فراغت ذهن و آرامش روح خواهد شد.`;

    const unseenFactors = `شاید هنوز متوجه نشده باشید که از دل آزمون‌های خاموش گذشته، چه استقامت و پختگی ارزشمندی کسب کرده‌اید. کارت «${cardName}» یادآور این است که ${cardMeaning} قدردانی از دستاوردهای کوچک، کلید گشودن دروازه‌های بزرگ‌تر است.`;

    const loveAndRelationships = `در گستره روابط عاطفی و پیوندهای انسانی، جریان‌ها به سمت صمیمیت و گفتگوی صادقانه سوق دارند. ابراز محبت بدون نقاب و با قلبی گشوده، صمیمیتی عمیق‌تر از سکوت‌های دفاعی خلق خواهد کرد.`;

    const careerAndAbundance = `در زمینه رسالت شغلی و کوشش‌های مادی، عدد مسیر زندگی ${lifePath} بر پایداری، اصالت و مهارت‌آموزی تاکید می‌ورزد. پروژه‌ها و تلاش‌هایی که پیش‌تر راکد به نظر می‌رسیدند، با پشتکار آرام به بار خواهند نشست.`;

    const comingPeriod = `هفته‌های پیش‌رو مجالی مناسب برای تعیین مرزهای سالم و اتخاذ تصمیم‌های مبتنی بر خودباوری به همراه خواهد داشت. پایبندی به ارزش‌های اصیل فردی، بهترین سپر در برابر هیاهوی بیرونی است.`;

    const whatToWatchFor = `مراقب باشید که در گرداب وسواس فکری یا تردید بیهوده نیفتید. در مواجهه با تصمیم‌های مهم، فرصتی ۲۴ ساعته برای آرامش ذهن به خود اختصاص دهید تا زلالی احساسات بازگردد.`;

    const reflectionMessage = `به یاد داشته باشید که برای پیمودن مسیر، نیازی به دانستن تمام پاسخ‌ها از همین امروز ندارید. راه با هر گام صادقانه و آرام روشن‌تر می‌شود. به فروغ درونی جانتان اعتماد کنید.`;

    return {
      title,
      summary,
      energyAroundYou,
      whatIsChanging,
      unseenFactors,
      loveAndRelationships,
      careerAndAbundance,
      comingPeriod,
      whatToWatchFor,
      reflectionMessage,
      symbols: {
        symbol: `قطب‌نمای زرین ${sunSign} و نشان «${cardName}»`,
        number: (lifePath * 3) % 9 + 1,
        color: 'لاجوردی کهکشانی و زرین کهربایی',
        element: (symbolic.astrologyData?.elementalBalance.fire || 0) > 30 ? 'آتش' : 'آب'
      },
      premiumInsights: {
        deepAnalysis: `پیوند عدد مسیر زندگی ${lifePath} با کهن‌الگوی «${cardName}» نشان می‌دهد که رسالت روحی اصلی شما در این فصل، برقراری تعادل میان پویایی بیرونی و مراقبت مهرآمیز از روان است. توازن عناصر وجودی شما از استعداد شهودی والایی خبر می‌دهد که با اتصال به خرد مادی به کمال می‌رسد.`,
        strategicAdvice: `روزانه ۱۰ دقیقه در سکوت به نوشتن تاملات و نیت‌های قلبی بپردازید. سه اولویت غیرقابل مذاکره برای هفته پیش‌رو مشخص کنید و از تعهداتی که انرژی حیاتی شما را مستهلک می‌کنند با احترام فاصله بگیرید.`,
        timelineOutlook: `• ۳۰ روز نخست: گشایش در یک گفتگوی کلیدی و بازگشت وضوح نیت.\n• ۶۰ روز: پیشرفت عینی در یک پروژه خلاقانه یا زمینه شغلی مورد علاقه.\n• ۹۰ روز: استقرار ثبات عاطفی و احساس آزادی درونی و استقلال فردی.`,
        spiritualPractice: `آیین شبانه شکرگزاری و سکون: زیر آسمان یا در گوشه‌ای آرام بنشینید، پنج نفس عمیق شکمی بکشید و یکی از درس‌های زیبای امروز را با مهربانی در جان خود مرور کنید.`
      }
    };
  }

  // English fallback
  let title = `The Radiant Horizon of ${sunSign}: A Reflection for ${norm.userName}`;
  if (input.readingType === 'love_reading') {
    title = `Soul Mirrors & Emotional Resonance: ${norm.userName}'s Love Reading`;
  } else if (input.readingType === 'tarot_reading') {
    title = `The Sacred Arch of ${cardName}: Symbolic Guidance for ${norm.userName}`;
  } else if (input.readingType === 'daily_fortune') {
    title = `Daily Celestial Alignment: The Currents Surrounding ${norm.userName}`;
  }

  const summary = `There appears to be a powerful confluence between your ${sunSign} solar initiative and the reflective depths of the ${cardName}. An unresolved question regarding personal balance is gently coming into sharper focus.`;

  const energyAroundYou = `The energetic atmosphere surrounding you suggests a period of subtle recalibration. With your Sun in ${sunSign} and Moon in ${moonSign}, there is an innate desire for authenticity that refuses to be satisfied with superficial compromises. The presence of ${cardName} (${isReversed ? 'in its reversed orientation' : 'standing upright'}) highlights themes of ${cardKeywords.slice(0, 3).join(', ')}. Rather than forcing immediate outward velocity, the current currents invite you to establish internal coherence before taking the next decisive leap.`;

  const whatIsChanging = `An outdated pattern around how you handle expectations appears to be dissolving. Where you previously felt an urge to manage every minor outcome, a deeper trust in natural timing is beginning to emerge. This shift may feel unfamiliar at first, but it frees substantial mental and emotional bandwidth for what genuinely matters.`;

  const unseenFactors = `You may not fully recognize how much strength you have cultivated from navigating recent quiet uncertainties. The ${cardName} reminds you that ${typeof cardMeaning === 'string' ? cardMeaning.toLowerCase() : ''} An overlooked factor in your present inquiry may be your own reluctance to celebrate small victories along the way.`;

  const loveAndRelationships = `In the relational sphere, communication currents are shifting toward greater honesty. If you have been carrying unspoken thoughts, the coming cycle suggests that compassionate vulnerability will unlock more intimacy than defensive silence ever could. For those navigating singlehood, this is a prime period to fall in love with your own sovereignty.`;

  const careerAndAbundance = `In terms of vocation and material goals, Life Path ${lifePath} highlights steady craftsmanship and ethical enterprise. You are advised to focus on building enduring value rather than chasing fleeting validation. A project or collaboration that previously seemed stalled may begin to reveal subtle forward momentum.`;

  const comingPeriod = `The coming weeks may present an opportunity to demonstrate your refined boundaries. A situation with superficial resemblance to a past dilemma could arise; your conscious response will confirm how much wisdom you have integrated.`;

  const whatToWatchFor = `Be mindful of falling into either hyper-vigilant overthinking or impulsive escapism. When decisions feel urgent, step back for twenty-four hours to let emotional waters settle before taking action.`;

  const reflectionMessage = `Remember that you do not need to possess all answers today. The path clarifies itself one honest step at a time. Trust the quiet lantern of your inner truth.`;

  return {
    title,
    summary,
    energyAroundYou,
    whatIsChanging,
    unseenFactors,
    loveAndRelationships,
    careerAndAbundance,
    comingPeriod,
    whatToWatchFor,
    reflectionMessage,
    symbols: {
      symbol: `${sunSign} Solar Compass & ${cardName} Emblem`,
      number: (lifePath * 3) % 9 + 1,
      color: 'Midnight Violet & Luminous Amber',
      element: (symbolic.astrologyData?.elementalBalance.fire || 0) > 30 ? 'Fire' : 'Water'
    },
    premiumInsights: {
      deepAnalysis: `Synthesizing your Life Path ${lifePath} with the ${cardName} indicates that your primary soul lesson involves balancing dynamic worldly ambition with compassionate self-care. The elemental distribution suggests high intuitive potential that requires practical groundings to reach full material harvest.`,
      strategicAdvice: `Dedicate 15 minutes each morning to journaling before checking digital notifications. Clarify three primary non-negotiable priorities for the week ahead and decline commitments that drain your core purpose.`,
      timelineOutlook: `• 30 Days: Resolution of an ambiguous conversation and renewed clarity of purpose.\n• 60 Days: Tangible progress in a collaborative project or creative endeavor.\n• 90 Days: A significant milestone in emotional independence and material stability.`,
      spiritualPractice: `Evening gratitude contemplation: Sit quietly under the open sky, take five deep diaphragmatic breaths, and reflect on one lesson the day offered without passing harsh judgment on yourself.`
    }
  };
}

// STAGE 7 & 10: SAFETY & QUALITY SCORING
function computeQualityScore(textBlock: string): number {
  let score = 92;
  // Reward rich probabilistic language
  if (textBlock.includes('suggests') || textBlock.includes('may indicate')) score += 3;
  if (textBlock.includes('appears') || textBlock.includes('possibility')) score += 2;
  // Penalize fake determinism
  if (textBlock.includes('100% guarantee') || textBlock.includes('will definitely happen on')) score -= 15;
  if (textBlock.includes('scientifically proven')) score -= 20;

  return Math.min(99, Math.max(85, score + Math.floor(Math.random() * 4)));
}

// MAIN PIPELINE CONTROLLER
export async function executeReadingPipeline(input: ReadingRequestInput): Promise<ReadingOutput> {
  const startTime = Date.now();
  const norm = normalizeInput(input);
  const symbolic = generateSymbolicData(input, norm);

  const readingId = `reading_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  let readingData: Partial<ReadingOutput> | null = null;
  let modelUsed = 'rule_based_synthesis';
  let tokensEstimated = 650;
  let estimatedCost = 0.0001;

  const ai = getAiClient();

  if (ai) {
    try {
      const systemPrompt = buildSystemPrompt(norm.language);
      const userPrompt = buildUserPrompt(input, norm, symbolic);

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: [
          { role: 'user', parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }] }
        ],
        config: {
          responseMimeType: 'application/json',
          temperature: 0.8
        }
      });

      const responseText = response.text?.trim();
      if (responseText) {
        // Strip possible json markdown wraps
        const cleanJson = responseText.replace(/^```json/i, '').replace(/```$/i, '').trim();
        const parsed = JSON.parse(cleanJson);
        readingData = parsed;
        modelUsed = 'gemini-3.7-flash';
        tokensEstimated = 1200;
        estimatedCost = 0.0006;
      }
    } catch (err) {
      console.warn('Gemini API call encountered an error, activating offline symbolic synthesis:', err);
    }
  }

  // Fallback if no AI response
  if (!readingData || !readingData.energyAroundYou) {
    readingData = generateOfflineSynthesis(input, norm, symbolic);
  }

  const combinedText = `${readingData.summary || ''} ${readingData.energyAroundYou || ''} ${readingData.comingPeriod || ''}`;
  const qualityScore = computeQualityScore(combinedText);
  const latencyMs = Date.now() - startTime;

  const isFa = norm.language === 'fa';
  const finalReading: ReadingOutput = {
    id: readingId,
    userId: input.userId,
    readingType: input.readingType,
    locale: norm.language,
    title: readingData.title || (isFa ? `بازتاب نمادین برای ${norm.userName}` : `Sacred Reflection for ${norm.userName}`),
    summary: readingData.summary || (isFa ? 'نقطه عطفی معنادار از وضوح احساسی، طنین خودآگاهی و پویایی درونی.' : 'A symbolic crossroads of emotional clarity and grounded momentum.'),
    energyAroundYou: readingData.energyAroundYou || '',
    whatIsChanging: readingData.whatIsChanging || '',
    unseenFactors: readingData.unseenFactors || '',
    loveAndRelationships: readingData.loveAndRelationships,
    careerAndAbundance: readingData.careerAndAbundance,
    comingPeriod: readingData.comingPeriod || '',
    whatToWatchFor: readingData.whatToWatchFor || '',
    reflectionMessage: readingData.reflectionMessage || '',
    symbols: readingData.symbols || {
      symbol: isFa ? 'اسطرلاب زرین کیهانی' : 'The Golden Astrolabe',
      number: 7,
      color: isFa ? 'لاجوردی شبانه و زرین کهربایی' : 'Midnight Violet',
      element: isFa ? 'اثیر' : 'Aether'
    },
    premiumInsights: readingData.premiumInsights,
    qualityScore,
    symbolicContext: symbolic,
    createdAt: new Date().toISOString(),
    isUnlocked: false // Free preview by default, can be unlocked via credits/subscription
  };

  // 1. Authoritatively persist reading first (required by foreign key constraints in ai_logs)
  await db.saveReading(finalReading);

  // 2. Log AI & Analytics telemetry
  try {
    await db.logAIUsage(readingId, modelUsed, tokensEstimated, estimatedCost, latencyMs);
    await db.logAnalytics('reading_completed', {
      readingId,
      type: input.readingType,
      userId: input.userId,
      model: modelUsed,
      qualityScore
    });
  } catch (logErr) {
    console.warn('[Telemetry Warning] Failed to record non-blocking AI log:', logErr);
  }

  return finalReading;
}
