import { NextRequest, NextResponse } from "next/server";
import { mockEvents } from "@/lib/mock-events";
import type { Event } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const city = searchParams.get("city");
  const latRaw = searchParams.get("lat");
  const lngRaw = searchParams.get("lng");

  if (latRaw !== null && lngRaw !== null) {
    const lat = Number(latRaw);
    const lng = Number(lngRaw);

    if (Number.isNaN(lat) || Number.isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      return NextResponse.json(
        { error: "Параметры lat и lng должны быть валидными координатами (lat от -90 до 90, lng от -180 до 180)." },
        { status: 400 }
      );
    }

    // TODO: сортировать события по расстоянию от (lat, lng), когда эта логика будет добавлена.
  }

  let events = mockEvents;

  if (city && city.trim()) {
    const cityLower = city.trim().toLowerCase();
    events = mockEvents.filter((event: Event) =>
      event.city.toLowerCase() === cityLower
    );
  }

  return NextResponse.json({ events });
}
