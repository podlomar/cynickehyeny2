import * as fs from 'node:fs';
import * as path from 'node:path';

interface Post {
  title: string;
  status: string;
  body: string;
  lead: string;
  date_created: string;
  date_published: string | null;
  newsletter: string | null;
  order_in_newsletter: number | null;
  image: { filename_disk: string } | null;
}

function slugify(text: string): string {
  const map: Record<string, string> = {
    á: 'a', č: 'c', ď: 'd', é: 'e', ě: 'e', í: 'i', ň: 'n',
    ó: 'o', ř: 'r', š: 's', ť: 't', ú: 'u', ů: 'u', ý: 'y', ž: 'z',
    Á: 'a', Č: 'c', Ď: 'd', É: 'e', Ě: 'e', Í: 'i', Ň: 'n',
    Ó: 'o', Ř: 'r', Š: 's', Ť: 't', Ú: 'u', Ů: 'u', Ý: 'y', Ž: 'z',
  };

  return text
    .split('')
    .map((ch) => map[ch] ?? ch)
    .join('')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const postsPath = path.join(process.cwd(), 'data', 'posts.json');
const posts: Post[] = JSON.parse(fs.readFileSync(postsPath, 'utf-8'));

const articlesDir = path.join(process.cwd(), 'data', 'articles');
const imagesDir = path.join(process.cwd(), 'data', 'post-images');
fs.mkdirSync(articlesDir, { recursive: true });

let extracted = 0;
let images = 0;

for (const post of posts) {
  if (!post.body) {
    console.log(`Skipping "${post.title}" — no body`);
    continue;
  }

  const slug = slugify(post.title);
  const dir = path.join(articlesDir, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.md'), post.body);
  extracted++;

  if (post.image?.filename_disk) {
    const src = path.join(imagesDir, post.image.filename_disk);
    if (fs.existsSync(src)) {
      const ext = path.extname(post.image.filename_disk);
      const dest = path.join(dir, `lead${ext}`);
      fs.copyFileSync(src, dest);
      images++;
      console.log(`Created ${slug}/index.md + lead${ext}`);
    } else {
      console.log(`Created ${slug}/index.md (image not found: ${post.image.filename_disk})`);
    }
  } else {
    console.log(`Created ${slug}/index.md (no image)`);
  }
}

console.log(`\nDone. Extracted ${extracted} posts, copied ${images} lead images.`);
