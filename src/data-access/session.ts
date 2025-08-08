import { execQuery } from '@/db';
import { Session, sessions, users } from '@/db/schema';
import { eq, sql } from 'drizzle-orm';

export const insertSession = (session: typeof sessions.$inferInsert) =>
  execQuery((db) => db.insert(sessions).values(session));

export const getSessionWithUserInfo = async (sessionId: string) => {
  const result = await execQuery((db) =>
    db
      .select({ session: sessions, user: users })
      .from(sessions)
      .innerJoin(users, eq(sessions.userId, users.id))
      .where(eq(sessions.id, sessionId))
  );

  if (result.length < 1) return null;

  return result[0];
};

export const removeSession = (sessionId: string) =>
  execQuery((db) => db.delete(sessions).where(eq(sessions.id, sessionId)));

export const updateSession = async (sessionId: string, session: Session) => {
  await execQuery((db) =>
    db.delete(sessions).where(eq(sessions.id, sessionId))
  );

  await insertSession(session);
};

export const incrementSessionVersion = (sessionId: string) =>
  execQuery((db) =>
    db
      .update(sessions)
      .set({ version: sql`${sessions.version} + 1` })
      .where(eq(sessions.id, sessionId))
  );
