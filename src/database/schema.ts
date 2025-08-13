import { pgTable, uuid, text } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid().primaryKey().defaultRandom().unique(),
  name: text().notNull(),
  email: text().notNull().unique(),
});

export const courses = pgTable('courses', {
  id: uuid().primaryKey().defaultRandom().unique(),
  title: text().notNull().unique(),
  duration: text().notNull().default('Not defined'),
});
