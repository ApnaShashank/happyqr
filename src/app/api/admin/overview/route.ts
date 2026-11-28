import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getMongoDb } from "@/lib/mongodb";

export async function GET(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await getMongoDb();
  if (!db) {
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

  const rows = await db
    .collection("events")
    .find(
      { created_at: { $gte: startDate } },
      { projection: { type: 1, qr_type: 1, user_id: 1, anon_id: 1, created_at: 1 } }
    )
    .sort({ created_at: 1 })
    .limit(10000)
    .toArray();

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

  const dayCursor = new Date(startDate);
  while (dayCursor <= now) {
    const key = dayCursor.toISOString().slice(0, 10);
    perDayMap[key] = 0;
    dayCursor.setUTCDate(dayCursor.getUTCDate() + 1);
  }

  for (const ev of rows) {
    if (ev.user_id) uniqueUsers.add(String(ev.user_id));
    else if (ev.anon_id) uniqueGuests.add(String(ev.anon_id));

    const type = String(ev.type || "");
    if (type in byFeature) {
      byFeature[type]++;
    }

    const createdAtIso = ev.created_at instanceof Date ? ev.created_at.toISOString() : String(ev.created_at || "");

    if (type === "generate_single" || type === "generate_bulk" || type === "generate_poster") {
      qrsGenerated++;
      const day = createdAtIso.slice(0, 10);
      if (day) perDayMap[day] = (perDayMap[day] || 0) + 1;
    } else if (type === "download_png" || type === "download_svg" || type === "download_pdf") {
      downloads++;
    } else if (type === "upload_file") {
      uploads++;
    } else if (type === "signup") {
      signups++;
    }

    if (ev.qr_type) {
      const qt = String(ev.qr_type);
      qrTypeCounts[qt] = (qrTypeCounts[qt] || 0) + 1;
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
