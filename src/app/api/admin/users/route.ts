import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const { data: users, error } = await supabase
    .from("users")
    .select("id, email, name, plan, is_blocked, created_at, last_active_at")
    .order("created_at", { ascending: false })
    .limit(500);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const todayStart = new Date();
  todayStart.setUTCHours(0, 0, 0, 0);
  const todayIso = todayStart.toISOString();

  const { data: events } = await supabase
    .from("events")
    .select("user_id, type, created_at")
    .not("user_id", "is", null)
    .in("type", ["generate_single", "generate_bulk", "generate_poster", "upload_file"])
    .limit(10000);

  const todayCounts: Record<string, number> = {};
  const allTimeCounts: Record<string, number> = {};

  for (const ev of events || []) {
    if (!ev.user_id) continue;
    allTimeCounts[ev.user_id] = (allTimeCounts[ev.user_id] || 0) + 1;
    if (ev.created_at >= todayIso) {
      todayCounts[ev.user_id] = (todayCounts[ev.user_id] || 0) + 1;
    }
  }

  const enriched = (users || []).map((u) => ({
    ...u,
    usageToday: todayCounts[u.id] || 0,
    usageAllTime: allTimeCounts[u.id] || 0,
  }));

  return NextResponse.json({ users: enriched });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const userId = typeof body?.userId === "string" ? body.userId : "";
  const action = body?.action;

  if (!userId) {
    return NextResponse.json({ error: "Missing userId" }, { status: 400 });
  }

  if (action === "set_plan") {
    const plan = body?.plan === "pro" ? "pro" : "free";
    const { error } = await supabase.from("users").update({ plan }).eq("id", userId);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, plan });
  }

  if (action === "toggle_block") {
    const is_blocked = Boolean(body?.is_blocked);
    const { error } = await supabase.from("users").update({ is_blocked }).eq("id", userId);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, is_blocked });
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}
