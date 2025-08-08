import {
  pgTable,
  unique,
  integer,
  serial,
  text,
  json,
  timestamp,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const users = pgTable(
  'users',
  {
    id: serial().primaryKey(),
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

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferSelect;

export const media = pgTable(
  'media',
  {
    id: serial().primaryKey(),
    mediaItemId: text().notNull(),
    userId: integer().notNull(),
    description: text().notNull(),
    productUrl: text().notNull(),
    baseUrl: text().notNull(),
    mimeType: text().notNull(),
    mediaMetadata: json(),
    contributorInfo: json(),
    filename: text().notNull(),
  },
  (table) => [unique('users_mediaItemId_unique').on(table.mediaItemId)]
);

export const sessions = pgTable(
  'sessions',
  {
    id: text().notNull().primaryKey(),
    userId: integer().notNull(),
    refreshToken: text().notNull(),
    refreshTokenExpiresAt: timestamp({
      withTimezone: true,
      mode: 'date',
    }).notNull(),
    version: integer().notNull(),
  },
  (table) => [unique('sessions_refreshToken_unique').on(table.refreshToken)]
);

export type Session = typeof sessions.$inferSelect;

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
