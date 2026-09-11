// Unified Database Interface for Celestial Oracle
import {
  UserProfile,
  ReadingOutput,
  CreditTransaction,
  ProductItem,
  CMSArticle,
  AdSettings,
  SystemMetrics
} from '../../src/types';
import { checkPostgresHealth } from './postgres';
import { runMigrations } from './migrator';
import { pgService, PostgresService } from './pgService';
import fs from 'fs';
import path from 'path';

export interface IDatabase {
  getOrCreateGuestUser(guestId?: string): Promise<UserProfile>;
  getUser(userId: string): Promise<UserProfile | undefined>;
  updateUserProfile(userId: string, updates: Partial<UserProfile>): Promise<UserProfile>;
  deductCredits(userId: string, amount: number, description: string, readingId?: string): Promise<boolean>;
  addCredits(userId: string, amount: number, description: string, type?: 'purchase' | 'bonus' | 'coupon', referenceId?: string): Promise<UserProfile>;
  getTransactions(userId?: string): Promise<CreditTransaction[]>;
  redeemCoupon(userId: string, code: string): Promise<{ success: boolean; message: string; creditsAwarded?: number }>;
  saveReading(reading: ReadingOutput): Promise<void>;
  getReading(id: string): Promise<ReadingOutput | undefined>;
  getUserReadings(userId: string): Promise<ReadingOutput[]>;
  getAllReadings(): Promise<ReadingOutput[]>;
  recordFeedback(readingId: string, resonance: 'very_much' | 'somewhat' | 'not_really', note?: string): Promise<void>;
  getArticles(statusFilter?: string): Promise<CMSArticle[]>;
  getArticleBySlug(slug: string): Promise<CMSArticle | undefined>;
  saveArticle(article: CMSArticle): Promise<void>;
  getAdSettings(): Promise<AdSettings>;
  updateAdSettings(updates: Partial<AdSettings>): Promise<AdSettings>;
  getProducts(): ProductItem[];
  logAnalytics(event: string, payload: Record<string, any>, userId?: string): Promise<void>;
  logAIUsage(readingId: string, model: string, tokens: number, cost: number, latencyMs: number): Promise<void>;
  getSystemMetrics(): Promise<SystemMetrics>;
  purgeUserData(userId: string): Promise<boolean>;
  getAllUsers(): Promise<UserProfile[]>;
  fulfillPaymentOrder(userId: string, productId: string, paymentId: string, providerEventId?: string): Promise<{ success: boolean; creditsAdded: number; newTier?: string; alreadyProcessed: boolean }>;
  refundPayment?(paymentIdOrProviderPaymentId: string, providerEventId?: string, refundReason?: string): Promise<{ success: boolean; creditsDeducted: number; alreadyProcessed: boolean }>;
  recordFailedPayment?(paymentId: string, providerEventId?: string, failureReason?: string, userId?: string): Promise<void>;
}

// Development JSON Fallback Engine (Strictly for local development without DB)
class DevJsonDatabase implements IDatabase {
  private file = path.join(process.cwd(), 'data_store.json');
  private data: any;

  constructor() {
    this.data = this.load();
  }

  private load() {
    if (fs.existsSync(this.file)) {
      try {
        return JSON.parse(fs.readFileSync(this.file, 'utf-8'));
      } catch (e) {
        console.error('Error parsing data_store.json:', e);
      }
    }
    return {
      users: {
        admin_user: {
          id: 'admin_user',
          name: 'Celestial Oracle Administrator',
          email: 'admin@celestialoracle.com',
          role: 'admin',
          subscriptionTier: 'celestial_unlimited',
          credits: 999,
          createdAt: new Date().toISOString(),
          streakCount: 7,
          hasAdFree: true
        }
      },
      readings: {},
      transactions: [],
      articles: {},
      adSettings: {
        adsEnabled: false,
        provider: 'none',
        publisherId: 'ca-pub-0000000000000000'
      },
      analyticsEvents: [],
      aiLogs: []
    };
  }

