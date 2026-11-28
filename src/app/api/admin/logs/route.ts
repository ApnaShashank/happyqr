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
  const limit = Math.min(200, Math.max(10, Number(searchParams.get("limit")) || 100));
  const typeFilter = searchParams.get("type");

  let query = supabase
    .from("events")
    .select("id, user_id, anon_id, type, qr_type, meta, created_at")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (typeFilter && typeFilter !== "all") {
    query = query.eq("type", typeFilter);
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ logs: data || [] });
}
