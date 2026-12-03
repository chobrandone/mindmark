import { NextResponse } from "next/server";
import { getBookingSettings, getOpenSlots } from "@/lib/booking";

export const dynamic = "force-dynamic";

/** GET /api/bookings/availability?start=ISO&end=ISO → open slot start times (UTC), max 62 days per request. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const start = new Date(url.searchParams.get("start") ?? "");
  let end = new Date(url.searchParams.get("end") ?? "");
  if (isNaN(start.getTime()) || isNaN(end.getTime()) || end <= start) {
    return NextResponse.json({ error: "Invalid range." }, { status: 400 });
  }
  if (end.getTime() - start.getTime() > 62 * 86400_000) end = new Date(start.getTime() + 62 * 86400_000);
  try {
    const settings = await getBookingSettings();
    if (!settings.enabled) return NextResponse.json({ slotMinutes: settings.slotMinutes, slots: [] }, { headers: { "Cache-Control": "no-store" } });
    const slots = await getOpenSlots(start, end, settings);
    return NextResponse.json(
      { slotMinutes: settings.slotMinutes, slots: slots.map((s) => s.toISOString()) },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    console.error("[availability]", err);
    return NextResponse.json({ error: "Availability is temporarily unavailable." }, { status: 503 });
  }
}
