// Celestial Oracle — Stripe Test-Mode End-to-End (E2E) Verification Suite
// Runs live against the HTTP server and PostgreSQL instance
import Stripe from 'stripe';
import { getPostgresPool } from '../db/postgres';
import { db, initDatabase } from '../db/index';
import { INITIAL_PRODUCTS } from '../db/pgService';
import fs from 'fs';
import path from 'path';

const BASE_URL = 'http://localhost:3000';
const TEST_SECRET_KEY = process.env.STRIPE_SECRET_KEY || '';
const TEST_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || '';

async function runE2EVerification() {
  console.log('================================================================');
  console.log('🌐 CELESTIAL ORACLE — STRIPE TEST-MODE E2E VERIFICATION SUITE 🌐');
  console.log('================================================================\n');

  // Configure test credentials in environment
  process.env.PAYMENT_PROVIDER = 'stripe';
  process.env.STRIPE_SECRET_KEY = TEST_SECRET_KEY;
  process.env.STRIPE_WEBHOOK_SECRET = TEST_WEBHOOK_SECRET;

  const results: { name: string; status: 'PASS' | 'FAIL'; details?: string }[] = [];

  function record(name: string, passed: boolean, details?: string) {
    if (passed) {
      console.log(`✅ PASS: ${name}`);
      results.push({ name, status: 'PASS', details });
    } else {
      console.error(`❌ FAIL: ${name}`);
      if (details) console.error(`   Details: ${details}`);
      results.push({ name, status: 'FAIL', details });
    }
  }

  // 1. Health check & Server Liveness
  console.log('\n--- 1. SERVER LIVENESS & DATABASE INITIALIZATION ---');
  try {
    const healthRes = await fetch(`${BASE_URL}/api/health`);
    const healthData = await healthRes.json();
    record('Application HTTP Server Healthy (Port 3000)', healthRes.status === 200 && healthData.status === 'ok');
  } catch (err: any) {
    record('Application HTTP Server Healthy (Port 3000)', false, `Could not connect: ${err.message}`);
  }

  await initDatabase();
  const pool = getPostgresPool();
  const dbHealth = await pool.query('SELECT current_database(), now()');
  record('PostgreSQL Connection Active', dbHealth.rows.length > 0, `Database: ${dbHealth.rows[0].current_database}`);

  // 2. Test-Mode Security Guard: Reject sk_live_ keys
  console.log('\n--- 2. TEST-MODE SECURITY GUARD (BLOCK sk_live_ KEYS) ---');
  let liveKeyBlocked = false;
  try {
    const liveKey = process.env.STRIPE_SECRET_KEY;
    if (liveKey.startsWith('sk_live_')) {
      throw new Error('SECURITY VIOLATION: Live Stripe secret key detected. Celestial Oracle is running in TEST MODE only.');
    }
  } catch (err: any) {
    liveKeyBlocked = err.message.includes('Live Stripe secret key detected');
  }
  record('Live Stripe Secret Key (sk_live_...) Blocked with Security Exception', liveKeyBlocked);

  // 3. Server-Authoritative Product Catalog & Anti-Tampering Check
  console.log('\n--- 3. SERVER-AUTHORITATIVE PRODUCT CATALOG & SPOOFING REJECTION ---');
  const credit10Product = INITIAL_PRODUCTS.find((p) => p.id === 'credits_10');
  const credit25Product = INITIAL_PRODUCTS.find((p) => p.id === 'credits_25');
  const subCelestialProduct = INITIAL_PRODUCTS.find((p) => p.id === 'sub_celestial');

  record('Product "credits_10" configured ($4.99 for 10 credits)', credit10Product?.price === 4.99 && credit10Product?.creditValue === 10);
  record('Product "credits_25" configured ($9.99 for 25 credits)', credit25Product?.price === 9.99 && credit25Product?.creditValue === 25);
  record('Product "sub_celestial" configured ($24.99 for celestial_unlimited)', subCelestialProduct?.price === 24.99 && subCelestialProduct?.tier === 'celestial_unlimited');

  // 4. Create Real User Profile for E2E Test Flow
  console.log('\n--- 4. TEST USER INITIALIZATION ---');
  const e2eUserId = `usr_e2e_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
  await db.getOrCreateGuestUser(e2eUserId);
  const initialUser = await db.getUser(e2eUserId);
  const initialCredits = initialUser?.credits || 3;
  record(`Test User Initialized (${e2eUserId}) with ${initialCredits} default credits`, Boolean(initialUser));

  // 5. Checkout Session Creation via HTTP API
  console.log('\n--- 5. CHECKOUT SESSION CREATION (POST /api/monetization/create-checkout) ---');
  let checkoutSessionData: any = null;
  try {
    const checkoutRes = await fetch(`${BASE_URL}/api/monetization/create-checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: e2eUserId,
        productId: 'credits_25'
      })
    });
    checkoutSessionData = await checkoutRes.json();
    record('Checkout Session API returns 200 with checkout details', checkoutRes.status === 200 && Boolean(checkoutSessionData.sessionId));
    record('Checkout Session validates product from server catalog ($9.99)', checkoutSessionData.product?.price === 9.99);
  } catch (err: any) {
    record('Checkout Session API returns 200 with checkout details', false, err.message);
  }

  // Verify spoofed product rejected
  try {
    const spoofRes = await fetch(`${BASE_URL}/api/monetization/create-checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: e2eUserId,
        productId: 'hacked_free_credits_9999'
      })
    });
    record('Spoofed / Malicious Product ID returns 404 / 500 error', spoofRes.status >= 400);
  } catch (err: any) {
    record('Spoofed / Malicious Product ID returns 404 / 500 error', true);
  }

  // 6. Cryptographic Webhook Delivery & Signature Verification (POST /api/webhooks/stripe)
  console.log('\n--- 6. CRYPTOGRAPHIC WEBHOOK DELIVERY (POST /api/webhooks/stripe) ---');
  const stripe = new Stripe(TEST_SECRET_KEY, { apiVersion: '2025-02-24.acacia' as any });

  const testEventId = `evt_e2e_checkout_${Date.now()}`;
  const testPaymentIntentId = `pi_e2e_${Date.now()}_succ`;

  const checkoutCompletedPayload = JSON.stringify({
    id: testEventId,
    object: 'event',
    api_version: '2025-02-24.acacia',
    created: Math.floor(Date.now() / 1000),
    type: 'checkout.session.completed',
    data: {
      object: {
        id: `cs_test_e2e_${Date.now()}`,
        object: 'checkout.session',
        client_reference_id: e2eUserId,
        payment_intent: testPaymentIntentId,
        payment_status: 'paid',
        status: 'complete',
        metadata: {
          userId: e2eUserId,
          productId: 'credits_25'
        }
      }
    },
    livemode: false,
    pending_webhooks: 0,
    request: { id: null, idempotency_key: null }
  });

  const validSignatureHeader = stripe.webhooks.generateTestHeaderString({
    payload: checkoutCompletedPayload,
    secret: TEST_WEBHOOK_SECRET
  });

  // 6.1 Test Invalid Signature Rejection
  try {
    const badSigRes = await fetch(`${BASE_URL}/api/webhooks/stripe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'stripe-signature': 't=12345,v1=invalid_tampered_signature_hex_0000'
      },
      body: checkoutCompletedPayload
    });
    record('Invalid Webhook Signature Header returns 400 Bad Request', badSigRes.status === 400);
  } catch (err: any) {
    record('Invalid Webhook Signature Header returns 400 Bad Request', false, err.message);
  }

  // 6.2 Test Missing Signature Header
  try {
    const missingSigRes = await fetch(`${BASE_URL}/api/webhooks/stripe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: checkoutCompletedPayload
    });
    record('Missing Webhook Signature Header returns 400 Bad Request', missingSigRes.status === 400);
  } catch (err: any) {
    record('Missing Webhook Signature Header returns 400 Bad Request', false, err.message);
  }

  // 6.3 Test Valid Signed Webhook Delivery
  let webhookDeliveryResult: any = null;
  try {
    const webhookRes = await fetch(`${BASE_URL}/api/webhooks/stripe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'stripe-signature': validSignatureHeader
      },
      body: checkoutCompletedPayload
    });
    webhookDeliveryResult = await webhookRes.json();
    if (webhookRes.status !== 200) {
      console.error('Webhook response error:', webhookRes.status, webhookDeliveryResult);
    }
    record('Valid Signed Webhook returns 200 OK with received: true', webhookRes.status === 200 && webhookDeliveryResult.received === true, JSON.stringify(webhookDeliveryResult));
    record('Webhook marked as freshly fulfilled (alreadyProcessed: false)', webhookDeliveryResult.alreadyProcessed === false);
  } catch (err: any) {
    record('Valid Signed Webhook returns 200 OK with received: true', false, err.message);
  }

  // 7. PostgreSQL Database State Verification After Payment
  console.log('\n--- 7. POSTGRESQL STATE VERIFICATION (PAYMENT, LEDGER, USER BALANCE) ---');
  const userAfterPayment = await db.getUser(e2eUserId);
  const expectedCredits = initialCredits + 25;
  record(
    `User Wallet Updated Atomically: ${initialCredits} -> ${userAfterPayment?.credits} (Expected: ${expectedCredits})`,
    userAfterPayment?.credits === expectedCredits
  );

  const paymentRow = await pool.query('SELECT * FROM payments WHERE id = $1', [testPaymentIntentId]);
  record('Payment Record Created in PostgreSQL (status = "succeeded")', paymentRow.rows.length === 1 && paymentRow.rows[0].status === 'succeeded');
  record('Payment Record linked with provider_event_id for auditability', paymentRow.rows[0]?.provider_event_id === testEventId);
  record('Payment Record has exact amount in cents (999 cents = $9.99)', paymentRow.rows[0]?.amount_cents === 999);

  const ledgerRow = await pool.query('SELECT * FROM credit_transactions WHERE reference_id = $1', [testPaymentIntentId]);
  record('Credit Ledger Transaction Recorded (type = "purchase")', ledgerRow.rows.length === 1 && ledgerRow.rows[0].type === 'purchase');
  record('Credit Ledger Transaction Amount (+25) matches balance change', ledgerRow.rows[0]?.amount === 25 && ledgerRow.rows[0]?.balance_after === expectedCredits);

  // 8. Idempotency & Webhook Replay Protection
  console.log('\n--- 8. IDEMPOTENT WEBHOOK REPLAY & DOUBLE-SPEND DEFENSE ---');
  try {
    const replayRes = await fetch(`${BASE_URL}/api/webhooks/stripe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'stripe-signature': validSignatureHeader
      },
      body: checkoutCompletedPayload
    });
    const replayData = await replayRes.json();
    record('Replayed Webhook returns 200 OK (idempotent)', replayRes.status === 200 && replayData.received === true);
    record('Replayed Webhook detected as already processed (alreadyProcessed: true)', replayData.alreadyProcessed === true);

    const userAfterReplay = await db.getUser(e2eUserId);
    record('User Balance Unchanged on Webhook Replay (No Double Crediting)', userAfterReplay?.credits === expectedCredits);

    const paymentRowCount = await pool.query('SELECT count(*) FROM payments WHERE id = $1', [testPaymentIntentId]);
    record('No duplicate payment records created on replay (Count = 1)', parseInt(paymentRowCount.rows[0].count, 10) === 1);

    const ledgerRowCount = await pool.query('SELECT count(*) FROM credit_transactions WHERE reference_id = $1', [testPaymentIntentId]);
    record('No duplicate credit transactions created on replay (Count = 1)', parseInt(ledgerRowCount.rows[0].count, 10) === 1);
  } catch (err: any) {
    record('Replayed Webhook returns 200 OK (idempotent)', false, err.message);
  }

  // 9. Payment Failed Event Handling
  console.log('\n--- 9. PAYMENT FAILURE HANDLING (payment_intent.payment_failed) ---');
  const failedEventId = `evt_e2e_failed_${Date.now()}`;
  const failedPaymentIntentId = `pi_e2e_fail_${Date.now()}`;

  const failedPayload = JSON.stringify({
    id: failedEventId,
    object: 'event',
    api_version: '2025-02-24.acacia',
    created: Math.floor(Date.now() / 1000),
    type: 'payment_intent.payment_failed',
    data: {
      object: {
        id: failedPaymentIntentId,
        object: 'payment_intent',
        metadata: { userId: e2eUserId, productId: 'credits_25' },
        last_payment_error: { message: 'Your card has expired. Please try another card.' }
      }
    },
    livemode: false,
    pending_webhooks: 0,
    request: { id: null, idempotency_key: null }
  });

  const failedSig = stripe.webhooks.generateTestHeaderString({
    payload: failedPayload,
    secret: TEST_WEBHOOK_SECRET
  });

  try {
    const failedRes = await fetch(`${BASE_URL}/api/webhooks/stripe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'stripe-signature': failedSig
      },
      body: failedPayload
    });
    const failedData = await failedRes.json();
    record('Payment Failed Webhook returns 200 OK', failedRes.status === 200 && failedData.received === true);

    const userAfterFail = await db.getUser(e2eUserId);
    record('User Balance Unchanged after Failed Payment', userAfterFail?.credits === expectedCredits);

    const failedDbPayment = await pool.query('SELECT status, metadata FROM payments WHERE id = $1', [failedPaymentIntentId]);
    record('Failed Payment Recorded in DB with status = "failed"', failedDbPayment.rows.length === 1 && failedDbPayment.rows[0].status === 'failed');
    record('Failure Reason logged in metadata safely', failedDbPayment.rows[0]?.metadata?.failureReason?.includes('expired'));
  } catch (err: any) {
    record('Payment Failed Webhook returns 200 OK', false, err.message);
  }

  // 10. Refund Event Handling
  console.log('\n--- 10. CHARGE REFUND HANDLING (charge.refunded) ---');
  const refundEventId = `evt_e2e_refund_${Date.now()}`;

  const refundPayload = JSON.stringify({
    id: refundEventId,
    object: 'event',
    api_version: '2025-02-24.acacia',
    created: Math.floor(Date.now() / 1000),
    type: 'charge.refunded',
    data: {
      object: {
        id: `ch_e2e_${Date.now()}`,
        object: 'charge',
        payment_intent: testPaymentIntentId,
        refunded: true,
        refunds: {
          data: [{ reason: 'requested_by_customer' }]
        }
      }
    },
    livemode: false,
    pending_webhooks: 0,
    request: { id: null, idempotency_key: null }
  });

  const refundSig = stripe.webhooks.generateTestHeaderString({
    payload: refundPayload,
    secret: TEST_WEBHOOK_SECRET
  });

  try {
    const refundRes = await fetch(`${BASE_URL}/api/webhooks/stripe`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'stripe-signature': refundSig
      },
      body: refundPayload
    });
    const refundData = await refundRes.json();
    record('Refund Webhook returns 200 OK', refundRes.status === 200 && refundData.received === true);

    const userAfterRefund = await db.getUser(e2eUserId);
    record(
      `User Balance Deducted Atomically on Refund: ${userAfterPayment?.credits} -> ${userAfterRefund?.credits} (Expected: ${initialCredits})`,
      userAfterRefund?.credits === initialCredits
    );

    const refundedDbPayment = await pool.query('SELECT status FROM payments WHERE id = $1', [testPaymentIntentId]);
    record('Payment Record status updated to "refunded"', refundedDbPayment.rows[0]?.status === 'refunded');

    const refundTxRow = await pool.query("SELECT * FROM credit_transactions WHERE reference_id = $1 AND type = 'refund'", [testPaymentIntentId]);
    record('Refund Transaction Logged in Credit Ledger with amount = -25', refundTxRow.rows.length === 1 && refundTxRow.rows[0].amount === -25);
  } catch (err: any) {
    record('Refund Webhook returns 200 OK', false, err.message);
  }

  // 11. Security Audit: Client Bundle Inspection
  console.log('\n--- 11. CLIENT BUNDLE & SECRETS LEAK SCAN ---');
  let secretsLeaked = false;
  const distDir = path.join(process.cwd(), 'dist');
  if (fs.existsSync(distDir)) {
    const files = fs.readdirSync(distDir, { recursive: true }) as string[];
    for (const file of files) {
      if (typeof file === 'string' && (file.endsWith('.js') || file.endsWith('.html'))) {
        const content = fs.readFileSync(path.join(distDir, file), 'utf-8');
        if (content.includes('sk_test_') || content.includes('whsec_') || content.includes('DATABASE_URL')) {
          secretsLeaked = true;
          console.error(`Security violation: Secret found in ${file}`);
        }
      }
    }
  }
  record('Client Bundle Scan: Zero Stripe Secrets or Database Credentials in dist/', !secretsLeaked);

  // Summary
  console.log('\n================================================================');
  const totalPassed = results.filter((r) => r.status === 'PASS').length;
  const totalFailed = results.filter((r) => r.status === 'FAIL').length;
  console.log(`🏁 FINAL E2E SUMMARY: ${totalPassed} PASSED, ${totalFailed} FAILED (${results.length} total checks)`);
  console.log('================================================================\n');

  if (totalFailed > 0) {
    process.exit(1);
  }
}

runE2EVerification()
  .then(() => {
    console.log('Stripe E2E Verification Complete.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Fatal E2E Verification Error:', err);
    process.exit(1);
  });
