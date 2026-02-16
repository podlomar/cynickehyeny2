import type { APIRoute } from 'astro';
import { getArticleMeta } from '../../../../../lib/articles';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';

const MIME_TYPES: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
};

export const GET: APIRoute = async ({ params }) => {
  const { slug, path: assetPath } = params;
  if (!slug || !assetPath) return new Response('Not found', { status: 404 });

  const article = await getArticleMeta(slug);
  if (!article) return new Response('Not found', { status: 404 });

  const baseDir = path.resolve(process.cwd(), article.folderPath);
  const filePath = path.resolve(baseDir, assetPath);

  // Prevent directory traversal
  if (!filePath.startsWith(baseDir)) {
    return new Response('Forbidden', { status: 403 });
  }

  try {
    const data = await fs.readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    return new Response(data, {
      headers: {
        'Content-Type': MIME_TYPES[ext] ?? 'application/octet-stream',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
};
