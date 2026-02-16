import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const articles = sqliteTable('articles', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  brief: text('brief'),
  author: text('author'),
  category: text('category'),
  tags: text('tags', { mode: 'json' }).$type<string[]>().default([]),
  draft: integer('draft', { mode: 'boolean' }).notNull().default(true),
  publishedAt: text('published_at'),
  folderPath: text('folder_path').notNull(),
  coverImage: text('cover_image'),
  metaDescription: text('meta_description'),
  ogImage: text('og_image'),
  readingTime: integer('reading_time'),
  createdAt: text('created_at').notNull().$defaultFn(() => new Date().toISOString()),
  updatedAt: text('updated_at').notNull().$defaultFn(() => new Date().toISOString()),
});
