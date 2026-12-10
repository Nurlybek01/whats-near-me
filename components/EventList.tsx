import type { Event } from "@/lib/types";
import EventCard from "./EventCard";

export default function EventList({ events }: { events: Event[] }) {
  const sorted = [...events].sort(
    (a: Event, b: Event) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  if (sorted.length === 0) {
    return (
      <p style={styles.empty}>Событий не найдено. Попробуй другой город</p>
    );
  }

  return (
    <div style={styles.list}>
      {sorted.map((event: Event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  list: {
    marginTop: "1.25rem",
  },
  empty: {
    color: "#111314",
    opacity: 0.85,
    marginTop: "1rem",
    padding: "1rem",
    border: "1px dashed #e5d3ae",
    borderRadius: "10px",
    backgroundColor: "#fff8ec",
  },
};
