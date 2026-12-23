/**
 * ─────────────────────────────────────────────
 *  DB CLIENT — PostgreSQL (DigitalOcean Managed DB)
 *  Singleton Pool pentru conexiuni reutilizabile.
 *  Configurat din variabile de mediu (.env.local)
 * ─────────────────────────────────────────────
 */
import { Pool } from "pg";

// Singleton: reutilizăm pool-ul între apelurile Server Action în dev (HMR)
const globalForPg = globalThis as unknown as { pgPool?: Pool };

export const db: Pool =
  globalForPg.pgPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
      // DigitalOcean Managed PostgreSQL cere SSL
      rejectUnauthorized: false,
    },
    max: 10,            // Maxim 10 conexiuni simultane în pool
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPg.pgPool = db;
}
