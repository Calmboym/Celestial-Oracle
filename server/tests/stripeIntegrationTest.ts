// Celestial Oracle - Stripe Test Mode & Webhook Integration Test Suite
import Stripe from 'stripe';
import { db, initDatabase } from '../db/index';
import {
  constructWebhookEvent,
  processStripeWebhookEvent,
  getServerAuthoritativeProduct,
  getStripeClient
} from '../stripeService';
import { getPostgresPool } from '../db/postgres';

async function runStripeIntegrationTests() {
  console.log('================================================================');
  console.log('⚡ CELESTIAL ORACLE — STRIPE TEST MODE INTEGRATION TEST SUITE ⚡');
  console.log('================================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, testName: string, detail?: string) {
    if (condition) {
      console.log(`  ✅ PASS: ${testName}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${testName}`);
      if (detail) console.error(`     Detail: ${detail}`);
      failed++;
    }
  }

  // Set up mock test environment keys
  const testWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';
  const testSecretKey = '';
  process.env.STRIPE_WEBHOOK_SECRET = testWebhookSecret;
  process.env.STRIPE_SECRET_KEY = testSecretKey;
  process.env.PAYMENT_PROVIDER = 'stripe';

  // 1. Initialize DB
  const dbInit = await initDatabase();
  assert(dbInit.isPostgres, 'PostgreSQL initialized as authoritative persistence');

  // 2. Server-Authoritative Product Verification
  console.log('\n--- 1. SERVER-AUTHORITATIVE PRODUCT CATALOG ---');
  const creditProduct = getServerAuthoritativeProduct('credits_10');
  assert(Boolean(creditProduct), 'Authoritative product credits_10 found');
  assert(creditProduct?.price === 4.99, 'Product price is server-authoritative ($4.99)');
  assert(creditProduct?.creditValue === 10, 'Product credit value is server-authoritative (10 credits)');

  const creditProduct25 = getServerAuthoritativeProduct('credits_25');
  assert(creditProduct25?.price === 9.99, 'Product credits_25 price is server-authoritative ($9.99)');

  const subProduct = getServerAuthoritativeProduct('sub_celestial');
  assert(Boolean(subProduct), 'Authoritative subscription product found');
  assert(subProduct?.tier === 'celestial_unlimited', 'Subscription tier mapping is valid');

  const invalidProduct = getServerAuthoritativeProduct('fake_free_pack_99999');
  assert(invalidProduct === undefined, 'Client spoofed product IDs are strictly rejected');

  // 3. Security Guard: Live Key Rejection in Test Mode
  console.log('\n--- 2. SECURITY GUARD: LIVE KEY REJECTION IN TEST MODE ---');
  const originalKey = process.env.STRIPE_SECRET_KEY;
  process.env.STRIPE_SECRET_KEY = '';
  let liveKeyBlocked = false;
  try {
    // Pass explicit key to trigger validation
    getStripeClient(process.env.STRIPE_SECRET_KEY);
  } catch (err: any) {
    liveKeyBlocked = err.message.includes('Live Stripe secret key detected');
  } finally {
    process.env.STRIPE_SECRET_KEY = testSecretKey;
  }
  assert(liveKeyBlocked, 'Live Stripe key (sk_live_...) was blocked and raised security exception');

  // 4. Cryptographic HMAC Webhook Signature Verification
  console.log('\n--- 3. STRIPE WEBHOOK SIGNATURE VERIFICATION ---');
  const stripe = new Stripe(testSecretKey, { apiVersion: '2025-02-24.acacia' as any });

  const testPayload = JSON.stringify({
    id: `evt_test_${Date.now()}`,
    object: 'event',
    api_version: '2025-02-24.acacia',
    type: 'ping',
    data: { object: {} }
  });

  const validSignature = stripe.webhooks.generateTestHeaderString({
    payload: testPayload,
    secret: testWebhookSecret
  });

  let verifiedEvent: Stripe.Event | null = null;
  try {
    verifiedEvent = constructWebhookEvent(testPayload, validSignature);
  } catch (err) {
    console.error('Signature error:', err);
  }
  assert(Boolean(verifiedEvent && (verifiedEvent.type as string) === 'ping'), 'Valid Stripe HMAC webhook signature successfully verified');

  let tamperedCaught = false;
  try {
    const tamperedPayload = testPayload + ' ';
    constructWebhookEvent(tamperedPayload, validSignature);
  } catch (err: any) {
    tamperedCaught = true;
  }
  assert(tamperedCaught, 'Tampered webhook payload rejected with signature verification error');

  // 5. Webhook Event: checkout.session.completed with PostgreSQL Transaction
  console.log('\n--- 4. END-TO-END FULFILLMENT: checkout.session.completed ---');
  const testUserId = `usr_stripe_test_${Date.now()}`;
  await db.getOrCreateGuestUser(testUserId);
  const initialUser = await db.getUser(testUserId);
  const initialCredits = initialUser?.credits || 0;

  const eventId1 = `evt_test_checkout_${Date.now()}`;
  const paymentIntentId1 = `pi_test_${Date.now()}_abc`;

  const checkoutSessionCompletedEvent: Stripe.Event = {
    id: eventId1,
    object: 'event',
    api_version: '2025-02-24.acacia',
    created: Math.floor(Date.now() / 1000),
    type: 'checkout.session.completed',
    data: {
      object: {
        id: `cs_test_${Date.now()}`,
        object: 'checkout.session',
        client_reference_id: testUserId,
        payment_intent: paymentIntentId1,
        payment_status: 'paid',
        status: 'complete',
        metadata: {
          userId: testUserId,
          productId: 'credits_10'
        }
      } as any
    },
    livemode: false,
    pending_webhooks: 0,
    request: { id: null, idempotency_key: null }
  };

  const fulfillResult = await processStripeWebhookEvent(checkoutSessionCompletedEvent);
  assert(fulfillResult.success, 'checkout.session.completed successfully processed');
  assert(fulfillResult.alreadyProcessed === false, 'Event marked as freshly processed (not previously recorded)');

  const userAfterCredit = await db.getUser(testUserId);
  assert(
    (userAfterCredit?.credits || 0) === initialCredits + 10,
    `User credits atomically updated from ${initialCredits} to ${initialCredits + 10} in PostgreSQL`
  );

  // 6. Idempotency Check: Replay the identical webhook event
  console.log('\n--- 5. IDEMPOTENCY & DOUBLE-CREDIT PROTECTION ---');
  const replayResult = await processStripeWebhookEvent(checkoutSessionCompletedEvent);
  assert(replayResult.success, 'Replayed webhook acknowledged safely with success');
  assert(replayResult.alreadyProcessed === true, 'Replayed webhook correctly detected as already processed (idempotency key matched)');

  const userAfterReplay = await db.getUser(testUserId);
  assert(
    userAfterReplay?.credits === userAfterCredit?.credits,
    'User balance remained unchanged on replay (double-crediting prevented)'
  );

  // 7. Verify Payments & Credit Ledger in PostgreSQL
  console.log('\n--- 6. POSTGRESQL PAYMENT & CREDIT TRANSACTION AUDIT ---');
  const pool = getPostgresPool();
  const paymentRecord = await pool.query('SELECT * FROM payments WHERE id = $1', [paymentIntentId1]);
  assert(paymentRecord.rows.length === 1, 'Payment record saved with provider_payment_id in PostgreSQL');
  assert(paymentRecord.rows[0].status === 'succeeded', 'Payment status is "succeeded"');
  assert(paymentRecord.rows[0].provider_event_id === eventId1, 'Payment linked to provider_event_id for auditability');

  const creditTx = await pool.query('SELECT * FROM credit_transactions WHERE reference_id = $1', [paymentIntentId1]);
  assert(creditTx.rows.length === 1, 'Credit ledger transaction recorded for purchase');
  assert(creditTx.rows[0].type === 'purchase', 'Credit transaction type is "purchase"');
  assert(creditTx.rows[0].amount === 10, 'Credit transaction amount is +10');

  // 8. Payment Failed Handling: payment_intent.payment_failed
  console.log('\n--- 7. PAYMENT FAILED HANDLING ---');
  const failedEventId = `evt_test_failed_${Date.now()}`;
  const failedPaymentIntentId = `pi_test_fail_${Date.now()}`;

  const paymentFailedEvent: Stripe.Event = {
    id: failedEventId,
    object: 'event',
    api_version: '2025-02-24.acacia',
    created: Math.floor(Date.now() / 1000),
    type: 'payment_intent.payment_failed',
    data: {
      object: {
        id: failedPaymentIntentId,
        object: 'payment_intent',
        metadata: { userId: testUserId, productId: 'credits_10' },
        last_payment_error: { message: 'Your card was declined (test mode simulation).' }
      } as any
    },
    livemode: false,
    pending_webhooks: 0,
    request: { id: null, idempotency_key: null }
  };

  const failedResult = await processStripeWebhookEvent(paymentFailedEvent);
  assert(failedResult.success, 'payment_intent.payment_failed successfully recorded');

  const failedDbRecord = await pool.query('SELECT * FROM payments WHERE id = $1', [failedPaymentIntentId]);
  assert(failedDbRecord.rows.length === 1, 'Failed payment record stored in PostgreSQL');
  assert(failedDbRecord.rows[0].status === 'failed', 'Payment status marked as "failed"');

  // 9. Refund Handling: charge.refunded
  console.log('\n--- 8. CHARGE REFUND HANDLING ---');
  const refundEventId = `evt_test_refund_${Date.now()}`;

  const chargeRefundedEvent: Stripe.Event = {
    id: refundEventId,
    object: 'event',
    api_version: '2025-02-24.acacia',
    created: Math.floor(Date.now() / 1000),
    type: 'charge.refunded',
    data: {
      object: {
        id: `ch_test_${Date.now()}`,
        object: 'charge',
        payment_intent: paymentIntentId1,
        refunded: true,
        refunds: {
          data: [{ reason: 'requested_by_customer' }]
        }
      } as any
    },
    livemode: false,
    pending_webhooks: 0,
    request: { id: null, idempotency_key: null }
  };

  const refundResult = await processStripeWebhookEvent(chargeRefundedEvent);
  assert(refundResult.success, 'charge.refunded successfully processed');

  const userAfterRefund = await db.getUser(testUserId);
  assert(
    (userAfterRefund?.credits || 0) === initialCredits,
    `Credits revoked upon refund: balance returned from ${userAfterCredit?.credits} to ${initialCredits}`
  );

  const refundedDbPayment = await pool.query('SELECT status FROM payments WHERE id = $1', [paymentIntentId1]);
  assert(refundedDbPayment.rows[0].status === 'refunded', 'Payment record status updated to "refunded"');

  const refundTx = await pool.query("SELECT * FROM credit_transactions WHERE reference_id = $1 AND type = 'refund'", [paymentIntentId1]);
  assert(refundTx.rows.length === 1, 'Refund transaction logged in credit ledger');
  assert(refundTx.rows[0].amount === -10, 'Refund transaction amount is -10');

  // Summary
  console.log('\n================================================================');
  console.log(`🏁 TEST RESULTS: ${passed} PASSED, ${failed} FAILED`);
  console.log('================================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runStripeIntegrationTests()
  .then(() => {
    console.log('Stripe Integration Tests Completed Successfully.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Fatal Test Execution Error:', err);
    process.exit(1);
  });
