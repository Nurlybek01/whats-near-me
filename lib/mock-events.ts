import type { Event } from "./types";

function eveningISO(offsetDays: number, hour = 19, minute = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

const ALMAYTACENTER = { lat: 43.2220, lng: 76.8510 };

const COORD_FACTORY = (offsetMeters: number, base: typeof ALMAYTACENTER = ALMAYTACENTER) => {
  // грубая эвристика: 1° широты ≈ 111.32 км, 1° долготы ≈ 111.32*cos(43.22°) км
  const latShift = offsetMeters / 111320;
  const lngShift = offsetMeters / (111320 * Math.cos((43.222 * Math.PI) / 180));
  return {
    lat: base.lat + latShift,
    lng: base.lng + lngShift,
  };
};

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Концерт «Under Stars»",
    category: "concert",
    city: "Алматы",
    venue: "Афиша Ковёр",
    date: eveningISO(0, 20, 0),
    price: "15 000 – 25 000 ₸",
    description: "Вечерняя программа с участием местных рок- и инди-групп.",
    emoji: "🎸",
    ...COORD_FACTORY(650),
  },
  {
    id: "2",
    title: "Премьера «Ветер с востока»",
    category: "cinema",
    city: "Алматы",
    venue: "Кинопарк",
    date: eveningISO(1, 19, 30),
    price: "3 500 ₸",
    description: "Премьера нового казахского фильма с показом в открытом воздухе.",
    emoji: "🎬",
    ...COORD_FACTORY(-1200),
  },
  {
    id: "3",
    title: "Матч «Алматы» — «Караганда»",
    category: "sport",
    city: "Алматы",
    venue: "Национальный спортивный комплекс",
    date: eveningISO(2, 19, 0),
    price: "5 000 – 10 000 ₸",
    description: "Открытый матч сезона. Билеты ограничены.",
    emoji: "⚽",
    ...COORD_FACTORY(1800),
  },
  {
    id: "4",
    title: "Открытие «Шайна 2»",
    category: "food",
    city: "Алматы",
    venue: "стрит-фуд на Панфиловой",
    date: eveningISO(0, 18, 0),
    price: "от 3 000 ₸",
    description: "День открытия нового заведения: вход бесплатный, дегустации до 22:00.",
    emoji: "🍽",
    ...COORD_FACTORY(-400),
  },
  {
    id: "5",
    title: "День города Алматы",
    category: "holiday",
    city: "Алматы",
    venue: "Республиканская площадь",
    date: eveningISO(2, 19, 30),
    price: "бесплатно",
    description: "Концерт, фойе и флэш-мобы к вечеру празднования.",
    emoji: "🎉",
    ...COORD_FACTORY(200),
  },
  {
    id: "6",
    title: "Ярмарка «Старый город»",
    category: "food",
    city: "Алматы",
    venue: "Парк имени Абылай хана",
    date: eveningISO(1, 18, 30),
    price: "бесплатно вход",
    description: "Локальные фуд-станды, ремесленные мастерские и живая музыка.",
    emoji: "🧺",
    ...COORD_FACTORY(-900),
  },
];