  private save() {
    try {
      fs.writeFileSync(this.file, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Failed to save json store:', e);
    }
  }

  async getOrCreateGuestUser(guestId?: string): Promise<UserProfile> {
    const id = guestId || `guest_${Math.random().toString(36).substring(2, 9)}`;
    if (!this.data.users[id]) {
      this.data.users[id] = {
        id,
        name: 'Curious Seeker',
        role: 'guest',
        subscriptionTier: 'free',
        credits: 3,
        streakCount: 1,
        lastDailyDate: new Date().toISOString().split('T')[0],
        hasAdFree: false,
        createdAt: new Date().toISOString()
      };
      this.data.transactions.unshift({
        id: `tx_${Date.now()}_welcome`,
        userId: id,
        amount: 3,
        balanceAfter: 3,
        type: 'bonus',
        description: 'Welcome Seeker Gift Credits',
        createdAt: new Date().toISOString()
      });
      this.save();
    }
    return this.data.users[id];
  }

  async getUser(userId: string): Promise<UserProfile | undefined> {
    return this.data.users[userId];
  }

  async updateUserProfile(userId: string, updates: Partial<UserProfile>): Promise<UserProfile> {
    const user = await this.getOrCreateGuestUser(userId);
    const updated = { ...user, ...updates };
    this.data.users[userId] = updated;
    this.save();
    return updated;
  }

  async deductCredits(userId: string, amount: number, description: string, readingId?: string): Promise<boolean> {
    const user = this.data.users[userId];
    if (!user) return false;
    if (user.subscriptionTier === 'celestial_unlimited') return true;
    if (user.credits < amount) return false;
    user.credits -= amount;
    this.data.transactions.unshift({
      id: `tx_${Date.now()}`,
      userId,
      amount: -amount,
      balanceAfter: user.credits,
      type: 'reading_spend',
      description,
      readingId,
      createdAt: new Date().toISOString()
    });
    this.save();
    return true;
  }

  async addCredits(userId: string, amount: number, description: string, type: 'purchase' | 'bonus' | 'coupon' = 'purchase', referenceId?: string): Promise<UserProfile> {
    const user = await this.getOrCreateGuestUser(userId);
    user.credits += amount;
    this.data.transactions.unshift({
      id: `tx_${Date.now()}`,
      userId,
      amount,
      balanceAfter: user.credits,
      type,
      description,
      createdAt: new Date().toISOString()
    });
    this.save();
    return user;
  }

  async getTransactions(userId?: string): Promise<CreditTransaction[]> {
    if (userId) return this.data.transactions.filter((tx: any) => tx.userId === userId);
    return this.data.transactions;
  }

  async redeemCoupon(userId: string, code: string): Promise<{ success: boolean; message: string; creditsAwarded?: number }> {
    return { success: true, message: 'Coupon redeemed in dev mode', creditsAwarded: 5 };
  }

  async saveReading(reading: ReadingOutput): Promise<void> {
    this.data.readings[reading.id] = {
      ...reading,
      locale: reading.locale || 'fa'
    };
    this.save();
  }

  async getReading(id: string): Promise<ReadingOutput | undefined> {
    const reading = this.data.readings[id];
    if (reading && !reading.locale) {
      reading.locale = 'fa';
    }
    return reading;
  }

  async getUserReadings(userId: string): Promise<ReadingOutput[]> {
    return Object.values(this.data.readings || {})
      .filter((r: any) => r.userId === userId)
      .map((r: any) => ({ ...r, locale: r.locale || 'fa' }))
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()) as ReadingOutput[];
  }

