"use client";

import { useState, useCallback, FormEvent } from "react";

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
  const [eventsShown, setEventsShown] = useState(false);

  const handleDetect = useCallback(() => {
    setLoading(true);
    setError(null);
    setCoordinates(null);

    if (!navigator.geolocation) {
      setLoading(false);
      setError("Геолокация не поддерживается в этом браузере.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCoordinates({ latitude, longitude });
        setLoading(false);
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
        setEventsShown(true);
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

      {eventsShown ? (
        selectedCity && (
          <div className="result" style={{ marginTop: "1rem" }}>
            Город: {selectedCity}
          </div>
        )
      ) : (
        <div className="placeholder">Здесь появятся события на ближайшие 3 дня</div>
      )}
    </div>
  );
}
