// Core Types for Celestial Oracle Platform

export type ReadingType =
  | 'daily_fortune'
  | 'love_reading'
  | 'tarot_reading'
  | 'astrology_natal'
  | 'compatibility'
  | 'numerology'
  | 'dream_interpretation'
  | 'spiritual_reflection'
  | 'future_outlook'
  | 'career_fortune';

export type UserRole = 'guest' | 'user' | 'subscriber' | 'admin';

export type SubscriptionTier = 'free' | 'mystic' | 'premium' | 'celestial_unlimited';

export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  role: UserRole;
  subscriptionTier: SubscriptionTier;
  credits: number;
  gender?: 'female' | 'male' | 'non_binary' | 'prefer_not_to_say';
  birthDate?: string; // YYYY-MM-DD
  birthTime?: string; // HH:mm
  birthLocation?: string;
  motherName?: string;
  zodiacSign?: string;
  createdAt: string;
  streakCount: number;
  lastDailyDate?: string;
  hasAdFree: boolean;
}

// TAROT SYSTEM TYPES
export type ArcanaType = 'major' | 'minor';
export type TarotSuit = 'wands' | 'cups' | 'swords' | 'pentacles' | 'major';

export interface TarotCard {
  id: string;
  number: number;
  name: string;
  arcana: ArcanaType;
  suit: TarotSuit;
  element: 'Fire' | 'Water' | 'Air' | 'Earth' | 'Spirit';
  keywords: string[];
  uprightMeaning: string;
  reversedMeaning: string;
  loveMeaning: string;
  careerMeaning: string;
  moneyMeaning: string;
  emotionalMeaning: string;
  advice: string;
  shadowMeaning: string;
  symbolism: string;
  imageryDescription: string;
  imageUrl?: string;
}

export type TarotSpreadType = 'one_card' | 'three_card' | 'love_spread' | 'career_spread' | 'celtic_cross';

export interface DrawnCard {
  card: TarotCard;
  isReversed: boolean;
  positionName: string;
  positionMeaning: string;
}

// ASTROLOGY TYPES
export interface ZodiacSignInfo {
  sign: string;
  symbol: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  modality: 'Cardinal' | 'Fixed' | 'Mutable';
  rulingPlanet: string;
  dateRange: string;
  traits: string[];
  strengths: string[];
  growthAreas: string[];
  spiritualTheme: string;
}

export interface PlanetaryPosition {
  planet: 'Sun' | 'Moon' | 'Mercury' | 'Venus' | 'Mars' | 'Jupiter' | 'Saturn' | 'Uranus' | 'Neptune' | 'Pluto' | 'Ascendant';
  sign: string;
  degree: number;
  house: number;
  isRetrograde?: boolean;
  meaning: string;
}

export interface AstrologyCalculations {
  sunSign: string;
  moonSign: string;
  risingSign: string;
  elementalBalance: { fire: number; earth: number; air: number; water: number };
  planetaryPositions: PlanetaryPosition[];
  dominantAspects: string[];
  currentTransitsSummary: string;
}

// NUMEROLOGY TYPES
export interface NumerologyCalculations {
  lifePathNumber: number;
  expressionNumber: number;
  soulUrgeNumber: number;
  personalityNumber: number;
  nameVibrationNumber: number;
  motherNameVibration?: number;
  pinnacleNumbers: number[];
  challengeNumbers: number[];
  interpretations: {
    lifePath: string;
    expression: string;
    soulUrge: string;
    personality: string;
    motherNameSignificance?: string;
  };
}

// SPIRITUAL REFLECTION TYPES
export interface SpiritualVerseReference {
  id: string;
  surahNumber: number;
  surahNameArabic: string;
  surahNameEnglish: string;
  verseNumber: number;
  arabicText: string;
  englishTranslation: string;
  transliteration?: string;
  themes: string[];
  reflectiveContext: string;
}

