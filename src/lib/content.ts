// Content layer. Today it returns static data taken from the current site.
// To connect WordPress later, replace the body of getContent() with a fetch to
// the WP REST API / WPGraphQL (see README) — the rest of the app only depends on these types.

import { existsSync } from "node:fs";
import path from "node:path";

export type Photo ={ thumb: string; full: string };
export type Album = {
  id: string;
  title: string;
  label: string;
  cover: string;
  photos: Photo[]; // opens in the on-site viewer
};
export type Media = { albums: Album[] };

export type Service = { id: string; title: string; text: string };
export type PriceGroup = { name: string; rows: { lessons: number; price: number }[] };

export type SiteContent = {
  brand: string;
  tagline: string;
  cta: string;
  about: {
    headline: string;
    // photo is optional: drop public/media/founder.(jpg|png|webp|avif) and it appears automatically.
    founder: { name: string; photo?: string; roles: string[]; note: string };
    facts: { big: string; label: string; text: string }[];
  };
  media: Media;
  services: Service[];
  singlePrice: number;
  prices: PriceGroup[];
  contacts: {
    city: string;
    metro: string;
    address: string;
    office: string;
    phone: string;
    email: string;
    instagram: string;
    facebook: string;
  };
};

// Media is served by the current WordPress site (later: WP media library via the API).
const WP = "https://vocal-purplepeople.com.ua";
const SHIP_IDS = [
  9798, 9011, 8825, 8843, 8868, 8897, 8932, 8972, 9036, 9057, 9068, 9089, 9094, 9102, 9113, 9164, 9181, 9226, 9234, 9240,
  9267, 9308, 9368, 9399, 9409, 9436, 9536, 9541, 9563, 9566, 9575, 9579, 9587, 9595, 9614, 9634, 9655,
];
const FIRST_IDS = [
  8884, 8914, 8976, 9007, 9044, 9053, 9075, 9082, 9115, 9135, 9142, 9152, 9198, 9222, 9241, 9259, 9292, 9309, 9347, 9363,
  9395, 9418, 9486, 9516, 9636, 9638, 9644, 9490, 9647, 9661,
];
const toPhotos = (ids: number[]): Photo[] =>
  ids.map((id) => ({
    thumb: `${WP}/wp-content/uploads/2017/12/IMG_${id}-768x512.jpg`,
    full: `${WP}/wp-content/uploads/2017/12/IMG_${id}.jpg`,
  }));
const shipPhotos = toPhotos(SHIP_IDS);
const firstPhotos = toPhotos(FIRST_IDS);

const content: SiteContent = {
  brand: "Purple People",
  tagline: "Школа вокала в Харкові",
  cta: "Здійснити мрію",
  about: {
    headline: "Навчимо красиво співати і керувати голосом",
    founder: {
      name: "Анастасія Блінкова",
      roles: ["Засновник школи", "Професійна співачка", "Вокальний тренер", "Саунд-продюсер"],
      note: "Виконавець офіційного гімну Харкова на Євро-2012 «Welcome to Kharkiv!»",
    },
    facts: [
      { big: "09–21", label: "Зручний час", text: "Працюємо з 9:00 до 21:00 — обирайте час, який підходить вам." },
      { big: "Центр", label: "Харкова", text: "Ми в самому центрі міста, поруч із метро Держпром та Університет." },
      { big: "Диплом", label: "Викладачі", text: "Дипломовані фахівці з досвідом роботи." },
      { big: "Шоу", label: "Не просто концерти", text: "Робимо повноцінні шоу, а відмінна якість — за доступними цінами." },
    ],
  },
  media: {
    albums: [
      {
        id: "first-concert",
        title: "Перший концерт школи",
        label: "Фотоальбом",
        cover: `${WP}/wp-content/themes/vocalpurple/build/images/gallery_item_fon.jpg`,
        photos: firstPhotos,
      },
      {
        id: "ship-concert",
        title: "Концерт на теплоході",
        label: "Фотоальбом",
        cover: `${WP}/wp-content/themes/vocalpurple/build/images/gallery_item_fon1.jpg`,
        photos: shipPhotos,
      },
    ],
  },
  services: [
    { id: "kids", title: "Вокал для дітей", text: "Індивідуальні заняття допоможуть дитині розвивати талант і почуватися впевненіше за однолітків." },
    { id: "kids-group", title: "Групові заняття для дітей", text: "Навчання вокальній майстерності в колі однолітків." },
    { id: "ensemble", title: "Ансамбль для дорослих", text: "Гармонійний слух, пісні на кілька голосів, творчі друзі." },
    { id: "adults", title: "Вокал для дорослих", text: "Правильна техніка, без психологічних затисків — на сцені чи в караоке." },
    { id: "adults-group", title: "Групи для дорослих", text: "Якщо ви новачок і хочете спробувати — навчання в компанії однодумців." },
    { id: "gift", title: "Подарунковий сертифікат", text: "Сертифікат на будь-який абонемент — найкращий подарунок для того, хто мріє співати." },
    { id: "contests", title: "Підготовка до конкурсів і шоу", text: "Підберемо репертуар і швидко підготуємо до конкурсу, свята чи шоу." },
    { id: "present-song", title: "Present-song", text: "Підготуйте й запишіть пісню-подарунок для рідних і друзів." },
    { id: "studio", title: "Студія звукозапису", text: "Запис вокалу в професійній студії." },
  ],
  singlePrice: 450,
  prices: [
    { name: "Індивідуальний", rows: [{ lessons: 4, price: 1600 }, { lessons: 8, price: 2800 }, { lessons: 12, price: 3900 }] },
    { name: "Дует", rows: [{ lessons: 4, price: 1200 }, { lessons: 8, price: 2000 }, { lessons: 12, price: 2700 }] },
    { name: "Група", rows: [{ lessons: 4, price: 800 }, { lessons: 8, price: 1440 }] },
    { name: "Ансамбль", rows: [{ lessons: 4, price: 1000 }, { lessons: 8, price: 1800 }] },
  ],
  contacts: {
    city: "Харків",
    metro: "м. Держпром, м. Університет",
    address: "вул. Трінклера, 2",
    office: "корпус 3, оф. 408, оф. 541",
    phone: "+380638496349",
    email: "vocalpurplepeople@gmail.com",
    instagram: "https://www.instagram.com/vocal_purplepeople",
    facebook: "https://www.facebook.com/vocal.purplepeople",
  },
};

// Picks up public/media/founder.(jpg|jpeg|png|webp|avif) if the file exists.
function findFounderPhoto(): string | undefined {
  const file = ["jpg", "jpeg", "png", "webp", "avif"]
    .map((ext) => `founder.${ext}`)
    .find((f) => existsSync(path.join(process.cwd(), "public", "media", f)));
  return file ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/${file}` : undefined;
}

export async function getContent(): Promise<SiteContent> {
  return {
    ...content,
    about: { ...content.about, founder: { ...content.about.founder, photo: findFounderPhoto() } },
  };
}
