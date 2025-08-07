import { relations } from 'drizzle-orm';
import {
  pgTable,
  unique,
  integer,
  serial,
  text,
  json,
} from 'drizzle-orm/pg-core';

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
    mediaItemId: text().notNull().unique(),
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

export const usersRelations = relations(users, ({ many }) => ({
  media: many(media),
}));

export const mediaRelations = relations(media, ({ one }) => ({
  userId: one(users, {
    fields: [media.userId],
    references: [users.id],
  }),
}));
