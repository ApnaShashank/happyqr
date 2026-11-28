import { NextResponse } from "next/server";
import { getSessionFromRequestCookies } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";
import { getAppSettings } from "@/lib/limits";

export async function GET() {
  try {
    const session = await getSessionFromRequestCookies();
    const { features } = await getAppSettings();

    if (!session) {
      return NextResponse.json({ user: null, features });
    }

    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json({
        user: { id: session.userId, email: session.email, plan: session.plan },
        features,
      });
    }

    const { data: user } = await supabase
      .from("users")
      .select("id, email, name, plan, is_blocked")
      .eq("id", session.userId)
      .maybeSingle();

    if (!user || user.is_blocked) {
      return NextResponse.json({ user: null, features });
    }

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        plan: user.plan,
      },
      features,
    });
  } catch (err) {
    console.error("[HappyQR /api/auth/me Error]:", err);
    return NextResponse.json({ user: null });
  }
}
