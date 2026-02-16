import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { articles } from '../src/db/schema';

const sqlite = new Database('data/db.sqlite');
const db = drizzle(sqlite);

db.insert(articles).values({
  slug: 'prvni-clanek',
  title: 'Vítejte na blogu Cynické hyeny',
  lead: 'Úvodní článek blogu – co vás čeká a nemine.',
  newsletter: 'full' as const,
  author: 'Redakce',
  category: 'blog',
  tags: ['blog', 'úvod'],
  draft: false,
  publishedAt: '2026-02-15T00:00:00Z',
  folderPath: 'data/articles/prvni-clanek',
  readingTime: 1,
}).run();

console.log('Seed complete.');
sqlite.close();
