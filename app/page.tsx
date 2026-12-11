"use client";

import { useState } from "react";
import type { Event } from "@/lib/types";
import LocationPicker from "@/components/LocationPicker";
import EventList from "@/components/EventList";

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);

  return (
    <main className="app-container">
      <div className="card">
        <h1>What&apos;s Near Me</h1>
        <p className="subtitle">События рядом с тобой на 3 дня вперёд</p>
        <LocationPicker />
        {events.length === 0 ? (
          <p style={{ color: "#6b6b6b", padding: "1rem 0" }}>
            На ближайшие 3 дня событий не найдено
          </p>
        ) : (
          <EventList events={events} />
        )}
      </div>
    </main>
  );
}

declare global {
  namespace App {
    interface Event {
      id: string;
      title: string;
      category: string;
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
  }
}
