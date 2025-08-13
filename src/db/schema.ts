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
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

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
    mediaItemId: text().notNull(),
    createTime: timestamp({ withTimezone: true, mode: 'date' }),
    type: text().notNull(),
    baseUrl: text().notNull(),
    mimeType: text().notNull(),
    filename: text().notNull(),
    metadata: json(),
  },
  (table) => [unique('users_mediaItemId_unique').on(table.mediaItemId)]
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
  (table) => [unique('sessions_refreshToken_unique').on(table.refreshToken)]
);

export const pickerSessions = pgTable('picker_sessions', {
  id: text().notNull().primaryKey(),
  uri: text().notNull(),
  pollInterval: integer().notNull(),
  timeoutIn: integer().notNull(),
  maxItemCount: integer().notNull(),
  expireTime: timestamp({
    withTimezone: true,
    mode: 'date',
  }),
  ended: boolean().default(false),
});

export type PickerSession = typeof pickerSessions.$inferSelect;
export type PickerSessionInsert = typeof pickerSessions.$inferInsert;
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Session = typeof sessions.$inferSelect;
export type MediaItemInsert = typeof media.$inferInsert;
export type MediaItem = typeof media.$inferSelect;

export const usersRelations = relations(users, ({ many }) => ({
  media: many(media),
  sessions: many(sessions),
}));

export const mediaRelations = relations(media, ({ one }) => ({
  userId: one(users, {
    fields: [media.userId],
    references: [users.id],
  }),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  userId: one(users, {
    fields: [sessions.userId],
    references: [users.id],
  }),
}));
