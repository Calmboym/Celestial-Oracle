// Astrology Database & Astronomical Calculation Engine
import { ZodiacSignInfo, PlanetaryPosition, AstrologyCalculations } from '../src/types';
import { ZODIAC_LOCALIZATION, ELEMENT_LOCALIZATION } from '../src/utils/esotericLocalization';

export const ZODIAC_SIGNS: Record<string, ZodiacSignInfo> = {
  Aries: {
    sign: 'Aries',
    symbol: '♈',
    element: 'Fire',
    modality: 'Cardinal',
    rulingPlanet: 'Mars',
    dateRange: 'March 21 - April 19',
    traits: ['Pioneering', 'Courageous', 'Direct', 'Passionate', 'Dynamic'],
    strengths: ['Initiative', 'Bravery', 'Honesty', 'Enthusiasm', 'Leadership'],
    growthAreas: ['Impatience', 'Impulsivity', 'Short temper', 'Difficulty delegating'],
    spiritualTheme: 'The spark of self-discovery and the courage to begin anew.'
  },
  Taurus: {
    sign: 'Taurus',
    symbol: '♉',
    element: 'Earth',
    modality: 'Fixed',
    rulingPlanet: 'Venus',
    dateRange: 'April 20 - May 20',
    traits: ['Steadfast', 'Sensual', 'Patient', 'Loyal', 'Practical'],
    strengths: ['Reliability', 'Groundedness', 'Endurance', 'Aesthetic appreciation', 'Devotion'],
    growthAreas: ['Stubbornness', 'Possessiveness', 'Resistance to change', 'Comfort-seeking inertia'],
    spiritualTheme: 'Embodying physical presence, deep contentment, and honoring natural rhythms.'
  },
  Gemini: {
    sign: 'Gemini',
    symbol: '♊',
    element: 'Air',
    modality: 'Mutable',
    rulingPlanet: 'Mercury',
    dateRange: 'May 21 - June 20',
    traits: ['Curious', 'Adaptable', 'Articulate', 'Witty', 'Versatile'],
    strengths: ['Quick learning', 'Communication', 'Perceptiveness', 'Playfulness', 'Multitasking'],
    growthAreas: ['Restlessness', 'Indecision', 'Scattered focus', 'Superficial detachment'],
    spiritualTheme: 'Bridging dualities through dialogue, understanding, and shared knowledge.'
  },
  Cancer: {
    sign: 'Cancer',
    symbol: '♋',
    element: 'Water',
    modality: 'Cardinal',
    rulingPlanet: 'Moon',
    dateRange: 'June 21 - July 22',
    traits: ['Intuitive', 'Nurturing', 'Protective', 'Empathetic', 'Sentimental'],
    strengths: ['Deep compassion', 'Emotional memory', 'Creating emotional safety', 'Loyalty', 'Instinct'],
    growthAreas: ['Moodiness', 'Defensive withdrawal', 'Clinging to the past', 'Over-sensitivity'],
    spiritualTheme: 'Creating a sacred emotional sanctuary for oneself and others.'
  },
  Leo: {
    sign: 'Leo',
    symbol: '♌',
    element: 'Fire',
    modality: 'Fixed',
    rulingPlanet: 'Sun',
    dateRange: 'July 23 - August 22',
    traits: ['Radiant', 'Generous', 'Charismatic', 'Noble', 'Expressive'],
    strengths: ['Warmth of heart', 'Creative self-expression', 'Inspirational leadership', 'Courage', 'Joy'],
    growthAreas: ['Ego sensitivity', 'Need for constant applause', 'Dramatic over-reaction', 'Pride'],
    spiritualTheme: 'Illuminating the world through authentic heart-centered love and creativity.'
  },
  Virgo: {
    sign: 'Virgo',
    symbol: '♍',
    element: 'Earth',
    modality: 'Mutable',
    rulingPlanet: 'Mercury',
    dateRange: 'August 23 - September 22',
    traits: ['Analytical', 'Devoted', 'Refined', 'Discerning', 'Helpful'],
    strengths: ['Attention to detail', 'Practical problem solving', 'Healing service', 'Integrity', 'Organization'],
    growthAreas: ['Perfectionism', 'Excessive self-criticism', 'Overthinking', 'Worry over minor flaws'],
    spiritualTheme: 'The sacred craft of daily refinement and selfless service to the whole.'
  },
  Libra: {
    sign: 'Libra',
    symbol: '♎',
    element: 'Air',
    modality: 'Cardinal',
    rulingPlanet: 'Venus',
    dateRange: 'September 23 - October 22',
    traits: ['Harmonious', 'Diplomatic', 'Graceful', 'Fair-minded', 'Sociable'],
    strengths: ['Mediation', 'Aesthetic balance', 'Justice', 'Empathy in partnership', 'Charm'],
    growthAreas: ['Indecisiveness', 'Conflict avoidance', 'Over-compromising', 'People-pleasing'],
    spiritualTheme: 'Mastering the sacred mirror of relationship and dynamic equilibrium.'
  },
  Scorpio: {
    sign: 'Scorpio',
    symbol: '♏',
    element: 'Water',
    modality: 'Fixed',
    rulingPlanet: 'Pluto (Traditional: Mars)',
    dateRange: 'October 23 - November 21',
    traits: ['Intense', 'Perceptive', 'Passionate', 'Transformative', 'Unyielding'],
    strengths: ['Psychological depth', 'Unshakable loyalty', 'Regenerative power', 'Emotional courage', 'Truth seeking'],
    growthAreas: ['Obsessiveness', 'Suspicion', 'Holding grudges', 'Fear of vulnerability'],
    spiritualTheme: 'The alchemy of emotional rebirth and shedding the outlived self.'
  },
  Sagittarius: {
    sign: 'Sagittarius',
    symbol: '♐',
    element: 'Fire',
    modality: 'Mutable',
    rulingPlanet: 'Jupiter',
    dateRange: 'November 22 - December 21',
    traits: ['Philosophical', 'Adventurous', 'Optimistic', 'Candid', 'Expansive'],
    strengths: ['Love of truth', 'Visionary hope', 'Generosity of spirit', 'Cultural curiosity', 'Humor'],
    growthAreas: ['Tactlessness', 'Over-promising', 'Restlessness', 'Impatience with routine'],
    spiritualTheme: 'The noble quest for universal wisdom, meaning, and expanding consciousness.'
  },
  Capricorn: {
    sign: 'Capricorn',
    symbol: '♑',
    element: 'Earth',
    modality: 'Cardinal',
    rulingPlanet: 'Saturn',
    dateRange: 'December 22 - January 19',
    traits: ['Ambitious', 'Disciplined', 'Wise', 'Pragmatic', 'Patient'],
    strengths: ['Strategic resilience', 'Architect of enduring systems', 'Integrity', 'Maturity', 'Resourcefulness'],
    growthAreas: ['Pessimism', 'Workaholism', 'Emotional restraint', 'Excessive rigidity'],
    spiritualTheme: 'Climbing the mountain of self-mastery and leaving an enduring, ethical legacy.'
  },
  Aquarius: {
    sign: 'Aquarius',
    symbol: '♒',
    element: 'Air',
    modality: 'Fixed',
    rulingPlanet: 'Uranus (Traditional: Saturn)',
    dateRange: 'January 20 - February 18',
    traits: ['Visionary', 'Original', 'Humanitarian', 'Independent', 'Progressive'],
    strengths: ['Innovative thinking', 'Universal brotherhood', 'Objective perspective', 'Authenticity', 'Altruism'],
    growthAreas: ['Emotional detachment', 'Unpredictable rebellion', 'Stubborn intellectual dogmatism'],
    spiritualTheme: 'Pouring the waters of future wisdom for the collective evolution of humanity.'
  },
  Pisces: {
    sign: 'Pisces',
    symbol: '♓',
    element: 'Water',
    modality: 'Mutable',
    rulingPlanet: 'Neptune (Traditional: Jupiter)',
    dateRange: 'February 19 - March 20',
    traits: ['Mystical', 'Compassionate', 'Imaginative', 'Gentle', 'Boundless'],
    strengths: ['Artistic intuition', 'Universal empathy', 'Spiritual devotion', 'Healing presence', 'Unconditional love'],
    growthAreas: ['Escapism', 'Lack of boundaries', 'Victim posture', 'Disillusionment when facing harsh reality'],
    spiritualTheme: 'Dissolving all separation in the ocean of divine compassion and cosmic unity.'
  }
};

