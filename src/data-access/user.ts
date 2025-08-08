import { execQuery } from '@/db';
import { Tokens } from '@/types';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const createUser = async (user: typeof users.$inferInsert) => {
  const insertedData = await execQuery((db) =>
    db.insert(users).values(user).returning({ userId: users.id })
  );

  if (insertedData.length < 1) {
    throw new Error(`Error inserting user with email ${user.email}`);
  }

  return insertedData[0].userId;
};

export const getUser = async (identifier?: number | string) => {
  let user;

  if (typeof identifier === 'number') {
    user = await execQuery((db) =>
      db.query.users.findFirst({ where: eq(users.id, identifier) })
    );
  } else if (typeof identifier === 'string') {
    user = await execQuery((db) =>
      db.query.users.findFirst({ where: eq(users.email, identifier) })
    );
  }

  if (!user) {
    throw new Error(`User with identified by ${identifier} not found`);
  }

  return user;
};

export const getTokens = async (userId: number) => {
  const user = await getUser(userId);

  const { accessToken, refreshToken, expiresIn } = user;

  return {
    accessToken,
    refreshToken,
    expiresIn,
  } as Tokens;
};

export const updateTokens = async (userId: number, tokens: Tokens) =>
  execQuery((db) => db.update(users).set(tokens).where(eq(users.id, userId)));
