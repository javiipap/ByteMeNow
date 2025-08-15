import { db } from '@/db';
import {
  PickerSession,
  PickerSessionInsert,
  pickerSessions,
  PickerSessionWithMedia,
} from '@/db/schema';
import { eq } from 'drizzle-orm';

export const insertPickerSession = async (data: PickerSessionInsert) =>
  db.insert(pickerSessions).values(data);

export async function getPickerSession(
  id: string,
  withMedia?: false
): Promise<PickerSession>;
export async function getPickerSession(
  id: string,
  withMedia: true
): Promise<PickerSessionWithMedia>;
export async function getPickerSession(id: string, withMedia?: boolean) {
  let withClause = {};

  if (withMedia) {
    withClause = { with: { media: true } };
  }

  const session = await db.query.pickerSessions.findFirst({
    where: eq(pickerSessions.id, id),
    ...withClause,
  });

  if (!session) {
    throw new Error('No picker session was found');
  }

  return session;
}

export const endPickerSession = (id: string) =>
  db
    .update(pickerSessions)
    .set({ status: 'ENDED' })
    .where(eq(pickerSessions.id, id));

export const removePickerSession = (id: string) =>
  db.delete(pickerSessions).where(eq(pickerSessions.id, id));
