import { PostgresJsDatabase, drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from '@/db/schema';
import { env } from '@/env';

export const getConnection = () => {
  const client = postgres({
    host: env.DB_HOST,
    db: env.DB_NAME,
    username: env.DB_USER,
    password: env.DB_PASS,
  });

  const db = drizzle(client, { schema });

  return { client, db };
};

export const execQuery = async <T>(
  fn: (_db: PostgresJsDatabase<typeof schema>) => Promise<T>
) => {
  try {
    const { client, db } = getConnection();

    const result = await fn(db);

    await client.end();

    return result;
  } catch (error) {
    console.log(error);

    throw new Error('Unexpected error trying to access the database');
  }
};
