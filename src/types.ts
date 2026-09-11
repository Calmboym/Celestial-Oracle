// Global Shared Types for Celestial Oracle Platform

export type ReadingType =
  | 'daily_fortune'
  | 'tarot_reading'
  | 'love_reading'
  | 'astrology_natal'
  | 'compatibility'
  | 'numerology'
  | 'dream_interpretation'
  | 'spiritual_reflection'
  | string;

export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  role?: string;
  credits: number;
  hasAdFree: boolean;
  subscriptionTier: 'free' | 'seeker' | 'mystic' | 'celestial_unlimited' | string;
  birthDate?: string;
  birthTime?: string;
  birthLocation?: string;
  zodiacSign?: string;
  motherName?: string;
  createdAt: number | string;
  [key: string]: any;
}

export type User = UserProfile;

export interface TarotCard {
  id: number | string;
  name: string;
  suit: 'major' | 'wands' | 'cups' | 'swords' | 'pentacles' | string;
  arcana?: 'major' | 'minor' | string;
  number: number;
  uprightMeaning: string;
  reversedMeaning: string;
  keywords: string[];
  reversedKeywords?: string[];
  element: string;
  astrologyAssociation?: string;
  loveMeaning?: string;
  careerMeaning?: string;
  symbolism?: string;
  hebrewLetter?: string;
  treeOfLifePath?: string;
  description?: string;
  [key: string]: any;
}

export interface TarotSpreadConfig {
  id: string;
  name: string;
  cardCount: number;
  description: string;
  positions: Array<{ name: string; meaning: string }>;
}

export interface DrawnCard {
  card: TarotCard;
  isReversed: boolean;
  positionName: string;
  positionMeaning: string;
}

export interface PlanetaryPosition {
  planet: string;
  sign: string;
  degree: number;
  house: number;
  meaning: string;
}

export interface ElementalBalance {
  fire: number;
  earth: number;
  air: number;
  water: number;
}

export interface AstrologyCalculations {
  sunSign: string;
  moonSign: string;
  risingSign: string;
  planetaryPositions: PlanetaryPosition[];
  elementalBalance: ElementalBalance;
  interpretations?: {
    sunMoonSynthesis: string;
    dominantElementTheme: string;
    [key: string]: any;
  };
  dominantAspects?: any[];
  currentTransitsSummary?: string;
  [key: string]: any;
}

export interface ZodiacSignInfo {
  name?: string;
  sign?: string;
  symbol: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water' | string;
  modality: 'Cardinal' | 'Fixed' | 'Mutable' | string;
  rulingPlanet: string;
  keywords?: string[];
  dateRange?: string;
  traits?: string[];
  strengths?: string[];
  growthLessons?: string[];
  growthAreas?: string[];
  spiritualTheme?: string;
  [key: string]: any;
}

export interface NumerologyCalculations {
  lifePathNumber: number;
  expressionNumber: number;
  soulUrgeNumber: number;
  personalityNumber: number;
  nameVibrationNumber?: number;
  motherNameHeritageNumber?: number;
  interpretations?: {
    lifePath?: string;
    expression?: string;
    soulUrge?: string;
    personality?: string;
    motherNameSignificance?: string;
    [key: string]: any;
  };
  [key: string]: any;
}

export interface SpiritualVerseReference {
  id: string;
  surahNumber: number;
  verseNumber: number;
  surahNameArabic: string;
  surahNameEnglish: string;
  arabicText: string;
  transliteration?: string;
  englishTranslation: string;
  persianTranslation?: string;
  reflectiveContext: string;
  themes: string[];
}

export interface ReadingSymbolicData {
  tarotCards?: DrawnCard[];
  astrologyCalculations?: AstrologyCalculations;
  numerologyCalculations?: NumerologyCalculations;
  spiritualVerse?: SpiritualVerseReference;
  [key: string]: any;
}

export interface ReadingOutput {
  id: string;
  userId?: string;
  title: string;
  summary: string;
  readingType: ReadingType;
  locale?: 'fa' | 'en' | string;
  qualityScore: number;
  energyAroundYou: string;
  whatIsChanging: string;
  unseenFactors: string;
  loveAndRelationships?: string;
  careerAndAbundance?: string;
  comingPeriod: string;
  whatToWatchFor: string;
  reflectionMessage: string;
  symbols?: {
    symbol: string;
    number: number;
    color: string;
    element: string;
    [key: string]: any;
  };
  symbolicContext?: ReadingSymbolicData;
  premiumInsights?: {
    deepAnalysis: string;
    timelineOutlook: string;
    strategicAdvice: string;
    spiritualPractice: string;
    [key: string]: any;
  };
  isUnlocked: boolean;
  userResonated?: 'very_much' | 'somewhat' | 'not_really';
  userFeedbackNote?: string;
  createdAt: number | string;
  [key: string]: any;
}

export interface CreditTransaction {
  id: string;
  userId: string;
  amount: number;
  balanceAfter: number;
  type: 'purchase' | 'spend' | 'bonus' | 'refund' | 'coupon' | string;
  description: string;
  createdAt: number | string;
  [key: string]: any;
}

export interface CMSArticle {
  id: string;
  slug: string;
  title: string;
  category: 'tarot' | 'astrology' | 'numerology' | 'dreams' | 'spirituality' | string;
  excerpt: string;
  content: string;
  status?: 'draft' | 'published' | string;
  tags?: string[];
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  featuredImage?: string;
  readingTimeMinutes: number;
  publishedAt: string;
  updatedAt?: string | number;
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords?: string[];
    faqList?: Array<{ question: string; answer: string }>;
  };
  relatedReadingType?: ReadingType;
  [key: string]: any;
}

export interface ProductItem {
  id: string;
  name: string;
  description: string;
  priceUSD?: number;
  price?: number;
  credits?: number;
  creditValue?: number;
  category?: string;
  isSubscription?: boolean;
  tier?: string;
  popular?: boolean;
  [key: string]: any;
}

export type AdPlacement = string;

export interface AdSettings {
  enabled?: boolean;
  adsEnabled?: boolean;
  client?: string;
  slots?: Record<string, string>;
  [key: string]: any;
}

export interface SystemMetrics {
  totalReadings: number;
  revenueUSD?: number;
  activeUsers?: number;
  aiLatencyMs?: number;
  cacheHitRatio?: number;
  [key: string]: any;
}

export interface AnalyticsSummary {
  totalReadings: number;
  totalRevenueUSD: number;
  totalCreditsSpent: number;
  averageQualityScore: number;
  readingsByType: Record<string, number>;
  feedbackStats: {
    very_much: number;
    somewhat: number;
    not_really: number;
  };
}