  async getAllReadings(): Promise<ReadingOutput[]> {
    return Object.values(this.data.readings || {})
      .map((r: any) => ({ ...r, locale: r.locale || 'fa' }))
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()) as ReadingOutput[];
  }

  async recordFeedback(readingId: string, resonance: 'very_much' | 'somewhat' | 'not_really', note?: string): Promise<void> {
    if (this.data.readings[readingId]) {
      this.data.readings[readingId].userResonated = resonance;
      this.data.readings[readingId].userFeedbackNote = note;
      this.save();
    }
  }

  async getArticles(statusFilter?: string): Promise<CMSArticle[]> {
    return Object.values(this.data.articles || {}).filter((a: any) =>
      statusFilter ? a.status === statusFilter : true
    ) as CMSArticle[];
  }

  async getArticleBySlug(slug: string): Promise<CMSArticle | undefined> {
    return this.data.articles[slug];
  }

  async saveArticle(article: CMSArticle): Promise<void> {
    this.data.articles[article.slug] = article;
    this.save();
  }

  async getAdSettings(): Promise<AdSettings> {
    return (
      this.data.adSettings || {
        adsEnabled: false,
        provider: 'none',
        publisherId: 'ca-pub-0000000000000000'
      }
    );
  }

  async updateAdSettings(updates: Partial<AdSettings>): Promise<AdSettings> {
    this.data.adSettings = { ...this.data.adSettings, ...updates };
    this.save();
    return this.data.adSettings;
  }

  getProducts(): ProductItem[] {
    return pgService.getProducts();
  }

  async logAnalytics(event: string, payload: Record<string, any>, userId?: string): Promise<void> {
    this.data.analyticsEvents.push({ event, payload, userId, timestamp: new Date().toISOString() });
    this.save();
  }

  async logAIUsage(readingId: string, model: string, tokens: number, cost: number, latencyMs: number): Promise<void> {
    this.data.aiLogs.push({ readingId, model, tokens, cost, latencyMs, timestamp: new Date().toISOString() });
    this.save();
  }

  async getSystemMetrics(): Promise<SystemMetrics> {
    return {
      totalUsers: Object.keys(this.data.users).length,
      activeToday: 1,
      totalReadings: Object.keys(this.data.readings).length,
      premiumUnlocks: 0,
      totalRevenue: 0,
      creditsCirculating: 10,
      aiTokensUsed: 0,
      estimatedAiCost: 0,
      averageQualityScore: 95.0,
      adImpressions: 0,
      adClicks: 0,
      resonanceRate: 100
    };
  }

  async purgeUserData(userId: string): Promise<boolean> {
    delete this.data.users[userId];
    for (const [id, r] of Object.entries(this.data.readings as Record<string, any>)) {
      if (r.userId === userId) delete this.data.readings[id];
    }
    this.data.transactions = this.data.transactions.filter((tx: any) => tx.userId !== userId);
    this.save();
    return true;
  }

  async getAllUsers(): Promise<UserProfile[]> {
    return Object.values(this.data.users);
  }

  async fulfillPaymentOrder(userId: string, productId: string, paymentId: string, providerEventId?: string): Promise<{ success: boolean; creditsAdded: number; newTier?: string; alreadyProcessed: boolean }> {
    return { success: true, creditsAdded: 10, alreadyProcessed: false };
  }

  async refundPayment(paymentIdOrProviderPaymentId: string, providerEventId?: string, refundReason?: string): Promise<{ success: boolean; creditsDeducted: number; alreadyProcessed: boolean }> {
    return { success: true, creditsDeducted: 10, alreadyProcessed: false };
  }

  async recordFailedPayment(paymentId: string, providerEventId?: string, failureReason?: string, userId?: string): Promise<void> {
    // Dev stub
  }
}

// Global Database Singleton
let activeDb: IDatabase | null = null;
let isPostgresActive = false;

export async function initDatabase(): Promise<{ isPostgres: boolean }> {
  const isProduction = process.env.NODE_ENV === 'production';
  const hasDbUrl = Boolean(process.env.DATABASE_URL);

  if (hasDbUrl) {
    try {
      console.log('[Database] DATABASE_URL detected. Connecting to PostgreSQL...');
      const health = await checkPostgresHealth();
      if (!health.ok) {
        throw new Error(health.message);
      }

      console.log('[Database] Running automated migrations...');
      const migrationResult = await runMigrations();
      console.log(`[Database] Migrations verified (${migrationResult.total} total, ${migrationResult.applied.length} freshly applied).`);

      activeDb = pgService;
      isPostgresActive = true;
      console.log('[Database] ✅ PostgreSQL is ACTIVE and configured as the authoritative data source.');
      return { isPostgres: true };
    } catch (err: any) {
      console.error('[Database] ❌ PostgreSQL connection/migration failed:', err.message);
      if (isProduction) {
        throw new Error(`FATAL: PostgreSQL is required in production but failed to initialize: ${err.message}. Refusing to fall back to transient storage.`);
      }
      console.warn('[Database] ⚠️ Falling back to DEVELOPMENT json store because NODE_ENV !== production.');
      activeDb = new DevJsonDatabase();
      isPostgresActive = false;
      return { isPostgres: false };
    }
  } else {
    if (isProduction) {
      throw new Error('FATAL: DATABASE_URL environment variable is required in production. Refusing to run on ephemeral local JSON store.');
    }
    console.warn('[Database] ⚠️ DATABASE_URL is not set. Using DEV JSON fallback (data_store.json).');
    activeDb = new DevJsonDatabase();
    isPostgresActive = false;
    return { isPostgres: false };
  }
}

