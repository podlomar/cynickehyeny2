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
      publishedAt: articles.publishedAt,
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
      category: articles.category,
      tags: articles.tags,
      publishedAt: articles.publishedAt,
      folderPath: articles.folderPath,
      coverImage: articles.coverImage,
      leadImage: articles.leadImage,
      readingTime: articles.readingTime,
    })
    .from(articles)
    .leftJoin(authors, eq(articles.authorId, authors.id))
    .where(and(eq(articles.slug, slug), eq(articles.draft, false)))
    .all();
  return rows[0] ?? null;
}

export async function getArticleContent(folderPath: string, slug: string): Promise<string> {
  const mdPath = path.join(process.cwd(), folderPath, 'index.md');
  let markdown = await fs.readFile(mdPath, 'utf-8');

  // Rewrite relative image paths to the asset-serving API route
  markdown = markdown.replace(
    /!\[([^\]]*)\]\(\.?\/?([^)]+)\)/g,
    `![$1](/api/articles/${slug}/assets/$2)`,
  );

  return marked(markdown);
}