const ZODIAC_LIST = Object.keys(ZODIAC_SIGNS);

// DETERMINISTIC ASTROLOGICAL CALCULATIONS
export function getSunSign(month: number, day: number): string {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
  return 'Pisces';
}

export function calculateAstrologyProfile(
  birthDateStr?: string,
  birthTimeStr?: string,
  _location?: string,
  locale: string = 'fa'
): AstrologyCalculations {
  let date = new Date();
  if (birthDateStr) {
    const parsed = new Date(birthDateStr);
    if (!isNaN(parsed.getTime())) date = parsed;
  }

  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  let hour = 12;
  let minute = 0;
  if (birthTimeStr) {
    const parts = birthTimeStr.split(':');
    if (parts.length >= 2) {
      hour = parseInt(parts[0], 10) || 12;
      minute = parseInt(parts[1], 10) || 0;
    }
  }

  const sunSign = getSunSign(month, day);
  const sunIndex = ZODIAC_LIST.indexOf(sunSign);

  // Approximate Moon Sign based on Julian Ephemeris days
  // Moon travels roughly 13.2 degrees per day through zodiac
  const dayOfYear = Math.floor((date.getTime() - new Date(year, 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const moonIndex = (sunIndex + Math.floor((dayOfYear * 13.176 + (year % 19) * 2.5) / 30)) % 12;
  const moonSign = ZODIAC_LIST[moonIndex >= 0 ? moonIndex : (moonIndex + 12) % 12];

  // Ascendant (Rising) is determined primarily by birth time and sun position
  // 1 sign rises every ~2 hours
  const hoursSinceSunrise = (hour + minute / 60 - 6 + 24) % 24;
  const risingShift = Math.floor(hoursSinceSunrise / 2);
  const risingIndex = (sunIndex + risingShift) % 12;
  const risingSign = ZODIAC_LIST[risingIndex];

  // Generate Planetary Placements based on actual astronomical periods
  const planets: PlanetaryPosition[] = [
    {
      planet: 'Sun',
      sign: sunSign,
      degree: ((day * 30) / 31) % 30 + 1,
      house: 1,
      meaning: 'Your essential core identity, life purpose, and conscious vitality.'
    },
    {
      planet: 'Moon',
      sign: moonSign,
      degree: (dayOfYear * 13) % 30 + 1,
      house: 4,
      meaning: 'Your emotional sanctuary, instinctive reactions, and subconscious needs.'
    },
    {
      planet: 'Ascendant',
      sign: risingSign,
      degree: (minute % 30) + 1,
      house: 1,
      meaning: 'The lens through which you meet the world and your outer personality.'
    },
    {
      planet: 'Mercury',
      sign: ZODIAC_LIST[(sunIndex + (day % 3) - 1 + 12) % 12],
      degree: (day * 2) % 30 + 1,
      house: 3,
      meaning: 'Communication style, mental processing, and how you articulate truth.'
    },
    {
      planet: 'Venus',
      sign: ZODIAC_LIST[(sunIndex + (day % 4) - 1 + 12) % 12],
      degree: (day * 3) % 30 + 1,
      house: 7,
      meaning: 'Relational values, aesthetic harmony, and the language of love.'
    },
    {
      planet: 'Mars',
      sign: ZODIAC_LIST[(sunIndex + Math.floor(year % 6)) % 12],
      degree: (day * 4) % 30 + 1,
      house: 5,
      meaning: 'Courage, drive, assertiveness, and how you direct vital passion.'
    },
    {
      planet: 'Jupiter',
      sign: ZODIAC_LIST[(year % 12)],
      degree: (month * 2.5) % 30 + 1,
      house: 9,
      meaning: 'Spiritual expansion, optimism, philosophy, and areas of natural grace.'
    },
    {
      planet: 'Saturn',
      sign: ZODIAC_LIST[Math.floor((year % 29.5) / 2.45) % 12],
      degree: (day * 1.5) % 30 + 1,
      house: 10,
      meaning: 'Life lessons, discipline, long-term mastery, and structural resilience.'
    },
    {
      planet: 'Uranus',
      sign: ZODIAC_LIST[Math.floor((year % 84) / 7) % 12],
      degree: (day + month) % 30 + 1,
      house: 11,
      meaning: 'Breakthroughs, innovation, awakening, and higher unconventional truth.'
    },
    {
      planet: 'Neptune',
      sign: ZODIAC_LIST[Math.floor((year % 165) / 13.7) % 12],
      degree: (day * 1.2) % 30 + 1,
      house: 12,
      meaning: 'Mystical dreams, spiritual empathy, imagination, and cosmic surrender.'
    },
    {
      planet: 'Pluto',
      sign: ZODIAC_LIST[Math.floor((year % 248) / 20.6) % 12],
      degree: (day + 10) % 30 + 1,
      house: 8,
      meaning: 'Profound metamorphosis, psychological power, and regenerative rebirth.'
    }
  ];

  // Calculate Elemental Balance
  let fire = 0, earth = 0, air = 0, water = 0;
  planets.forEach((p) => {
    const elem = ZODIAC_SIGNS[p.sign]?.element;
    if (elem === 'Fire') fire++;
    else if (elem === 'Earth') earth++;
    else if (elem === 'Air') air++;
    else if (elem === 'Water') water++;
  });

  const total = fire + earth + air + water || 1;
  const elementalBalance = {
    fire: Math.round((fire / total) * 100),
    earth: Math.round((earth / total) * 100),
    air: Math.round((air / total) * 100),
    water: Math.round((water / total) * 100)
  };

  const isFa = locale === 'fa';
  const dominantAspects = isFa
    ? [
        `زاویه تثلیث هماهنگ میان خورشید در ${ZODIAC_LOCALIZATION[sunSign]?.persianName || sunSign} و ماه در ${ZODIAC_LOCALIZATION[moonSign]?.persianName || moonSign}، نشان‌دهنده انسجام روحی و خودآگاهی است`,
        `زاویه تسدیس فرخنده در فعال‌سازی چشم‌انداز طالع ${ZODIAC_LOCALIZATION[risingSign]?.persianName || risingSign}`,
        `تمرکز کیوان (زحل) موجب پختگی همراه با انضباط و آرامش در رسالت شغلی شماست`
      ]
    : [
        `Trine between ${sunSign} Sun and ${moonSign} Moon suggests emotional cohesion`,
        `Harmonious sextile activating your ${risingSign} Ascendant perspective`,
        `Focus of Saturn bringing disciplined maturity to your vocational endeavors`
      ];

  const currentTransitsSummary = isFa
    ? `گذر سیارات کنونی فرصت‌های مهمی برای گفتگوی صادقانه و تعمیق آرامش عاطفی پدید آورده است. هرمز (مشتری) گسترش آگاهی را تقویت می‌کند در حالی که کیوان (زحل) بنیان‌های پایدار را استحکام می‌بخشد.`
    : `Current planetary movements highlight key opportunities for grounded communication and emotional integration. Jupiter stimulates expansive learning while Saturn encourages steady foundations.`;

  return {
    sunSign,
    moonSign,
    risingSign,
    elementalBalance,
    planetaryPositions: planets,
    dominantAspects,
    currentTransitsSummary
  };
}

export function calculateZodiacCompatibility(signA: string, signB: string, locale: string = 'fa') {
  const isFa = locale === 'fa';
  const elemA = ZODIAC_SIGNS[signA]?.element;
  const elemB = ZODIAC_SIGNS[signB]?.element;

  let score = 75;
  let dynamic = isFa ? 'هماهنگی و تعادل متین' : 'Balanced Harmony';
  let advice = isFa
    ? 'بر نقاط اشتراک خود تکیه کنید و از تفاوت‌های مکمل یکدیگر درس بگیرید.'
    : 'Celebrate your common ground while learning from complementary differences.';

  if (elemA === elemB) {
    score = 92;
    dynamic = isFa ? 'هم‌خوانی عنصری و جریان طبیعی الفت' : 'Elemental Kinship & Natural Flow';
    advice = isFa
      ? 'شما ریتم طبیعی مشترکی دارید. تنوع و تجارب نو را چاشنی رابطه کنید تا طراوت همیشگی حفظ شود.'
      : 'You share an instinctive rhythm. Remember to introduce variety so comfortable familiarity remains fresh.';
  } else if ((elemA === 'Fire' && elemB === 'Air') || (elemA === 'Air' && elemB === 'Fire')) {
    score = 88;
    dynamic = isFa ? 'جرقه‌های شورانگیز و انگیزه بالنده' : 'Inspiring Spark & Expansive Momentum';
    advice = isFa
      ? 'باد آتش اشتیاق را شعله‌ور می‌کند؛ افکار زیبا را با عمل مادی مشترک استوار نگه دارید.'
      : 'Air fans the flames of inspiration; keep ideas grounded in tangible mutual follow-through.';
  } else if ((elemA === 'Earth' && elemB === 'Water') || (elemA === 'Water' && elemB === 'Earth')) {
    score = 90;
    dynamic = isFa ? 'واحه سرسبز و شفقت عمیق متقابل' : 'Nourishing Oasis & Deep Mutual Care';
    advice = isFa
      ? 'آب به خاک طراوت می‌بخشد و خاک ساحل امنی برای جریان زلال آب می‌سازد.'
      : 'Water softens the earth, and earth provides banks for water to flow securely.';
  } else if ((elemA === 'Fire' && elemB === 'Water') || (elemA === 'Water' && elemB === 'Fire')) {
    score = 70;
    dynamic = isFa ? 'کیمیای پرشور و پیوند نیازمند شکیبایی' : 'Dynamic Alchemy & Passionate Intensity';
    advice = isFa
      ? 'حرارت و رطوبت می‌توانند پیش‌برنده باشند؛ در هنگام تلاطم با کلمات نرم و ملایم با یکدیگر سخن بگویید.'
      : 'Steam can move locomotives if pressure is respected; communicate gently when temperatures rise.';
  } else if ((elemA === 'Air' && elemB === 'Earth') || (elemA === 'Earth' && elemB === 'Air')) {
    score = 72;
    dynamic = isFa ? 'پیوند خرد اندیشه با بنیان مادی' : 'Architectural Synthesis of Mind & Matter';
    advice = isFa
      ? 'باد بینش را به ارمغان می‌آورد و خاک عمارت را برپا می‌کند؛ قدردان مواهب متمایز یکدیگر باشید.'
      : 'Air brings the vision and Earth builds the foundation. Value each other’s distinct gifts.';
  }

  const sharedElements = isFa
    ? `${ELEMENT_LOCALIZATION[elemA]?.fa || elemA} و ${ELEMENT_LOCALIZATION[elemB]?.fa || elemB}`
    : `${elemA} & ${elemB}`;

  return {
    signA,
    signB,
    score,
    dynamic,
    advice,
    sharedElements
  };
}
