import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { authors, articles } from '../src/db/schema';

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

db.insert(articles).values({
  slug: 'prvni-clanek',
  title: 'Vítejte na blogu Cynické hyeny',
  lead: 'Úvodní článek blogu – co vás čeká a nemine.',
  newsletter: 'full' as const,
  authorId: 'lenka',
  category: 'blog',
  tags: ['blog', 'úvod'],
  draft: false,
  publishedAt: '2026-02-15T00:00:00Z',
  folderPath: 'data/articles/prvni-clanek',
  readingTime: 1,
}).run();

console.log('Seed complete.');
sqlite.close();
