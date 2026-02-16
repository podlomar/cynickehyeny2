import type { APIRoute } from 'astro';
import { getMimeType } from '../../../../lib/mime';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';

export const GET: APIRoute = async ({ params }) => {
  const { slug, path: assetPath } = params;
  if (!slug || !assetPath) return new Response('Not found', { status: 404 });

  const baseDir = path.resolve(process.cwd(), 'data', 'articles', slug);
  const filePath = path.resolve(baseDir, assetPath);

  if (!filePath.startsWith(baseDir)) {
    return new Response('Forbidden', { status: 403 });
  }

  try {
    const data = await fs.readFile(filePath);
    return new Response(data, {
      headers: {
        'Content-Type': getMimeType(path.extname(filePath)),
        'Cache-Control': 'public, max-age=86400',
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
};
