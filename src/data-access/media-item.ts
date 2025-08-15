import { db } from '@/db';
import { media, MediaItemInsert } from '@/db/schema';

export const insertMediaItems = (items: MediaItemInsert[]) =>
  db.insert(media).values(items).onConflictDoNothing().returning();
