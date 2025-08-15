import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from '@/db/schema';
import { env } from '@/env';
import { Pool } from 'pg';

const pool = new Pool({
  host: env.DB_HOST,
  database: env.DB_NAME,
  user: env.DB_USER,
  password: env.DB_PASS,
  max: 20, // Máximo de 20 conexiones en el pool
  idleTimeoutMillis: 30000, // Cerrar conexiones inactivas después de 30 segundos
});

// Crear la instancia de Drizzle
export const db = drizzle({ client: pool, schema });
