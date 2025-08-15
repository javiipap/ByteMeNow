import {
  pgTable,
  unique,
  integer,
  serial,
  text,
  json,
  timestamp,
  boolean,
  uuid,
  foreignKey,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import {
  MediaType,
  PhotoMedia,
  PickerSessionStatus,
  VideoMedia,
} from '@/types';

export const users = pgTable(
  'users',
  {
    id: uuid().primaryKey().defaultRandom(),
    name: text().notNull(),
    email: text().notNull(),
    googleId: text().notNull(),
    accessToken: text().notNull(),
    refreshToken: text().notNull(),
    expiresIn: integer().notNull(),
  },
  (table) => [
    unique('users_email_unique').on(table.email),
    unique('users_googleId_unique').on(table.googleId),
  ]
);

export const media = pgTable(
  'media',
  {
    id: serial().primaryKey(),
    userId: uuid().notNull(),
    pickerSessionId: text().notNull(),
    mediaItemId: text().notNull(),
    createTime: timestamp({ withTimezone: true, mode: 'date' }),
    type: text().$type<MediaType>().notNull(),
    baseUrl: text().notNull(),
    mimeType: text().notNull(),
    filename: text().notNull(),
    metadata: json().$type<PhotoMedia | VideoMedia>().notNull(),
  },
  (table) => [
    unique('media_mediaItemId_unique').on(table.mediaItemId),
    foreignKey({
      name: 'media_userId_fk',
      columns: [table.userId],
      foreignColumns: [users.id],
    })
      .onDelete('cascade')
      .onUpdate('cascade'),
    foreignKey({
      name: 'media_pickerSessionId_fk',
      columns: [table.pickerSessionId],
      foreignColumns: [pickerSessions.id],
    })
      .onDelete('cascade')
      .onUpdate('cascade'),
  ]
);

export const sessions = pgTable(
  'sessions',
  {
    id: text().notNull().primaryKey(),
    userId: uuid().notNull(),
    refreshToken: text().notNull(),
    refreshTokenExpiresAt: timestamp({
      withTimezone: true,
      mode: 'date',
    }).notNull(),
    version: integer().notNull(),
  },
  (table) => [
    unique('sessions_refreshToken_unique').on(table.refreshToken),
    foreignKey({
      name: 'sessions_userId_fk',
      columns: [table.userId],
      foreignColumns: [users.id],
    })
      .onDelete('cascade')
      .onUpdate('cascade'),
  ]
);

export const pickerSessions = pgTable(
  'picker_sessions',
  {
    id: text().notNull().primaryKey(),
    userId: uuid().notNull(),
    uri: text().notNull(),
    pollInterval: integer().notNull(),
    timeoutIn: integer().notNull(),
    maxItemCount: integer().notNull(),
    expireTime: timestamp({
      withTimezone: true,
      mode: 'date',
    }),
    status: text().$type<PickerSessionStatus>().notNull().default('OPEN'),
  },
  (table) => [
    foreignKey({
      name: 'pickerSessions_userId_fk',
      columns: [table.userId],
      foreignColumns: [users.id],
    })
      .onDelete('cascade')
      .onUpdate('cascade'),
  ]
);

export type PickerSession = typeof pickerSessions.$inferSelect;
export type PickerSessionInsert = typeof pickerSessions.$inferInsert;
export type User = typeof users.$inferSelect;
export type UserInsert = typeof users.$inferInsert;
export type Session = typeof sessions.$inferSelect;
export type MediaItemInsert = typeof media.$inferInsert;
export type MediaItem = typeof media.$inferSelect;
export type PickerSessionWithMedia = PickerSession & { media: MediaItem[] };

export const usersRelations = relations(users, ({ many }) => ({
  media: many(media),
  sessions: many(sessions),
  pickerSessions: many(pickerSessions),
}));

export const mediaRelations = relations(media, ({ one }) => ({
  userId: one(users, {
    fields: [media.userId],
    references: [users.id],
  }),
  pickerSessionId: one(pickerSessions, {
    fields: [media.pickerSessionId],
    references: [pickerSessions.id],
  }),
}));

export const pickerSessionsRelations = relations(
  pickerSessions,
  ({ many, one }) => ({
    media: many(media),
    userId: one(users, {
      fields: [pickerSessions.userId],
      references: [users.id],
    }),
  })
);

export const sessionsRelations = relations(sessions, ({ one }) => ({
  userId: one(users, {
    fields: [sessions.userId],
    references: [users.id],
  }),
}));
