export type EventCategory = "concert" | "cinema" | "sport" | "food" | "holiday";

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
}
