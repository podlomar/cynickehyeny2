import { db } from '../db';
import { articles, authors } from '../db/schema';
import { eq, and, desc } from 'drizzle-orm';
import { marked } from 'marked';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';

export async function listArticles() {
  return db
    .select({
      id: articles.id,
      slug: articles.slug,
      title: articles.title,
      lead: articles.lead,
      authorName: authors.name,
      authorAvatar: authors.avatar,
      publishedAt: articles.publishedAt,
      coverImage: articles.coverImage,
    })
    .from(articles)
    .leftJoin(authors, eq(articles.authorId, authors.id))
    .where(eq(articles.draft, false))
    .orderBy(desc(articles.publishedAt));
}

export async function getArticleMeta(slug: string) {
  const rows = db
    .select({
      id: articles.id,
      slug: articles.slug,
      title: articles.title,
      lead: articles.lead,
      authorName: authors.name,
      authorAvatar: authors.avatar,
      publishedAt: articles.publishedAt,
      coverImage: articles.coverImage,
      readingTime: articles.readingTime,
    })
    .from(articles)
    .leftJoin(authors, eq(articles.authorId, authors.id))
    .where(and(eq(articles.slug, slug), eq(articles.draft, false)))
    .all();
  return rows[0] ?? null;
}

export async function getArticleContent(slug: string): Promise<string> {
  const mdPath = path.join(process.cwd(), 'data', 'articles', slug, 'index.md');
  let markdown = await fs.readFile(mdPath, 'utf-8');

  // Rewrite relative image paths to the asset-serving API route
  markdown = markdown.replace(
    /!\[([^\]]*)\]\(\.?\/?([^)]+)\)/g,
    `![$1](/assets/articles/${slug}/$2)`,
  );

  return marked(markdown);
}
