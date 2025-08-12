import { execQuery } from '@/db';
import { media, MediaItemInsert } from '@/db/schema';

export const insertMediaItems = (items: MediaItemInsert[]) =>
  execQuery((db) =>
    db.insert(media).values(items).onConflictDoNothing().returning()
  );