// READING STRUCTURE
export interface ReadingSymbolicData {
  tarotCards?: DrawnCard[];
  astrologyData?: AstrologyCalculations;
  numerologyData?: NumerologyCalculations;
  spiritualVerse?: SpiritualVerseReference;
  dreamKeywords?: string[];
  partnerInfo?: {
    name?: string;
    zodiac?: string;
    relationshipStatus?: string;
  };
}

export interface ReadingResultSection {
  title: string;
  content: string;
  isPremium?: boolean;
}

export interface ReadingOutput {
  id: string;
  userId?: string;
  readingType: ReadingType;
  locale?: 'fa' | 'en' | string;
  title: string;
  summary: string;
  energyAroundYou: string;
  whatIsChanging: string;
  unseenFactors: string;
  loveAndRelationships?: string;
  careerAndAbundance?: string;
  comingPeriod: string;
  whatToWatchFor: string;
  reflectionMessage: string;
  symbols: {
    symbol: string;
    number: number;
    color: string;
    element: string;
  };
  premiumInsights?: {
    deepAnalysis: string;
    strategicAdvice: string;
    timelineOutlook: string;
    spiritualPractice: string;
  };
  qualityScore: number;
  symbolicContext: ReadingSymbolicData;
  createdAt: string;
  isUnlocked: boolean;
  userResonated?: 'very_much' | 'somewhat' | 'not_really';
  userFeedbackNote?: string;
  isSaved?: boolean;
}

// MONETIZATION & CREDIT TYPES
export interface CreditTransaction {
  id: string;
  userId: string;
  amount: number; // positive for credits added, negative for spent
  balanceAfter: number;
  type: 'purchase' | 'reading_spend' | 'bonus' | 'refund' | 'coupon';
  description: string;
  readingId?: string;
  createdAt: string;
}

export interface ProductItem {
  id: string;
  name: string;
  description: string;
  price: number; // in USD
  creditValue?: number;
  category: 'credits' | 'reading_pass' | 'subscription' | 'pdf_report';
  features: string[];
  isPopular?: boolean;
  tier?: SubscriptionTier;
}

// CMS & SEO TYPES
export interface CMSArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'astrology' | 'tarot' | 'love' | 'numerology' | 'dreams' | 'spirituality';
  tags: string[];
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    canonicalUrl?: string;
    faqList?: Array<{ question: string; answer: string }>;
  };
  featuredImage: string;
  readingTimeMinutes: number;
  publishedAt: string;
  updatedAt: string;
  status: 'draft' | 'review' | 'approved' | 'published' | 'archived';
  relatedReadingType?: ReadingType;
}

// ADSENSE & DISPLAY AD TYPES
export type AdPlacement =
  | 'article_top'
  | 'article_mid'
  | 'article_bottom'
  | 'desktop_sidebar'
  | 'mobile_inline'
  | 'reading_related_content'
  | 'homepage_content';

export interface AdSettings {
  adsEnabled: boolean;
  provider: 'adsense' | 'custom' | 'test' | 'disabled';
  publisherId: string;
  autoAdsEnabled: boolean;
  articleAdsEnabled: boolean;
  mobileAdsEnabled: boolean;
  desktopAdsEnabled: boolean;
  readingAdsEnabled: boolean;
  homepageAdsEnabled: boolean;
  adDensity: 'low' | 'medium' | 'high';
  adFrequency: number;
  excludedRoutes: string[];
}

export interface ConsentPreferences {
  analytics: boolean;
  advertising: boolean;
  functional: boolean;
  timestamp: string;
  hasResponded: boolean;
}

// SYSTEM METRICS FOR ADMIN
export interface SystemMetrics {
  totalUsers: number;
  activeToday: number;
  totalReadings: number;
  premiumUnlocks: number;
  totalRevenue: number;
  creditsCirculating: number;
  aiTokensUsed: number;
  estimatedAiCost: number;
  averageQualityScore: number;
  adImpressions: number;
  adClicks: number;
  resonanceRate: number;
}
