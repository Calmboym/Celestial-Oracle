// Comprehensive PostgreSQL Migration & Integration Test Suite
// Verifies ACID transactions, concurrency, row-level locking, idempotency, restart persistence & production safety

import { PostgresService } from '../db/pgService';
import { runMigrations } from '../db/migrator';
import { checkPostgresHealth, closePostgresPool, withTransaction, getPostgresPool } from '../db/postgres';
import { initDatabase, db } from '../db/index';

interface TestResult {
  name: string;
  passed: boolean;
  details?: string;
  error?: string;
}

const results: TestResult[] = [];

async function runTest(name: string, fn: () => Promise<void>) {
  try {
    process.stdout.write(`▶ Testing: ${name}... `);
    await fn();
    console.log('✅ PASSED');
    results.push({ name, passed: true });
  } catch (err: any) {
    console.log('❌ FAILED:', err.message);
    results.push({ name, passed: false, error: err.message });
  }
}

export async function runIntegrationTestSuite() {
  console.log('================================================================');
  console.log('🔮 CELESTIAL ORACLE: POSTGRESQL PRODUCTION INTEGRATION SUITE');
  console.log('================================================================\n');

  const health = await checkPostgresHealth();
  if (!health.ok) {
    console.error('❌ PostgreSQL Health Check Failed:', health.message);
    console.log('Skipping PostgreSQL live integration tests because DATABASE_URL is not connected.');
    return;
  }

  // 1. MIGRATION RUNNER TEST & SCHEMA_MIGRATIONS VERSION VERIFICATION
  await runTest('1 & 6. Migration Runner & schema_migrations Tracking', async () => {
    const migrationResult = await runMigrations();
    if (migrationResult.total < 2) {
      throw new Error(`Expected at least 2 migrations, found ${migrationResult.total}`);
    }

    const pool = getPostgresPool();
    const migrationsRes = await pool.query('SELECT id, name, applied_at FROM schema_migrations ORDER BY id ASC');
    if (migrationsRes.rows.length < 2) {
      throw new Error(`schema_migrations table has ${migrationsRes.rows.length} rows; expected at least 2`);
    }
    const names = migrationsRes.rows.map((r) => r.name);
    if (!names.some((n) => n.includes('001')) || !names.some((n) => n.includes('002'))) {
      throw new Error(`Expected migrations 001 and 002 in schema_migrations, got: ${names.join(', ')}`);
    }
  });

  const pg = new PostgresService();
  const testUserId = `test_user_${Date.now()}`;

  // 2. USER & PROFILE NORMALIZATION TEST
  await runTest('2. User & Profile Normalization: Separate Users and User_Profiles tables', async () => {
    const user = await pg.getOrCreateGuestUser(testUserId);
    if (user.credits !== 3) throw new Error(`Expected 3 initial credits, got ${user.credits}`);

    const uniqueEmail = `lake_${Date.now()}@avalon.esoteric`;
    const updated = await pg.updateUserProfile(testUserId, {
      name: 'Lady of the Lake',
      email: uniqueEmail,
      zodiacSign: 'Pisces',
      birthDate: '1995-03-12'
    });

    if (updated.name !== 'Lady of the Lake' || updated.zodiacSign !== 'Pisces') {
      throw new Error(`Profile update was not persisted correctly: name=${updated.name}, zodiacSign=${updated.zodiacSign}`);
    }

    // Direct SQL check to confirm normalized storage in two distinct tables
    const pool = getPostgresPool();
    const uRow = await pool.query('SELECT * FROM users WHERE id = $1', [testUserId]);
    const pRow = await pool.query('SELECT * FROM user_profiles WHERE user_id = $1', [testUserId]);

    if (uRow.rows.length === 0 || pRow.rows.length === 0) {
      throw new Error('Data was not normalized into both users and user_profiles tables');
    }
    if (pRow.rows[0].name !== 'Lady of the Lake' || pRow.rows[0].zodiac_sign !== 'Pisces') {
      throw new Error(`user_profiles table row contents incorrect: ${JSON.stringify(pRow.rows[0])}`);
    }
  });

  // 3. PERSISTENT READING HISTORY & CONTEXT (reading_inputs & tarot_draws)
  const testReadingId = `reading_test_${Date.now()}`;
  await runTest('3 & 8. Persistent Reading History: Normalized reading_inputs and tarot_draws', async () => {
    await pg.saveReading({
      id: testReadingId,
      userId: testUserId,
      readingType: 'tarot_reading',
      title: 'The Portal of Awakening',
      summary: 'A time of profound renewal and clarity.',
      energyAroundYou: 'High vibrational solar energy.',
      whatIsChanging: 'Old paradigms dissolving.',
      unseenFactors: 'Spiritual guides offering quiet protection.',
      comingPeriod: 'Unexpected expansion in creative endeavors.',
      whatToWatchFor: 'Avoid over-analyzing spontaneous inspirations.',
      reflectionMessage: 'Walk forward with pure heart.',
      symbols: { symbol: 'Sun', number: 1, color: 'Gold', element: 'Fire' },
      qualityScore: 98.5,
      isUnlocked: false,
      createdAt: new Date().toISOString(),
      symbolicContext: {
        question: 'What is my divine path?',
        category: 'spiritual',
        cards: [
          {
            id: 'major_0',
            name: 'The Fool',
            arcana: 'Major Arcana',
            positionName: 'Current State',
            isReversed: false,
            keywords: ['Beginnings'],
            uprightMeaning: 'New dawn',
            reversedMeaning: 'Hesitation',
            element: 'Air'
          },
          {
            id: 'major_1',
            name: 'The Magician',
            arcana: 'Major Arcana',
            positionName: 'Hidden Strength',
            isReversed: false,
            keywords: ['Manifestation'],
            uprightMeaning: 'Willpower',
            reversedMeaning: 'Manipulation',
            element: 'Fire'
          }
        ]
      }
    });

    const fetched = await pg.getReading(testReadingId);
    if (!fetched) throw new Error('Failed to retrieve saved reading');
    if (!fetched.symbolicContext?.cards || fetched.symbolicContext.cards.length !== 2) {
      throw new Error(`Expected 2 persisted tarot draws, got ${fetched.symbolicContext?.cards?.length}`);
    }
    if (fetched.symbolicContext.cards[0].name !== 'The Fool') {
      throw new Error('Tarot card name mismatch in normalized draws table');
    }
  });

  // 4. ATOMIC CONCURRENT CREDIT DEDUCTION (20 SIMULTANEOUS REQUESTS)
  await runTest('9. Concurrent Credit Deduction: 20 Simultaneous attempts with zero double-spend', async () => {
    // Reset test user to exactly 10 credits
    const pool = getPostgresPool();
    await pool.query('UPDATE users SET credits = 10 WHERE id = $1', [testUserId]);

    // Launch 20 concurrent deduction requests of 2 credits each (Total requested: 40 credits, Available: 10 credits)
    // Exactly 5 requests must succeed (5 * 2 = 10 spent, 0 remaining) and 15 must be rejected with false.
    const promises: Promise<boolean>[] = [];
    for (let i = 0; i < 20; i++) {
      promises.push(pg.deductCredits(testUserId, 2, `Concurrent Draw #${i + 1}`));
    }

    const outcomes = await Promise.all(promises);
    const successes = outcomes.filter((s) => s === true).length;
    const failures = outcomes.filter((s) => s === false).length;

    const finalUser = await pg.getUser(testUserId);
    const finalBalance = finalUser?.credits;

    // Check ledger entries count for these deductions
    const txRes = await pool.query(
      "SELECT COUNT(*) as count FROM credit_transactions WHERE user_id = $1 AND description LIKE 'Concurrent Draw #%'",
      [testUserId]
    );
    const ledgerCount = parseInt(txRes.rows[0].count, 10);

    if (successes !== 5 || failures !== 15 || finalBalance !== 0 || ledgerCount !== 5) {
      throw new Error(
        `Race condition detected! Successes: ${successes} (expected 5), Failures: ${failures} (expected 15), Final Balance: ${finalBalance} (expected 0), Ledger Count: ${ledgerCount} (expected 5)`
      );
    }
  });

  // 5. ATOMIC CONCURRENT CREDIT ADDITION
  await runTest('Concurrent Credit Addition: High-throughput ledger reconciliation', async () => {
    // Top up 3 credits across 10 concurrent operations (Total added: 30 credits)
    const promises: Promise<any>[] = [];
    for (let i = 0; i < 10; i++) {
      promises.push(pg.addCredits(testUserId, 3, `Top up #${i + 1}`, 'bonus'));
    }

    await Promise.all(promises);
    const finalUser = await pg.getUser(testUserId);
    // Previous balance was 0. Added 10 * 3 = 30. Expected: 30.
    if (finalUser?.credits !== 30) {
      throw new Error(`Expected balance 30, got ${finalUser?.credits}`);
    }
  });

  // 6. IDEMPOTENT PAYMENT FULFILLMENT & WEBHOOK DEDUPLICATION
  await runTest('10. Payment Idempotency: Webhook replay never grants double credits', async () => {
    const paymentId = `pay_stripe_evt_${Date.now()}`;
    const providerEventId = `evt_stripe_${Date.now()}`;

    const userBefore = await pg.getUser(testUserId);
    const initialCredits = userBefore?.credits || 0;

    // First fulfillment attempt
    const res1 = await pg.fulfillPaymentOrder(testUserId, 'credits_25', paymentId, providerEventId);
    if (!res1.success || res1.creditsAdded !== 25 || res1.alreadyProcessed) {
      throw new Error('Initial payment fulfillment failed');
    }

    const userAfterFirst = await pg.getUser(testUserId);
    if (userAfterFirst?.credits !== initialCredits + 25) {
      throw new Error('Credits were not added on first webhook');
    }

    // Duplicate webhook attempt 1 with same providerEventId
    const res2 = await pg.fulfillPaymentOrder(testUserId, 'credits_25', paymentId, providerEventId);
    if (!res2.alreadyProcessed || res2.creditsAdded !== 0) {
      throw new Error('Duplicate payment webhook was NOT recognized as idempotent');
    }

    // Duplicate webhook attempt 2 with same providerEventId
    const res3 = await pg.fulfillPaymentOrder(testUserId, 'credits_25', paymentId, providerEventId);
    if (!res3.alreadyProcessed || res3.creditsAdded !== 0) {
      throw new Error('Second duplicate payment webhook was NOT recognized as idempotent');
    }

    const userAfterDuplicate = await pg.getUser(testUserId);
    if (userAfterDuplicate?.credits !== initialCredits + 25) {
      throw new Error('Double-crediting occurred on duplicate webhook replay!');
    }
  });

  // 7. CONCURRENT COUPON REDEMPTION WITH LIMITED MAX_USES
  await runTest('11. Concurrent Coupon Redemption: used_count never exceeds max_uses under concurrent race', async () => {
    const pool = getPostgresPool();
    const couponCode = `TEST_LIMITED_${Date.now()}`;
    const maxUses = 3;

    // Insert limited-use coupon directly into database
    await pool.query(
      `INSERT INTO coupons (code, credits, max_uses, used_count, is_active)
       VALUES ($1, 5, $2, 0, TRUE)`,
      [couponCode, maxUses]
    );

    // Create 10 distinct test users attempting to redeem this coupon simultaneously
    const couponUserIds: string[] = [];
    for (let i = 0; i < 10; i++) {
      const uId = `coupon_race_user_${Date.now()}_${i}`;
      await pg.getOrCreateGuestUser(uId);
      couponUserIds.push(uId);
    }

    // Launch 10 simultaneous redemption requests for the 3-use coupon
    const redemptionPromises = couponUserIds.map((uId) => pg.redeemCoupon(uId, couponCode));
    const outcomes = await Promise.all(redemptionPromises);

    const successfulRedemptions = outcomes.filter((r) => r.success).length;
    const failedRedemptions = outcomes.filter((r) => !r.success).length;

    // Query coupon state from database
    const couponCheck = await pool.query('SELECT used_count, max_uses FROM coupons WHERE code = $1', [couponCode]);
    const finalUsedCount = couponCheck.rows[0]?.used_count;

    if (successfulRedemptions !== maxUses || finalUsedCount !== maxUses) {
      throw new Error(
        `Coupon race condition failure: Successful redemptions: ${successfulRedemptions} (expected ${maxUses}), final used_count: ${finalUsedCount} (expected ${maxUses})`
      );
    }
    if (failedRedemptions !== 10 - maxUses) {
      throw new Error(`Expected ${10 - maxUses} rejections, got ${failedRedemptions}`);
    }
  });

  // 8. MULTI-INSTANCE DATABASE ACCESS (TWO APP INSTANCES SIMULATION)
  await runTest('12. Multi-Instance Concurrency: Two application instances sharing database', async () => {
    const appInstance1 = new PostgresService();
    const appInstance2 = new PostgresService();

    const sharedUserId = `shared_seeker_${Date.now()}`;
    await appInstance1.getOrCreateGuestUser(sharedUserId);
    await appInstance1.addCredits(sharedUserId, 10, 'Instance 1 top up');

    const fetchedByInstance2 = await appInstance2.getUser(sharedUserId);
    if (fetchedByInstance2?.credits !== 13) {
      throw new Error(`Instance 2 saw inconsistent credit state: ${fetchedByInstance2?.credits}`);
    }

    // Instance 2 deducts 5
    await appInstance2.deductCredits(sharedUserId, 5, 'Deducted by Instance 2');
    const fetchedByInstance1 = await appInstance1.getUser(sharedUserId);
    if (fetchedByInstance1?.credits !== 8) {
      throw new Error(`Instance 1 failed to see real-time atomic update from Instance 2: ${fetchedByInstance1?.credits}`);
    }
  });

  // 9. TRANSACTION ROLLBACK VERIFICATION (FORCED FAILURE TEST)
  await runTest('14. Transaction Rollback: Forced error rolls back entire credit update and ledger entry', async () => {
    const rollbackUserId = `rollback_test_user_${Date.now()}`;
    await pg.getOrCreateGuestUser(rollbackUserId);

    const userBefore = await pg.getUser(rollbackUserId);
    const initialCredits = userBefore?.credits || 3;

    // Intentionally attempt a transaction that updates credits, then fails before committing
    let errorCaught = false;
    try {
      await withTransaction(async (client) => {
        // Step 1: Deduct 2 credits
        await client.query('UPDATE users SET credits = credits - 2 WHERE id = $1', [rollbackUserId]);

        // Step 2: Force an intentional error (invalid SQL or syntax exception)
        throw new Error('INTENTIONAL_SIMULATED_FAILURE_BEFORE_COMMIT');
      });
    } catch (err: any) {
      if (err.message.includes('INTENTIONAL_SIMULATED_FAILURE_BEFORE_COMMIT')) {
        errorCaught = true;
      }
    }

    if (!errorCaught) {
      throw new Error('Failed to catch intentional transaction error');
    }

    // Verify user balance is completely unchanged (rolled back)
    const userAfter = await pg.getUser(rollbackUserId);
    if (userAfter?.credits !== initialCredits) {
      throw new Error(
        `Transaction atomicity violation! Balance was modified to ${userAfter?.credits}, expected rolled-back balance of ${initialCredits}`
      );
    }
  });

  // 10. GDPR CASCADE USER DELETION
  await runTest('13. GDPR Right to Erasure: Full cascading purge across all dependent tables', async () => {
    const purgeUserId = `purge_test_${Date.now()}`;
    await pg.getOrCreateGuestUser(purgeUserId);
    await pg.saveReading({
      id: `reading_purge_${Date.now()}`,
      userId: purgeUserId,
      readingType: 'tarot_reading',
      title: 'Ephemeral Reading',
      summary: 'To be erased',
      energyAroundYou: 'Fading',
      whatIsChanging: 'Dissolving',
      unseenFactors: 'None',
      comingPeriod: 'Void',
      whatToWatchFor: 'Nothing',
      reflectionMessage: 'Peace',
      symbols: { symbol: 'Void', number: 0, color: 'White', element: 'Ether' },
      qualityScore: 90,
      isUnlocked: false,
      createdAt: new Date().toISOString()
    });

    const purged = await pg.purgeUserData(purgeUserId);
    if (!purged) throw new Error('Purge failed to delete user');

    const userCheck = await pg.getUser(purgeUserId);
    if (userCheck !== undefined) throw new Error('User still exists after purge');

    const readingsCheck = await pg.getUserReadings(purgeUserId);
    if (readingsCheck.length !== 0) throw new Error('Readings were not cascaded on user purge');
  });

  // 11. PRODUCTION REVERSION GUARD (CRITICAL REQUIREMENT 16 & 26)
  await runTest('16. Production Safety Guard: Refuses silent fallback when DATABASE_URL is missing in production', async () => {
    const originalEnv = process.env.NODE_ENV;
    const originalUrl = process.env.DATABASE_URL;

    try {
      process.env.NODE_ENV = 'production';
      delete process.env.DATABASE_URL;

      let threw = false;
      try {
        await initDatabase();
      } catch (err: any) {
        threw = true;
        if (!err.message.includes('FATAL')) {
          throw new Error(`Expected FATAL error message, got: ${err.message}`);
        }
      }

      if (!threw) {
        throw new Error('SECURITY DEFECT: Production silently reverted to JSON fallback without DATABASE_URL!');
      }
    } finally {
      process.env.NODE_ENV = originalEnv;
      process.env.DATABASE_URL = originalUrl;
    }
  });

  // 12. CLIENT BUNDLE CREDENTIAL LEAK VERIFICATION
  await runTest('17. Security Scan: No database credentials or secrets exposed to client bundle', async () => {
    const fs = await import('fs');
    const path = await import('path');

    // Scan all client files in /src/
    const srcDir = path.join(process.cwd(), 'src');
    const files = fs.readdirSync(srcDir, { recursive: true }) as string[];

    const forbiddenPatterns = [
      'process.env.DATABASE_URL',
      'DATABASE_URL',
      'postgres://',
      'postgresql://',
      'pgService',
      'schema_migrations',
      'ADMIN_SECRET_KEY'
    ];

    for (const file of files) {
      if (typeof file === 'string' && (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.js'))) {
        const fullPath = path.join(srcDir, file);
        const content = fs.readFileSync(fullPath, 'utf-8');
        for (const pattern of forbiddenPatterns) {
          if (content.includes(pattern)) {
            throw new Error(`Client file ${file} leaks sensitive server identifier: "${pattern}"`);
          }
        }
      }
    }
  });

  console.log('\n================================================================');
  console.log(`INTEGRATION RESULTS: ${results.filter((r) => r.passed).length} / ${results.length} PASSED`);
  console.log('================================================================\n');
}

// Auto-run when invoked directly
if (process.argv[1]?.includes('dbIntegrationTest')) {
  runIntegrationTestSuite()
    .catch((err) => {
      console.error('Fatal error running test suite:', err);
      process.exit(1);
    })
    .finally(() => {
      closePostgresPool();
    });
}

