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
  const limit = Math.min(200, Math.max(10, Number(searchParams.get("limit")) || 100));
  const typeFilter = searchParams.get("type");

  const filter: Record<string, unknown> = {};
  if (typeFilter && typeFilter !== "all") {
    filter.type = typeFilter;
  }

  const docs = await db
    .collection("events")
    .find(filter)
    .sort({ created_at: -1 })
    .limit(limit)
    .toArray();

  const logs = docs.map((d) => ({
    id: d._id.toString(),
    user_id: d.user_id || null,
    anon_id: d.anon_id || null,
    type: d.type,
    qr_type: d.qr_type || null,
    meta: d.meta || {},
    created_at: d.created_at instanceof Date ? d.created_at.toISOString() : String(d.created_at),
  }));

  return NextResponse.json({ logs });
}
