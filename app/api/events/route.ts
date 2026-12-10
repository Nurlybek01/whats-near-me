import { NextRequest, NextResponse } from "next/server";
import { mockEvents } from "@/lib/mock-events";
import { haversine } from "@/lib/distance";
import { fetchAlmatyEvents } from "@/lib/providers/allevents";
import type { Event } from "@/lib/types";

type EventWithDistance = Event & { distanceKm: number };

function parseCoords(raw: string | null): number | null {
  if (raw === null) {
    return null;
  }
  const value = Number(raw);
  if (Number.isNaN(value)) {
    return null;
  }
  return value;
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const city = searchParams.get("city");
  const latRaw = searchParams.get("lat");
  const lngRaw = searchParams.get("lng");

  const lat = parseCoords(latRaw);
  const lng = parseCoords(lngRaw);

  if ((latRaw !== null || lngRaw !== null) && (lat === null || lng === null)) {
    return NextResponse.json(
      { error: "Переданы неполные или невалидные координаты. Оба значения lat и lng должны быть числами." },
      { status: 400 }
    );
  }

  if (lat !== null && lng !== null) {
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      return NextResponse.json(
        { error: "Параметры lat и lng должны быть валидными координатами (lat от -90 до 90, lng от -180 до 180)." },
        { status: 400 }
      );
    }
  }

  // Сначала пробуем реальный API, при отказе используем моки.
  const fetchedEvents = await fetchAlmatyEvents();
  const source = fetchedEvents?.length ? fetchedEvents : mockEvents;

  let filtered = source;
  if (city && city.trim()) {
    const cityLower = city.trim().toLowerCase();
    filtered = filtered.filter((event: Event) =>
      event.city.toLowerCase() === cityLower
    );
  }

  let result = filtered;
  if (lat !== null && lng !== null) {
    result = result.map((event: Event) => ({
      ...event,
      distanceKm: haversine(lat, lng, event.lat, event.lng),
    }));

    result = ([...result] as EventWithDistance[]).sort(
      (a, b) => a.distanceKm - b.distanceKm
    );
  } else {
    result = [...result].sort((a: Event, b: Event) =>
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }

  return NextResponse.json({ events: result });
}
