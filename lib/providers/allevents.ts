import type { Event, EventCategory } from "@/lib/types";

interface AlmatyApiEvent {
  id: string | number;
  name: string;
  start: string;
  url: string;
  venue?: {
    name?: string;
    latitude?: number | null;
    longitude?: number | null;
  };
  offers?: Array<{ label?: string; price?: string }>;
}

interface AlmatyApiResponse {
  events?: AlmatyApiEvent[];
}

const CATEGORY_BY_KEYWORD: ReadonlyArray<{ keyword: string; category: EventCategory }> = [
  { keyword: "концерт", category: "concert" },
  { keyword: "концер", category: "concert" },
  { keyword: "спорт", category: "sport" },
  { keyword: "спортив", category: "sport" },
  { keyword: "кино", category: "cinema" },
  { keyword: "фильм", category: "cinema" },
  { keyword: "еда", category: "food" },
  { keyword: "едак", category: "food" },
  { keyword: "праздник", category: "holiday" },
];

type MappedEvent = Omit<Event, "category" | "emoji"> & {
  _rawName: string;
  _category: EventCategory;
};

function detectCategory(name: string): EventCategory {
  const lower = name.toLowerCase();
  for (const entry of CATEGORY_BY_KEYWORD) {
    if (lower.includes(entry.keyword)) {
      return entry.category;
    }
  }
  return "other";
}

function pickEmoji(category: EventCategory): string {
  switch (category) {
    case "concert":
      return "🎸";
    case "cinema":
      return "🎬";
    case "sport":
      return "⚽";
    case "food":
      return "🍽";
    case "holiday":
      return "🎉";
    default:
      return "📌";
  }
}

function mapEvent(raw: AlmatyApiEvent): MappedEvent | null {
  const rawName = raw.name?.trim();
  if (!rawName) {
    return null;
  }

  const rawStart = raw.start?.trim();
  if (!rawStart) {
    return null;
  }

  const venueName = (raw.venue?.name ?? "").trim();
  if (!venueName) {
    return null;
  }

  const lat = Number(raw.venue?.latitude);
  const lng = Number(raw.venue?.longitude);

  if (Number.isNaN(lat) || Number.isNaN(lng)) {
    return null;
  }

  const category: EventCategory = detectCategory(rawName);
  const price =
    raw.offers?.[0]?.label ??
    raw.offers?.[0]?.price ??
    "бесплатно";
  const priceText =
    typeof price === "string" && price.trim() ? price.trim() : "бесплатно";

    return {
      id: String(raw.id),
      title: rawName,
      _rawName,
      _category: category,
      city: "Алматы",
      venue: venueName,
      date: rawStart,
      price: priceText || "бесплатно",
      description: "Подробности и билеты на AllEvents",
      lat,
      lng,
      sourceUrl: raw.url ?? "",
    };
}

export async function fetchAlmatyEvents(): Promise<Event[] | null> {
  const apiKey = process.env.APISH_KEY;

  if (!apiKey) {
    return null;
  }

  const controller = new AbortController();
  const signal = controller.signal;
  const timeout = setTimeout(() => {
    controller.abort();
  }, 10_000);

  try {
    const response = await fetch(
      "https://api.api.sh/allevents/v1/events?city=almaty&category=all",
      {
        method: "GET",
        headers: {
          "x-api-key": apiKey,
          Accept: "application/json",
        },
        signal,
        cache: "no-store",
      }
    );

    clearTimeout(timeout);

    if (response.ok === false) {
      return null;
    }

    const body: AlmatyApiResponse = (await response.json()) as AlmatyApiResponse;
    const rawEvents = body.events ?? [];

    const mapped: MappedEvent[] = [];

    for (const raw of rawEvents) {
      const mappedEvent = mapEvent(raw);
      if (mappedEvent) {
        mapped.push(mappedEvent);
      }
    }

    if (mapped.length === 0) {
      return null;
    }

    const events: Event[] = mapped.map((item): Event => ({
      id: item.id,
      title: item.title,
      category: item._category,
      city: item.city,
      venue: item.venue,
      date: item.date,
      price: item.price,
      description: item.description,
      emoji: pickEmoji(item._category),
      lat: item.lat,
      lng: item.lng,
      sourceUrl: item.sourceUrl ?? "",
    }));

    return events;
  } catch {
    clearTimeout(timeout);
    return null;
  }
}
