export type EventCategory = "concert" | "cinema" | "sport" | "food" | "holiday" | "other";

export interface Event {
  id: string;
  title: string;
  category: EventCategory;
  city: string;
  venue: string;
  date: string;
  price: string;
  description: string;
  emoji: string;
  lat: number;
  lng: number;
  sourceUrl?: string;
  distanceKm?: number;
  isDemo?: boolean;
}
