/**
 * Celestial Oracle — Local Development Admin Bootstrap Utility
 * 
 * SECURITY RULES:
 * 1. Strictly disabled when NODE_ENV === 'production'.
 * 2. Does not expose or require ADMIN_SECRET_KEY in client code.
 * 3. Uses the existing database schema and role-based access control (RBAC).
 * 4. Enables safe local administration testing on Windows, Mac, or Linux.
 */

import { initDatabase, db } from '../db/index';
import { getPostgresPool } from '../db/postgres';

async function main() {
  const isProduction = process.env.NODE_ENV === 'production';
  if (isProduction) {
    console.error('❌ SECURITY ERROR: Local admin bootstrap is strictly disabled in production environments.');
    process.exit(1);
  }

  const args = process.argv.slice(2);
  const action = args[0] || 'bootstrap'; // 'bootstrap', 'status', 'revoke', 'delete'
  const targetUserId = args[1] || 'admin_user';

  console.log('================================================================');
  console.log('⚡ CELESTIAL ORACLE — LOCAL DEV ADMIN BOOTSTRAP UTILITY ⚡');
  console.log('================================================================');

  const { isPostgres } = await initDatabase();
  console.log(`[Database] Mode: ${isPostgres ? 'PostgreSQL (Active)' : 'Local JSON Fallback'}`);

  if (action === 'status') {
    const user = await db.getUser(targetUserId);
    if (!user) {
      console.log(`ℹ️ User "${targetUserId}" not found in database.`);
    } else {
      console.log(`✅ User "${targetUserId}" Status:`);
      console.log(`   - Name: ${user.name}`);
      console.log(`   - Email: ${user.email}`);
      console.log(`   - Role: ${user.role} ${user.role === 'admin' ? '🛡️ (ADMIN PRIVILEGES ACTIVE)' : '(STANDARD USER)'}`);
      console.log(`   - Credits: ${user.credits}`);
      console.log(`   - Tier: ${user.subscriptionTier}`);
    }
    process.exit(0);
  }

  if (action === 'revoke') {
    console.log(`[Admin Bootstrap] Demoting user "${targetUserId}" to regular user...`);
    if (isPostgres) {
      const pool = getPostgresPool();
      await pool.query("UPDATE users SET role = 'user' WHERE id = $1", [targetUserId]);
    } else {
      await db.updateUserProfile(targetUserId, { role: 'user' });
    }
    console.log(`✅ User "${targetUserId}" demoted to regular user role.`);
    process.exit(0);
  }

  if (action === 'delete') {
    console.log(`[Admin Bootstrap] Purging user "${targetUserId}"...`);
    await db.purgeUserData(targetUserId);
    console.log(`✅ User "${targetUserId}" deleted from database.`);
    process.exit(0);
  }

  // Action: bootstrap / create or update local admin
  console.log(`[Admin Bootstrap] Provisioning local dev admin user: "${targetUserId}"...`);
  
  if (isPostgres) {
    const pool = getPostgresPool();
    await pool.query(
      `INSERT INTO users (id, email, role, credits, subscription_tier, has_ad_free, streak_count, last_daily_date)
       VALUES ($1, 'admin@celestialoracle.com', 'admin', 999, 'celestial_unlimited', TRUE, 7, CURRENT_DATE)
       ON CONFLICT (id) DO UPDATE SET
         role = 'admin',
         subscription_tier = 'celestial_unlimited',
         has_ad_free = TRUE,
         credits = GREATEST(users.credits, 999)`,
      [targetUserId]
    );

    await pool.query(
      `INSERT INTO user_profiles (user_id, name)
       VALUES ($1, 'Celestial Oracle Administrator')
       ON CONFLICT (user_id) DO UPDATE SET
         name = 'Celestial Oracle Administrator'`,
      [targetUserId]
    );
  } else {
    await db.getOrCreateGuestUser(targetUserId);
    await db.updateUserProfile(targetUserId, {
      name: 'Celestial Oracle Administrator',
      email: 'admin@celestialoracle.com',
      role: 'admin',
      subscriptionTier: 'celestial_unlimited',
      credits: 999,
      hasAdFree: true
    });
  }

  // Generate signed session token for immediate CLI testing
  const { createSignedSessionToken } = await import('../sessionService');
  const token = createSignedSessionToken(targetUserId, 'admin');

  console.log('\n✅ LOCAL DEVELOPMENT ADMIN USER READY:');
  console.log('----------------------------------------------------------------');
  console.log(`User ID:             ${targetUserId}`);
  console.log(`Role:                admin`);
  console.log(`Subscription Tier:   celestial_unlimited`);
  console.log(`Credits:             999`);
  console.log('----------------------------------------------------------------');
  console.log('To access the Admin Panel in your local browser:');
  console.log('1. Open: http://localhost:3000/admin (Persian) or http://localhost:3000/en/admin (English)');
  console.log('2. Log in using your ADMIN_SECRET_KEY or use the 1-Click Dev Admin Login button');
  console.log('----------------------------------------------------------------');
  console.log('Or via API using authenticated session token:');
  console.log(`   x-session-token: ${token}`);
  console.log('   OR direct admin key:');
  console.log('   Authorization: Bearer celestial_admin_secret_2026 (or your ADMIN_SECRET_KEY)');
  console.log('================================================================\n');

  process.exit(0);
}

main().catch((err) => {
  console.error('Fatal error in admin bootstrap:', err);
  process.exit(1);
});
