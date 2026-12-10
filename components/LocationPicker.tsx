"use client";

import { useState, useCallback, FormEvent } from "react";
import EventList from "./EventList";
import type { Event } from "@/lib/types";

interface Coordinates {
  latitude: number;
  longitude: number;
}

export default function LocationPicker() {
  const [city, setCity] = useState("");
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [selectedCity, setSelectedCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [events, setEvents] = useState<Event[]>([]);

  const handleDetect = useCallback(() => {
    setLoading(true);
    setError(null);
    setCoordinates(null);
    setEvents([]);

    if (!navigator.geolocation) {
      setLoading(false);
      setError("Геолокация не поддерживается в этом браузере.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setCoordinates({ latitude, longitude });

        try {
          const res = await fetch(
            `/api/events?lat=${latitude.toFixed(6)}&lng=${longitude.toFixed(6)}`
          );
          if (!res.ok) {
            setError("Не удалось загрузить события.");
            setEvents([]);
          } else {
            const data = await res.json();
            setEvents(data.events as Event[]);
            setError(null);
          }
        } catch {
          setError("Ошибка сети при загрузке событий.");
          setEvents([]);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setLoading(false);

        if (err.code === err.PERMISSION_DENIED) {
          setError("Доступ к геолокации запрещён. Разрешите доступ в настройках браузера.");
          return;
        }

        if (err.code === err.POSITION_UNAVAILABLE) {
          setError("Местоположение не удалось определить.");
          return;
        }

        setError("Ошибка получения координат.");
      }
    );
  }, []);

  const handleShowEvents = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      if (city.trim()) {
        setSelectedCity(city.trim());
        setLoading(true);
        setError(null);
        setEvents([]);

        fetch(`/api/events?city=${encodeURIComponent(city.trim())}`)
          .then((res) => {
            if (!res.ok) {
              throw new Error("Не удалось загрузить события.");
            }
            return res.json();
          })
          .then((data) => {
            setEvents(data.events as Event[]);
            setLoading(false);
          })
          .catch(() => {
            setError("Не удалось загрузить события.");
            setLoading(false);
          });
      }
    },
    [city]
  );

  const coordsText = coordinates
    ? `Координаты: ${coordinates.latitude.toFixed(4)}, ${coordinates.longitude.toFixed(4)}`
    : null;

  return (
    <div>
      <p style={{ marginBottom: "0.75rem" }}>
        Введите название города или Определите местоположение.
      </p>

      <form onSubmit={handleShowEvents} style={{ marginBottom: "1.25rem" }}>
        <label htmlFor="city-input" style={{ marginBottom: "0.25rem" }}>
          Город
        </label>
        <input
          id="city-input"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Например, Москва"
          className="input"
        />
        <div className="actions" style={{ marginTop: "1.25rem" }}>
          <button type="submit" className="btn">
            Показать события
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleDetect}>
            Определить местоположение
          </button>
        </div>
      </form>

      {loading && (
        <div className="status">
          <span className="spinner" /> Определяю местоположение…
        </div>
      )}

      {error && (
        <div className="status status-error">{error}</div>
      )}

      {coordsText && (
        <div className="result">{coordsText}</div>
      )}

      {!loading && events.length > 0 && (
        <EventList events={events} />
      )}

      {!loading && events.length === 0 && !selectedCity && !coordinates && (
        <div className="placeholder">Здесь появятся события на ближайшие 3 дня</div>
      )}

      {!loading && coordinates && events.length === 0 && (
        <p style={{ color: "var(--ink)", opacity: 0.85, marginTop: "1rem" }}>
          Координаты определены, но события для этой локации не найдены.
        </p>
      )}
    </div>
  );
}
