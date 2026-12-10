"use client";

import { useState, useCallback } from "react";
import type { Event } from "@/lib/types";

export default function ShareButton({ event }: { event: Event }) {
  const [copied, setCopied] = useState(false);

  const handleShare = useCallback(async () => {
    const dateTime = new Date(event.date);
    const dateStr = dateTime.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
    });
    const timeStr = dateTime.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const text = `Идём на «${event.title}» — ${dateStr}, ${timeStr}, ${event.venue}. Присоединяйся!`;
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title: event.title, text, url });
        setCopied(false);
      } catch (error) {
        const abort = (error as { name?: string }).name === "AbortError";
        if (!abort) {
          // Пользователь отменил шаринг — не показываем ошибку.
        }
        setCopied(false);
      }
      return;
    }

    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Неудачное копирование — не показываем ошибку.
      setCopied(false);
    }
  }, [event]);

  return (
    <button
      type="button"
      onClick={handleShare}
      style={styles.button}
      aria-label="Позвать друзей"
    >
      {copied ? "Ссылка скопирована" : "Позвать друзей"}
    </button>
  );
}

const styles: Record<string, React.CSSProperties> = {
  button: {
    background: "transparent",
    color: "#111314",
    border: "1.5px solid #111314",
    borderRadius: "10px",
    padding: "0.5rem 0.85rem",
    fontSize: "0.9rem",
    fontWeight: 500,
    cursor: "pointer",
    marginTop: "0.75rem",
    transition: "background 0.15s ease",
  },
};