// Proxied Database Export
export const db: IDatabase = {
  getOrCreateGuestUser: (id) => (activeDb || pgService).getOrCreateGuestUser(id),
  getUser: (id) => (activeDb || pgService).getUser(id),
  updateUserProfile: (id, u) => (activeDb || pgService).updateUserProfile(id, u),
  deductCredits: (id, a, d, r) => (activeDb || pgService).deductCredits(id, a, d, r),
  addCredits: (id, a, d, t, r) => (activeDb || pgService).addCredits(id, a, d, t, r),
  getTransactions: (id) => (activeDb || pgService).getTransactions(id),
  redeemCoupon: (id, c) => (activeDb || pgService).redeemCoupon(id, c),
  saveReading: (r) => (activeDb || pgService).saveReading(r),
  getReading: (id) => (activeDb || pgService).getReading(id),
  getUserReadings: (id) => (activeDb || pgService).getUserReadings(id),
  getAllReadings: () => (activeDb || pgService).getAllReadings(),
  recordFeedback: (id, r, n) => (activeDb || pgService).recordFeedback(id, r, n),
  getArticles: (f) => (activeDb || pgService).getArticles(f),
  getArticleBySlug: (s) => (activeDb || pgService).getArticleBySlug(s),
  saveArticle: (a) => (activeDb || pgService).saveArticle(a),
  getAdSettings: () => (activeDb || pgService).getAdSettings(),
  updateAdSettings: (u) => (activeDb || pgService).updateAdSettings(u),
  getProducts: () => (activeDb || pgService).getProducts(),
  logAnalytics: (e, p, u) => (activeDb || pgService).logAnalytics(e, p, u),
  logAIUsage: (r, m, t, c, l) => (activeDb || pgService).logAIUsage(r, m, t, c, l),
  getSystemMetrics: () => (activeDb || pgService).getSystemMetrics(),
  purgeUserData: (id) => (activeDb || pgService).purgeUserData(id),
  getAllUsers: async () => {
    if (isPostgresActive) {
      const pool = (await import('./postgres')).getPostgresPool();
      const res = await pool.query(`
        SELECT u.id, u.email, u.role, u.credits, u.subscription_tier, u.has_ad_free,
               u.streak_count, u.last_daily_date, u.created_at,
               p.name, p.birth_date, p.birth_time, p.birth_location, p.zodiac_sign, p.mother_name
        FROM users u
        LEFT JOIN user_profiles p ON u.id = p.user_id
        ORDER BY u.created_at DESC LIMIT 100
      `);
      return res.rows.map((r) => ({
        id: r.id,
        name: r.name || 'Curious Seeker',
        email: r.email || undefined,
        role: r.role,
        credits: r.credits,
        subscriptionTier: r.subscription_tier,
        hasAdFree: r.has_ad_free,
        streakCount: r.streak_count,
        lastDailyDate: r.last_daily_date ? r.last_daily_date.toISOString().split('T')[0] : undefined,
        birthDate: r.birth_date ? r.birth_date.toISOString().split('T')[0] : undefined,
        birthTime: r.birth_time || undefined,
        birthLocation: r.birth_location || undefined,
        zodiacSign: r.zodiac_sign || undefined,
        motherName: r.mother_name || undefined,
        createdAt: r.created_at.toISOString()
      }));
    }
    return (activeDb as DevJsonDatabase).getAllUsers();
  },
  fulfillPaymentOrder: (u, pr, pa, pe) => (activeDb || pgService).fulfillPaymentOrder(u, pr, pa, pe),
  refundPayment: (p, pe, r) => (activeDb || pgService).refundPayment ? (activeDb || pgService).refundPayment!(p, pe, r) : Promise.resolve({ success: true, creditsDeducted: 0, alreadyProcessed: false }),
  recordFailedPayment: (p, pe, f, u) => (activeDb || pgService).recordFailedPayment ? (activeDb || pgService).recordFailedPayment!(p, pe, f, u) : Promise.resolve()
};
