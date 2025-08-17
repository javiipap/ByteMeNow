import { db } from '@/db';
import { media, MediaItemInsert } from '@/db/schema';
import { sql } from 'drizzle-orm';

export const insertMediaItems = (items: MediaItemInsert[]) =>
  db
    .insert(media)
    .values(items)
    .onConflictDoUpdate({
      target: media.mediaItemId,
      set: {
        pickerSessionId: sql.raw(`excluded."${media.pickerSessionId.name}"`),
        baseUrl: sql.raw(`excluded."${media.baseUrl.name}"`),
      },
    })
    .returning();
