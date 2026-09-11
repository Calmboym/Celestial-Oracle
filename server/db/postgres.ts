// PostgreSQL Connection Pool & Transaction Helper for Celestial Oracle
import pg from 'pg';
const { Pool } = pg;

let pool: pg.Pool | null = null;

export function getPostgresPool(): pg.Pool {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error('FATAL: DATABASE_URL environment variable is not defined.');
    }

    const isSslRequired = connectionString.includes('sslmode=require') || process.env.NODE_ENV === 'production';

    pool = new Pool({
      connectionString,
      ssl: isSslRequired ? { rejectUnauthorized: false } : undefined,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    });

    pool.on('error', (err) => {
      console.error('[PostgreSQL] Unexpected idle client error:', err);
    });
  }

  return pool;
}

export async function checkPostgresHealth(): Promise<{ ok: boolean; message: string; latencyMs?: number }> {
  const start = Date.now();
  try {
    const p = getPostgresPool();
    const result = await p.query('SELECT 1 as health, NOW() as server_time');
    const latency = Date.now() - start;
    if (result.rows.length > 0) {
      return { ok: true, message: 'PostgreSQL connection healthy', latencyMs: latency };
    }
    return { ok: false, message: 'Empty health response' };
  } catch (err: any) {
    return { ok: false, message: `PostgreSQL connection failed: ${err.message}` };
  }
}

export async function withTransaction<T>(callback: (client: pg.PoolClient) => Promise<T>): Promise<T> {
  const p = getPostgresPool();
  const client = await p.connect();
  try {
    await client.query('BEGIN');
    const result = await callback(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    try {
      await client.query('ROLLBACK');
    } catch (rollbackErr) {
      console.error('[PostgreSQL] Error during transaction rollback:', rollbackErr);
    }
    throw err;
  } finally {
    client.release();
  }
}

export async function closePostgresPool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
  }
}
