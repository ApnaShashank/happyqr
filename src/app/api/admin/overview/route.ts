import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const { searchParams } = new URL(req.url);
  const range = searchParams.get("range") || "7d";
  const now = new Date();
  const startDate = new Date(now);
  if (range === "today") {
    startDate.setUTCHours(0, 0, 0, 0);
  } else if (range === "30d") {
    startDate.setUTCDate(startDate.getUTCDate() - 29);
    startDate.setUTCHours(0, 0, 0, 0);
  } else {
    startDate.setUTCDate(startDate.getUTCDate() - 6);
    startDate.setUTCHours(0, 0, 0, 0);
  }

  const { data: events, error } = await supabase
    .from("events")
    .select("type, qr_type, user_id, anon_id, created_at")
    .gte("created_at", startDate.toISOString())
    .order("created_at", { ascending: true })
    .limit(10000);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const rows = events || [];
  let qrsGenerated = 0;
  let downloads = 0;
  let uploads = 0;
  let signups = 0;
  const uniqueUsers = new Set<string>();
  const uniqueGuests = new Set<string>();

  const byFeature: Record<string, number> = {
    generate_single: 0,
    generate_bulk: 0,
    generate_poster: 0,
    download_png: 0,
    download_svg: 0,
    download_pdf: 0,
    upload_file: 0,
  };

  const qrTypeCounts: Record<string, number> = {};
  const perDayMap: Record<string, number> = {};

  // Pre-seed days in range
  const dayCursor = new Date(startDate);
  while (dayCursor <= now) {
    const key = dayCursor.toISOString().slice(0, 10);
    perDayMap[key] = 0;
    dayCursor.setUTCDate(dayCursor.getUTCDate() + 1);
  }

  for (const ev of rows) {
    if (ev.user_id) uniqueUsers.add(ev.user_id);
    else if (ev.anon_id) uniqueGuests.add(ev.anon_id);

    if (ev.type in byFeature) {
      byFeature[ev.type]++;
    }

    if (ev.type === "generate_single" || ev.type === "generate_bulk" || ev.type === "generate_poster") {
      qrsGenerated++;
      const day = ev.created_at.slice(0, 10);
      perDayMap[day] = (perDayMap[day] || 0) + 1;
    } else if (ev.type === "download_png" || ev.type === "download_svg" || ev.type === "download_pdf") {
      downloads++;
    } else if (ev.type === "upload_file") {
      uploads++;
    } else if (ev.type === "signup") {
      signups++;
    }

    if (ev.qr_type) {
      qrTypeCounts[ev.qr_type] = (qrTypeCounts[ev.qr_type] || 0) + 1;
    }
  }

  const perDaySeries = Object.entries(perDayMap).map(([date, count]) => ({ date, count }));
  const topQrTypes = Object.entries(qrTypeCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([qrType, count]) => ({ qrType, count }));

  return NextResponse.json({
    range,
    totals: {
      qrsGenerated,
      downloads,
      uploads,
      signups,
      activeUsers: uniqueUsers.size,
      activeGuests: uniqueGuests.size,
    },
    byFeature,
    perDaySeries,
    topQrTypes,
  });
}
