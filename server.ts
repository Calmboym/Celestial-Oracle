// Celestial Oracle Full-Stack Server
import express from 'express';
import cookieParser from 'cookie-parser';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { db, initDatabase } from './server/db/index';
import { executeReadingPipeline, ReadingRequestInput } from './server/aiReadingPipeline';
import { TAROT_DECK, TAROT_SPREADS } from './server/tarotData';
import { ZODIAC_SIGNS, calculateAstrologyProfile, calculateZodiacCompatibility } from './server/astrologyData';
import { calculateNumerology } from './server/numerologyEngine';
import { VERIFIED_SPIRITUAL_VERSES, getSpiritualReflection } from './server/spiritualData';
import { analyzeDreamInput } from './server/dreamData';
import {
  createStripeCheckoutSession,
  constructWebhookEvent,
  processStripeWebhookEvent,
  isStripeConfigured,
  getStripeClient
} from './server/stripeService';
import {
  sessionMiddleware,
  requireAdmin,
  createSignedSessionToken,
  setSessionCookie,
  clearSessionCookie,
  getAdminSecretKey,
  AuthenticatedRequest
} from './server/sessionService';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize Authoritative Database (PostgreSQL with Automated Migrations or Dev Fallback)
  await initDatabase();

  // STRIPE WEBHOOK ROUTE (Raw Buffer Body Required for Cryptographic Signature Verification)
  app.post(
    '/api/webhooks/stripe',
    express.raw({ type: 'application/json' }),
    async (req, res) => {
      const sig = req.headers['stripe-signature'];
      if (!sig || typeof sig !== 'string') {
        console.warn('[Stripe Webhook] Rejected: Missing stripe-signature header');
        return res.status(400).json({ error: 'Missing stripe-signature header' });
      }

      try {
        const event = constructWebhookEvent(req.body, sig);
        const result = await processStripeWebhookEvent(event);
        return res.json({ received: true, ...result });
      } catch (err: any) {
        console.error('[Stripe Webhook] Signature verification or processing failed:', err.message);
        return res.status(400).json({ error: 'Webhook signature verification failed', message: err.message });
      }
    }
  );

  app.use(express.json());
  app.use(cookieParser());
  app.use(sessionMiddleware as any);

  // HEALTH CHECK
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString(), platform: 'Celestial Oracle' });
  });

  // AUTH & USER SESSION (SERVER-AUTHENTICATED SESSIONS)
  app.get(['/api/auth/session', '/api/auth/me'], async (req: express.Request, res: express.Response) => {
    try {
      const authReq = req as AuthenticatedRequest;
      let user;

      if (authReq.auth?.userId) {
        user = await db.getUser(authReq.auth.userId);
      }

      if (!user) {
        // Issue a legitimate signed guest session token
        const guestId = `guest_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
        user = await db.getOrCreateGuestUser(guestId);
        const token = createSignedSessionToken(user.id, user.role);
        setSessionCookie(res, token);
        return res.json({ user, authenticated: true, token });
      }

      res.json({ user, authenticated: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/auth/login', async (req: express.Request, res: express.Response) => {
    try {
      const authReq = req as AuthenticatedRequest;
      const { email, name, guestId } = req.body;
      const targetId = authReq.auth?.userId || guestId;
      let user = targetId ? await db.getUser(targetId) : undefined;

      if (user) {
        user = await db.updateUserProfile(user.id, {
          email: email || user.email,
          name: name || user.name,
          role: user.role === 'admin' ? 'admin' : 'user'
        });
      } else {
        user = await db.getOrCreateGuestUser(`user_${Date.now()}`);
        user = await db.updateUserProfile(user.id, { email, name: name || 'Seeker', role: 'user' });
      }

      // Establish new server-signed session token & HttpOnly cookie
      const token = createSignedSessionToken(user.id, user.role);
      setSessionCookie(res, token);

      res.json({ user, token });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // ADMIN CREDENTIAL LOGIN (ESTABLISHES AUTHENTICATED ADMIN SESSION)
  app.post('/api/auth/admin-login', async (req: express.Request, res: express.Response) => {
    try {
      const { adminKey, userId } = req.body;
      const configuredSecret = getAdminSecretKey();

      if (!adminKey || adminKey !== configuredSecret) {
        return res.status(401).json({ error: 'Unauthorized: Invalid administrative credentials.' });
      }

      const targetAdminId = userId || 'admin_user';
      let adminUser = await db.getUser(targetAdminId);

      if (!adminUser) {
        adminUser = await db.getOrCreateGuestUser(targetAdminId);
        adminUser = await db.updateUserProfile(targetAdminId, {
          name: 'Celestial Administrator',
          role: 'admin',
          subscriptionTier: 'celestial_unlimited',
          credits: 999,
          hasAdFree: true
        });
      } else if (adminUser.role !== 'admin') {
        adminUser = await db.updateUserProfile(targetAdminId, { role: 'admin' });
      }

      const token = createSignedSessionToken(adminUser.id, 'admin');
      setSessionCookie(res, token);

      res.json({ success: true, user: adminUser, token });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // DEV-ONLY ADMIN SESSION BOOTSTRAP (DISABLED IN PRODUCTION)
  app.post('/api/auth/dev-admin-session', async (req: express.Request, res: express.Response) => {
    try {
      if (process.env.NODE_ENV === 'production') {
        return res.status(403).json({ error: 'Dev admin bootstrap is strictly disabled in production.' });
      }

      const targetAdminId = req.body?.userId || 'admin_user';
      let adminUser = await db.getUser(targetAdminId);

      if (!adminUser) {
        adminUser = await db.getOrCreateGuestUser(targetAdminId);
        adminUser = await db.updateUserProfile(targetAdminId, {
          name: 'Celestial Administrator',
          role: 'admin',
          subscriptionTier: 'celestial_unlimited',
          credits: 999,
          hasAdFree: true
        });
      } else if (adminUser.role !== 'admin') {
        adminUser = await db.updateUserProfile(targetAdminId, { role: 'admin' });
      }

      const token = createSignedSessionToken(adminUser.id, 'admin');
      setSessionCookie(res, token);

      res.json({ success: true, user: adminUser, token });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // LOGOUT (CLEARS HTTONLY SESSION COOKIE)
  app.post('/api/auth/logout', (req: express.Request, res: express.Response) => {
    clearSessionCookie(res);
    res.json({ success: true, message: 'Logged out successfully.' });
  });

  app.post('/api/auth/profile', async (req, res) => {
    try {
      const { userId, updates } = req.body;
      if (!userId) return res.status(400).json({ error: 'User ID required' });
      const user = await db.updateUserProfile(userId, updates);
      res.json({ user });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/auth/delete-data', async (req, res) => {
    try {
      const { userId } = req.body;
      if (!userId) return res.status(400).json({ error: 'User ID required' });
      // Clear user data per GDPR / privacy rights with full cascading erasure
      await db.purgeUserData(userId);
      clearSessionCookie(res);
      res.json({ success: true, message: 'All personal data, readings, and account records have been permanently erased.' });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // CORE READINGS PIPELINE
  app.post('/api/readings/generate', async (req, res) => {
    try {
      const input: ReadingRequestInput = req.body;
      const userId = input.userId || (req.headers['x-user-id'] as string) || 'guest_temp';
      input.userId = userId;

      const reading = await executeReadingPipeline(input);
      const user = await db.getUser(userId);

      // Check if user has subscription or unlocked status
      if (user && (user.subscriptionTier === 'celestial_unlimited' || user.subscriptionTier === 'mystic')) {
        reading.isUnlocked = true;
        await db.saveReading(reading);
      }

      res.json({ reading, user: await db.getUser(userId) });
    } catch (err) {
      console.error('Error generating reading:', err);
      res.status(500).json({ error: 'Failed to generate symbolic reading.' });
    }
  });

  app.get('/api/readings/history', async (req, res) => {
    try {
      const userId = (req.query.userId as string) || (req.headers['x-user-id'] as string);
      if (!userId) return res.json({ readings: [] });
      const readings = await db.getUserReadings(userId);
      res.json({ readings });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/readings/:id', async (req, res) => {
    try {
      const reading = await db.getReading(req.params.id);
      if (!reading) return res.status(404).json({ error: 'Reading not found' });
      res.json({ reading });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/readings/unlock', async (req, res) => {
    try {
      const { readingId, userId } = req.body;
      const reading = await db.getReading(readingId);
      const user = await db.getUser(userId);

      if (!reading) return res.status(404).json({ error: 'Reading not found' });
      if (!user) return res.status(404).json({ error: 'User not found' });

      if (reading.isUnlocked) {
        return res.json({ success: true, reading, user });
      }

      // Cost: 2 credits for standard reading unlock
      const creditCost = 2;
      const deducted = await db.deductCredits(userId, creditCost, `Unlocked Full Reading: ${reading.title}`, readingId);

      if (!deducted) {
        return res.status(402).json({
          error: 'Insufficient credits',
          required: creditCost,
          currentBalance: user.credits
        });
      }

      reading.isUnlocked = true;
      await db.saveReading(reading);
      await db.logAnalytics('premium_unlocked', { readingId, userId, creditCost }, userId);

      res.json({ success: true, reading, user: await db.getUser(userId) });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/readings/feedback', async (req, res) => {
    try {
      const { readingId, resonance, note } = req.body;
      if (!readingId || !resonance) return res.status(400).json({ error: 'Invalid feedback data' });
      await db.recordFeedback(readingId, resonance, note);
      await db.logAnalytics('reading_feedback', { readingId, resonance });
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // DAILY FORTUNE & CARD OF THE DAY
  app.get('/api/daily/card', (req, res) => {
    const todayStr = new Date().toISOString().split('T')[0];
    // Deterministic daily card hash based on date string
    let hash = 0;
    for (let i = 0; i < todayStr.length; i++) {
      hash = (hash << 5) - hash + todayStr.charCodeAt(i);
      hash |= 0;
    }
    const cardIndex = Math.abs(hash) % TAROT_DECK.length;
    const card = TAROT_DECK[cardIndex];
    res.json({ card, date: todayStr });
  });

  // TAROT ENCYCLOPEDIA & SPREADS
  app.get('/api/tarot/cards', (req, res) => {
    const { suit, arcana, search } = req.query;
    let cards = [...TAROT_DECK];

    if (suit) {
      cards = cards.filter((c) => c.suit === suit);
    }
    if (arcana) {
      cards = cards.filter((c) => c.arcana === arcana);
    }
    if (search) {
      const q = (search as string).toLowerCase();
      cards = cards.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.keywords.some((k) => k.toLowerCase().includes(q)) ||
          c.uprightMeaning.toLowerCase().includes(q)
      );
    }

    res.json({ cards, total: cards.length });
  });

  app.get('/api/tarot/spreads', (req, res) => {
    res.json({ spreads: TAROT_SPREADS });
  });

  // ASTROLOGY API
  app.get('/api/astrology/zodiac', (req, res) => {
    res.json({ zodiacSigns: ZODIAC_SIGNS });
  });

  app.post('/api/astrology/natal', (req, res) => {
    const { birthDate, birthTime, location } = req.body;
    const calculations = calculateAstrologyProfile(birthDate, birthTime, location);
    res.json({ calculations });
  });

  app.post('/api/astrology/compatibility', (req, res) => {
    const { signA, signB } = req.body;
    if (!signA || !signB) return res.status(400).json({ error: 'Both zodiac signs required' });
    const result = calculateZodiacCompatibility(signA, signB);
    res.json({ compatibility: result });
  });

  // NUMEROLOGY API
  app.post('/api/numerology/calculate', (req, res) => {
    const { birthDate, fullName, motherName } = req.body;
    const calculations = calculateNumerology(birthDate, fullName, motherName);
    res.json({ calculations });
  });

  // SPIRITUAL REFLECTIONS API
  app.get('/api/spiritual/verses', (req, res) => {
    const { theme } = req.query;
    if (theme) {
      const verse = getSpiritualReflection(theme as string);
      return res.json({ verse });
    }
    res.json({ verses: VERIFIED_SPIRITUAL_VERSES });
  });

  // DREAM DECODER API
  app.post('/api/dream/analyze', (req, res) => {
    const { description, emotions } = req.body;
    if (!description) return res.status(400).json({ error: 'Dream description required' });
    const result = analyzeDreamInput(description, emotions);
    res.json({ analysis: result });
  });

  // WALLET & MONETIZATION
  app.get('/api/wallet', async (req, res) => {
    try {
      const userId = (req.query.userId as string) || (req.headers['x-user-id'] as string);
      const user = await db.getOrCreateGuestUser(userId);
      const transactions = await db.getTransactions(user.id);
      res.json({ user, transactions });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/wallet/redeem-coupon', async (req, res) => {
    try {
      const { userId, code } = req.body;
      if (!userId || !code) return res.status(400).json({ error: 'User ID and coupon code required' });
      const result = await db.redeemCoupon(userId, code);
      const user = await db.getUser(userId);
      res.json({ ...result, user });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/monetization/products', (req, res) => {
    res.json({ products: db.getProducts() });
  });

  app.post('/api/monetization/create-checkout', async (req, res) => {
    try {
      const { productId, userId } = req.body;
      if (!productId || !userId) {
        return res.status(400).json({ error: 'productId and userId required' });
      }

      const product = db.getProducts().find((p) => p.id === productId);
      if (!product) return res.status(404).json({ error: 'Product not found' });

      const hostUrl = `${req.protocol}://${req.get('host') || 'localhost:3000'}`;
      const session = await createStripeCheckoutSession(userId, productId, hostUrl);

      res.json({
        sessionId: session.sessionId,
        product,
        checkoutUrl: session.checkoutUrl,
        mode: session.mode
      });
    } catch (err: any) {
      console.error('[Create Checkout Error]', err.message);
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/monetization/verify-payment', async (req, res) => {
    try {
      const { sessionId, productId, userId } = req.body;
      const product = db.getProducts().find((p) => p.id === productId);
      if (!product) return res.status(404).json({ error: 'Product not found' });

      const stripe = getStripeClient();
      if (stripe && isStripeConfigured() && sessionId && !sessionId.startsWith('sim_')) {
        try {
          const session = await stripe.checkout.sessions.retrieve(sessionId);
          if (session.payment_status === 'paid' || session.status === 'complete') {
            const paymentIntentId = (typeof session.payment_intent === 'string' ? session.payment_intent : session.id) || session.id;
            await db.fulfillPaymentOrder(userId, productId, paymentIntentId, `verify_${sessionId}`);
          }
        } catch (stripeErr: any) {
          console.warn('[Stripe Verify Session] Could not query Stripe session directly:', stripeErr.message);
        }
      } else if (!isStripeConfigured() && sessionId && (sessionId.startsWith('sim_') || sessionId.startsWith('chk_'))) {
        // Fallback for local simulated development only
        await db.fulfillPaymentOrder(userId, productId, sessionId);
      }

      const user = await db.getUser(userId);
      res.json({ success: true, user, message: `Successfully activated ${product.name}!` });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // CMS ARTICLES
  app.get('/api/cms/articles', async (req, res) => {
    try {
      const { category, tag } = req.query;
      let articles = await db.getArticles('published');
      if (category) {
        articles = articles.filter((a) => a.category === category);
      }
      if (tag) {
        articles = articles.filter((a) => a.tags.includes(tag as string));
      }
      res.json({ articles });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/cms/articles/:slug', async (req, res) => {
    try {
      const article = await db.getArticleBySlug(req.params.slug);
      if (!article) return res.status(404).json({ error: 'Article not found' });
      const published = await db.getArticles('published');
      const related = published
        .filter((a) => a.slug !== article.slug && a.category === article.category)
        .slice(0, 3);
      res.json({ article, related });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // ADSENSE & DISPLAY ADS ARCHITECTURE
  app.get('/api/ads/config', async (req, res) => {
    try {
      const settings = await db.getAdSettings();
      res.json({ settings });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/ads/track', async (req, res) => {
    try {
      const { placement, eventType, device, pageType } = req.body;
      await db.logAnalytics(eventType === 'click' ? 'ad_click' : 'ad_slot_viewed', {
        placement,
        device,
        pageType
      });
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/analytics/track', async (req, res) => {
    try {
      const { event, payload } = req.body;
      if (event) {
        await db.logAnalytics(event, payload || {});
      }
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/analytics/summary', async (req, res) => {
    try {
      const metrics = await db.getSystemMetrics();
      const readings = await db.getAllReadings();
      const readingsByType: Record<string, number> = {
        daily_fortune: 0,
        tarot_reading: 0,
        love_reading: 0,
        astrology_natal: 0,
        numerology: 0,
        dream_interpretation: 0,
        spiritual_reflection: 0
      };
      let feedbackVeryMuch = 0;
      let feedbackSomewhat = 0;
      let feedbackNotReally = 0;

      readings.forEach((r) => {
        readingsByType[r.readingType] = (readingsByType[r.readingType] || 0) + 1;
        if (r.userResonated === 'very_much') feedbackVeryMuch++;
        else if (r.userResonated === 'somewhat') feedbackSomewhat++;
        else if (r.userResonated === 'not_really') feedbackNotReally++;
      });

      res.json({
        analytics: {
          totalReadings: metrics.totalReadings || readings.length,
          totalRevenueUSD: metrics.totalRevenue || 0,
          totalCreditsSpent: metrics.creditsCirculating || 0,
          averageQualityScore: metrics.averageQualityScore || 95,
          readingsByType,
          feedbackStats: {
            very_much: feedbackVeryMuch,
            somewhat: feedbackSomewhat,
            not_really: feedbackNotReally
          }
        }
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // ADMIN DASHBOARD APIS (SECURED STRICTLY BY SERVER-AUTHENTICATED SESSIONS & ADMIN_SECRET_KEY)
  app.get('/api/admin/metrics', requireAdmin as any, async (req, res) => {
    try {
      const metrics = await db.getSystemMetrics();
      res.json({ metrics });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/admin/readings', requireAdmin, async (req, res) => {
    try {
      const readings = (await db.getAllReadings()).slice(0, 50);
      res.json({ readings });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/admin/users', requireAdmin, async (req, res) => {
    try {
      const users = await db.getAllUsers();
      res.json({ users });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/admin/cms/article', requireAdmin, async (req, res) => {
    try {
      const article = req.body;
      if (!article || !article.slug) return res.status(400).json({ error: 'Article slug required' });
      await db.saveArticle(article);
      res.json({ success: true, article });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/admin/ads/config', requireAdmin, async (req, res) => {
    try {
      const updates = req.body;
      const settings = await db.updateAdSettings(updates);
      res.json({ success: true, settings });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // SEO SITEMAP & ROBOTS (BILINGUAL FA/EN WITH HREFLANG)
  app.get('/sitemap.xml', async (req, res) => {
    try {
      const articles = await db.getArticles('published');
      const staticRoutes = [
        '',
        '/tarot-reading',
        '/love-reading',
        '/daily-fortune',
        '/astrology-reading',
        '/numerology',
        '/dream-interpretation',
        '/spiritual-reflection',
        '/tarot/cards',
        '/tarot/spreads',
        '/astrology/zodiac',
        '/compatibility',
        '/pricing',
        '/about',
        '/privacy',
        '/terms'
      ];

      const host = process.env.APP_URL || 'https://celestialoracle.com';
      let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;

      // Persian Default Routes
      staticRoutes.forEach((route) => {
        const faUrl = `${host}${route}`;
        const enUrl = `${host}/en${route}`;
        xml += `  <url>\n    <loc>${faUrl}</loc>\n    <xhtml:link rel="alternate" hreflang="fa" href="${faUrl}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${faUrl}"/>\n    <changefreq>daily</changefreq>\n    <priority>${route === '' ? '1.0' : '0.8'}</priority>\n  </url>\n`;
        xml += `  <url>\n    <loc>${enUrl}</loc>\n    <xhtml:link rel="alternate" hreflang="fa" href="${faUrl}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${faUrl}"/>\n    <changefreq>daily</changefreq>\n    <priority>${route === '' ? '0.9' : '0.7'}</priority>\n  </url>\n`;
      });

      articles.forEach((art) => {
        const lastModDate = String(art.updatedAt || art.publishedAt || '2026-01-01').split('T')[0];
        const faUrl = `${host}/articles/${art.slug}`;
        const enUrl = `${host}/en/articles/${art.slug}`;
        xml += `  <url>\n    <loc>${faUrl}</loc>\n    <xhtml:link rel="alternate" hreflang="fa" href="${faUrl}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>\n    <lastmod>${lastModDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
        xml += `  <url>\n    <loc>${enUrl}</loc>\n    <xhtml:link rel="alternate" hreflang="fa" href="${faUrl}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>\n    <lastmod>${lastModDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`;
      });

      xml += `</urlset>`;
      res.setHeader('Content-Type', 'application/xml');
      res.send(xml);
    } catch (err: any) {
      res.status(500).send('Error generating sitemap');
    }
  });

  app.get('/robots.txt', (req, res) => {
    const host = process.env.APP_URL || 'https://celestialoracle.com';
    const text = `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /checkout\nDisallow: /account\n\nSitemap: ${host}/sitemap.xml`;
    res.setHeader('Content-Type', 'text/plain');
    res.send(text);
  });

  app.get('/ads.txt', (req, res) => {
    const pubId = process.env.ADSENSE_PUBLISHER_ID || 'ca-pub-1234567890123456';
    const cleanPub = pubId.replace(/^ca-/, '');
    res.setHeader('Content-Type', 'text/plain');
    res.send(`google.com, ${cleanPub}, DIRECT, f08c47fec0942fa0\n`);
  });

  // VITE DEV MIDDLEWARE / STATIC FILE SERVING
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Celestial Oracle Server running on port ${PORT}`);
  });
}

startServer();
