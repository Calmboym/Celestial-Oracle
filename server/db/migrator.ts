// Programmatic PostgreSQL Migration Runner for Celestial Oracle
import fs from 'fs';
import path from 'path';
import { getPostgresPool } from './postgres';

export async function runMigrations(): Promise<{ applied: string[]; total: number }> {
  const pool = getPostgresPool();
  const client = await pool.connect();

  try {
    // 1. Create migrations tracking table if not exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 2. Fetch already applied migrations
    const res = await client.query<{ name: string }>('SELECT name FROM schema_migrations ORDER BY id ASC');
    const appliedSet = new Set(res.rows.map((r) => r.name));

    // 3. Read migration files
    const migrationsDir = path.join(process.cwd(), 'server', 'db', 'migrations');
    if (!fs.existsSync(migrationsDir)) {
      console.warn(`[Migrator] Migrations directory not found at ${migrationsDir}`);
      return { applied: [], total: appliedSet.size };
    }

    const files = fs
      .readdirSync(migrationsDir)
      .filter((f) => f.endsWith('.sql'))
      .sort();

    const freshlyApplied: string[] = [];

    for (const file of files) {
      if (appliedSet.has(file)) {
        continue;
      }

      console.log(`[Migrator] Applying migration: ${file}...`);
      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, 'utf-8');

      try {
        await client.query('BEGIN');
        await client.query(sql);
        await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
        await client.query('COMMIT');
        freshlyApplied.push(file);
        console.log(`[Migrator] Migration ${file} successfully applied.`);
      } catch (err: any) {
        await client.query('ROLLBACK');
        console.error(`[Migrator] Failed to apply migration ${file}:`, err);
        throw new Error(`Migration failed on ${file}: ${err.message}`);
      }
    }

    return { applied: freshlyApplied, total: appliedSet.size + freshlyApplied.length };
  } finally {
    client.release();
  }
}
