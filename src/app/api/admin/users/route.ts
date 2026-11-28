import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { isAdminAuthenticated } from "@/lib/auth";
import { getMongoDb } from "@/lib/mongodb";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await getMongoDb();
  if (!db) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const users = await db
    .collection("users")
    .find({}, { projection: { password_hash: 0 } })
    .sort({ created_at: -1 })
    .limit(500)
    .toArray();

  const todayStart = new Date();
  todayStart.setUTCHours(0, 0, 0, 0);

  const events = await db
    .collection("events")
    .find(
      {
        user_id: { $ne: null },
        type: { $in: ["generate_single", "generate_bulk", "generate_poster", "upload_file"] },
      },
      { projection: { user_id: 1, created_at: 1 } }
    )
    .limit(10000)
    .toArray();

  const todayCounts: Record<string, number> = {};
  const allTimeCounts: Record<string, number> = {};

  for (const ev of events) {
    if (!ev.user_id) continue;
    const uid = String(ev.user_id);
    allTimeCounts[uid] = (allTimeCounts[uid] || 0) + 1;
    const dt = ev.created_at instanceof Date ? ev.created_at : new Date(String(ev.created_at));
    if (dt >= todayStart) {
      todayCounts[uid] = (todayCounts[uid] || 0) + 1;
    }
  }

  const enriched = users.map((u) => {
    const id = u._id.toString();
    return {
      id,
      email: u.email,
      name: u.name || null,
      plan: u.plan === "pro" ? "pro" : "free",
      is_blocked: Boolean(u.is_blocked),
      created_at: u.created_at instanceof Date ? u.created_at.toISOString() : String(u.created_at),
      last_active_at: u.last_active_at instanceof Date ? u.last_active_at.toISOString() : String(u.last_active_at || u.created_at),
      usageToday: todayCounts[id] || 0,
      usageAllTime: allTimeCounts[id] || 0,
    };
  });

  return NextResponse.json({ users: enriched });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await getMongoDb();
  if (!db) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const userId = typeof body?.userId === "string" ? body.userId : "";
  const action = body?.action;

  if (!userId) {
    return NextResponse.json({ error: "Missing userId" }, { status: 400 });
  }

  let oid: ObjectId;
  try {
    oid = new ObjectId(userId);
  } catch {
    return NextResponse.json({ error: "Invalid userId" }, { status: 400 });
  }

  if (action === "set_plan") {
    const plan = body?.plan === "pro" ? "pro" : "free";
    await db.collection("users").updateOne({ _id: oid }, { $set: { plan } });
    return NextResponse.json({ ok: true, plan });
  }

  if (action === "toggle_block") {
    const is_blocked = Boolean(body?.is_blocked);
    await db.collection("users").updateOne({ _id: oid }, { $set: { is_blocked } });
    return NextResponse.json({ ok: true, is_blocked });
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}
