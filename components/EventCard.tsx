import type { Event } from "@/lib/types";
import ShareButton from "./ShareButton";

const CATEGORY_LABELS: Record<Event["category"], string> = {
  concert: "Концерт",
  cinema: "Кино",
  sport: "Спорт",
  food: "Еда",
  holiday: "Праздник",
  other: "Событие",
};

export default function EventCard({ event }: { event: Event }) {
  const dateTime = new Date(event.date);
  const dateStr = dateTime.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
  });
  const timeStr = dateTime.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const distanceKm = event.distanceKm;
  const hasDistance = typeof distanceKm === "number" && isFinite(distanceKm);

  const distanceText = hasDistance
    ? `≈ ${distanceKm.toFixed(1)} км`
    : "";

  const isFromCenter = false;

  return (
    <div style={styles.card}>
      <div style={styles.emoji}>{event.emoji}</div>
      <div style={styles.titleRow}>
        <h3 style={styles.title}>{event.title}</h3>
        <span style={styles.category}>{CATEGORY_LABELS[event.category]}</span>
        {event.isDemo ? <span style={styles.demoBadge}>Демо</span> : null}
      </div>
      <p style={styles.venue}>
        {event.venue}
        {hasDistance && (
          <span style={styles.distance}>
            {distanceText}
            {isFromCenter ? <span style={styles.distanceNote}> от центра</span> : null}
          </span>
        )}
      </p>
      <p style={styles.dateTime}>
        {dateStr}, {timeStr}
      </p>
      <p style={styles.price}>{event.price}</p>
      <p style={styles.description}>{event.description}</p>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <ShareButton event={event} />
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: "#fff8ec",
    border: "1px solid #e5d3ae",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(81, 64, 36, 0.12)",
    padding: "1rem",
    marginBottom: "1rem",
  },
  emoji: {
    fontSize: "1.75rem",
    marginBottom: "0.25rem",
  },
  titleRow: {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: "0.5rem",
    flexWrap: "wrap",
    marginBottom: "0.25rem",
  },
  title: {
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "#111314",
    margin: "0",
  },
  category: {
    fontSize: "0.85rem",
    color: "#d96629",
    backgroundColor: "rgba(217, 102, 41, 0.12)",
    padding: "0.2rem 0.5rem",
    borderRadius: "20px",
    whiteSpace: "nowrap",
  },
  demoBadge: {
    fontSize: "0.7rem",
    color: "#57534e",
    backgroundColor: "#e7e5e4",
    padding: "0.1rem 0.35rem",
    borderRadius: "20px",
    whiteSpace: "nowrap",
    marginLeft: "0.4rem",
    fontWeight: 400,
  },
  venue: {
    fontSize: "0.95rem",
    color: "#111314",
    margin: "0.25rem 0 0.15rem",
  },
  distance: {
    fontWeight: 500,
    color: "#d96629",
    marginLeft: "0.25rem",
  },
  distanceNote: {
    fontSize: "0.75rem",
    color: "#8a7f6b",
    marginLeft: "0.25rem",
  },
  dateTime: {
    fontSize: "0.9rem",
    color: "#111314",
    opacity: 0.85,
    margin: "0.15rem 0 0.4rem",
  },
  price: {
    fontSize: "0.9rem",
    color: "#111314",
    fontWeight: 500,
    margin: "0 0 0.4rem",
  },
  description: {
    fontSize: "0.9rem",
    color: "#111314",
    opacity: 0.85,
    margin: "0",
    lineHeight: 1.4,
  },
};
