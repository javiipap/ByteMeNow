import { execQuery } from '@/db';
import { PickerSessionInsert, pickerSessions } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const insertPickerSession = async (data: PickerSessionInsert) =>
  execQuery((db) => db.insert(pickerSessions).values(data));

export const getPickerSession = async (id: string) => {
  const session = await execQuery((db) =>
    db.query.pickerSessions.findFirst({ where: eq(pickerSessions.id, id) })
  );

  if (!session) {
    throw new Error('No picker session was found');
  }

  return session;
};

export const endPickerSession = (id: string) =>
  execQuery((db) =>
    db
      .update(pickerSessions)
      .set({ ended: true })
      .where(eq(pickerSessions.id, id))
  );

export const removePickerSession = (id: string) =>
  execQuery((db) => db.delete(pickerSessions).where(eq(pickerSessions.id, id)));
