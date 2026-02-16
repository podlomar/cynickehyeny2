import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { authors, articles } from '../src/db/schema';
import * as fs from 'node:fs';
import * as path from 'node:path';

interface Post {
  title: string;
  status: string;
  user_created: string;
  date_created: string;
  lead: string;
  body: string;
  date_published: string | null;
  newsletter: string | null;
  order_in_newsletter: number | null;
  image: { filename_disk: string } | null;
}

const USER_MAP: Record<string, string> = {
  '148e5b76-7ed4-4521-8d8e-d1874f87d42c': 'peta',
  '4482bcbf-bb67-4a18-8c89-0d98745fe4eb': 'lenka',
  '4a9f9341-20bf-4a86-8e8b-7ecdfc5ced40': 'martin',
  '905e91a5-c17d-4c2e-9038-7a93db7a2335': 'flad',
  '91b5139f-5e0f-4d4e-bc2c-fc31ec0525b7': 'petr',
};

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

function estimateReadingTime(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function detectCoverImage(slug: string): string | null {
  const dir = path.join(process.cwd(), 'data', 'articles', slug);
  for (const ext of ['.jpg', '.jpeg', '.png', '.webp']) {
    if (fs.existsSync(path.join(dir, `lead${ext}`))) {
      return `/assets/articles/${slug}/lead${ext}`;
    }
  }
  return null;
}

const sqlite = new Database('data/db.sqlite');
const db = drizzle(sqlite);

db.insert(authors).values([
  {
    id: 'peta',
    name: 'Péťa',
    email: 'petra.pech@post.cz',
    bio: 'Ve volném čase spisovatelka sci-fi, která se profesně zabývá špičkovými technologiemi a jejich právní ochranou. Mezi její speciality patří sledování politiky různých zemí, o které byste si neopřeli kolo. A byly to hlavně její komentáře ohledně těchto zemí, které vedly k založení Hyen. Také nám píše o problematice ženských práv, práv sexuálních menšin atp. Je vedoucí členkou detašovaného pracoviště Velká Británie.',
    avatar: '/assets/avatars/peta.jpg',
    passwordHash: '',
  },
  {
    id: 'lenka',
    name: 'Lenka',
    email: 'lweingartova@gmail.com',
    bio: 'Prapůvodce projektu a šéfredaktorka Hyen. Lingvistka, která dělá do řečových technologií, čte sci-fi a užívá si novoty. V poslední době jede na vlně AI a ráda o tom všude vypráví. Upravuje ostatním hyenám jejich články, kontroluje jestli dávají smysl a píše všechny naše úvodníky.',
    avatar: '/assets/avatars/lenka.jpg',
    passwordHash: '',
  },
  {
    id: 'martin',
    name: 'Martin',
    email: 'podlouckymartin@gmail.com',
    bio: 'Příležitostná nepravidelná hyena. Vývojář a lektor programování, rád píše o matfyzáckých tématech a o samotné podstatě jsoucna. Pohání ho vražedná touha rozumět hlubinám lidské duše a světu kolem nás. Je náš hlavní technický mozek, tvůrce webu a vůbec všech IT věcí okolo.',
    avatar: '/assets/avatars/martin.jpg',
    passwordHash: '',
  },
  {
    id: 'flad',
    name: 'Flad',
    email: 'flad.scot@gmail.com',
    bio: 'Flad se přes den živí jako obyčejný, nudný, nezajímavý bankovní úředník, a po večerech se baví hrou na rozladěné ukulele a pádlovaním v obskurních amatérských klubech vodních sportů. Byť je klíčovým členem naší skotské sekce, žil pár let v Londýně, kde se naučil německy. A to dost na to, aby tím teď otravoval zbytek redakce psaním článků s německými zdroji. Je zastáncem svobody slova a otevřené novinařiny, proto se snaží pravidelně psát o útocích na svobodu tisku.',
    avatar: '/assets/avatars/flad.jpg',
    passwordHash: '',
  },
  {
    id: 'petr',
    name: 'Petr',
    email: 'master.ex@volny.cz',
    bio: 'Petr učí matematiku, statistiku a matematickou statistiku prospektivní programátory a další lidi, co jdou zrovna kolem. Ve volných chvílích se věnuje muzice, skautům, šifrám a počítačovým erpégéčkům. Zajímá se o školství, politická témata a pivo.',
    avatar: '/assets/avatars/petr.jpg',
    passwordHash: '',
  },
]).run();

const posts: Post[] = JSON.parse(fs.readFileSync('data/posts.json', 'utf-8'));
const published = posts
  .filter((p) => p.status === 'published' && p.body)
  .sort((a, b) => new Date(b.date_published!).getTime() - new Date(a.date_published!).getTime());

const first10 = published.slice(0, 10);

db.insert(articles).values(
  first10.map((post) => {
    const slug = slugify(post.title);
    return {
      slug,
      title: post.title,
      lead: post.lead || null,
      authorId: USER_MAP[post.user_created] ?? null,
      draft: false,
      publishedAt: post.date_published,
      coverImage: detectCoverImage(slug),
      newsletter: (post.newsletter ? 'full' : 'none') as 'full' | 'none',
      readingTime: estimateReadingTime(post.body),
    };
  }),
).run();

console.log(`Seed complete. Inserted ${first10.length} articles.`);
sqlite.close();
