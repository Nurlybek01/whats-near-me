"use client";

import { useState, useEffect } from "react";
import type { Event } from "@/lib/types";
import EventCard from "@/components/EventCard";

const DEFAULT_COORDS = { lat: 43.238949, lng: 76.889709 };
const ALMAYTACENTER = { lat: 43.238949, lng: 76.889709 };

export default function HomePage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [category, setCategory] = useState("all");
  const [coords, setCoords] = useState(DEFAULT_COORDS);
  const [city, setCity] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      const params = new URLSearchParams();
      params.set("lat", String(coords.lat));
      params.set("lng", String(coords.lng));
      params.set("category", category);
      if (city.trim()) {
        params.set("city", city.trim());
      }

      try {
        const res = await fetch(`/api/events?${params}`, {
          signal: controller.signal,
          cache: "no-store",
        });
        const data: unknown = await res.json();
        setEvents(Array.isArray(data) ? data : (data as { events?: Event[] }).events ?? []);
      } catch {
        // запрос отменён или ошибка сети — состояние не меняем
      }
    })();

    return () => {
      controller.abort();
    };
  }, [category, coords, city]);

  const handleCityChange = (value: string, onCitySelected?: (city: string) => void) => {
    setCity(value);
    if (value.trim().toLowerCase() === "альматы" || value.trim().toLowerCase() === "алматы") {
      setCoords(ALMAYTACENTER);
    }
    onCitySelected?.(value);
  };

  return (
    <main className="app-container">
      <div className="card">
        <h1>What&apos;s Near Me</h1>
        <p className="subtitle">События рядом с тобой на 3 дня вперёд</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {["all", "concert", "cinema", "sport", "food", "holiday", "other"].map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategory(key)}
              style={{
                padding: "0.4rem 0.8rem",
                borderRadius: "20px",
                border: "1px solid #e5d3ae",
                background: category === key ? "#d96629" : "#fff8ec",
                color: category === key ? "#fff" : "#111314",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              {key === "all" ? "Всё" : key === "concert" ? "Концерт" : key === "cinema" ? "Кино" : key === "sport" ? "Спорт" : key === "food" ? "Еда" : key === "holiday" ? "Праздник" : "Событие"}
            </button>
          ))}
        </div>
        <CityPicker
          value={city}
          onChange={(value, onCitySelected) => handleCityChange(value, onCitySelected)}
        />
        {events.length === 0 ? (
          <p style={{ color: "#6b6b6b", padding: "1rem 0" }}>
            На ближайшие 3 дня событий не найдено
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

function CityPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string, onCitySelected?: (city: string) => void) => void;
}) {
  return (
    <div style={{ marginTop: "0.5rem" }}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value, () => {})}
        placeholder="Город"
        style={{
          padding: "0.4rem 0.6rem",
          borderRadius: "8px",
          border: "1px solid #e5d3ae",
          fontSize: "0.95rem",
          width: "100%",
          maxWidth: "240px",
          boxSizing: "border-box",
        }}
      />
      <div style={{ marginTop: "0.25rem", fontSize: "0.85rem", color: "#57534e" }}>
        Начните вводить «Алматы» — координаты установятся автоматически.
      </div>
    </div>
  );
}
