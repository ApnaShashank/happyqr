import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import {
  ANON_COOKIE_NAME,
  getAnonIdFromCookies,
  hashPassword,
  SESSION_COOKIE_NAME,
  signSessionToken,
} from "@/lib/auth";
import { getAppSettings } from "@/lib/limits";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";
    const name = typeof body?.name === "string" ? body.name.trim().slice(0, 100) : "";

    if (!email || !email.includes("@") || password.length < 6) {
      return NextResponse.json(
        { error: "Please provide a valid email and a password of at least 6 characters." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json(
        { error: "Database is not configured. Please contact support." },
        { status: 503 }
      );
    }

    const { features } = await getAppSettings();
    if (!features.signups_enabled) {
      return NextResponse.json(
        { error: "New account registrations are currently paused." },
        { status: 403 }
      );
    }

    const { data: existing } = await supabase
      .from("users")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists. Please log in." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const { data: inserted, error: insertErr } = await supabase
      .from("users")
      .insert({
        email,
        name: name || null,
        password_hash: passwordHash,
        plan: "free",
        is_blocked: false,
      })
      .select("id, email, name, plan")
      .single();

    if (insertErr || !inserted) {
      console.error("[HappyQR Signup Error]:", insertErr?.message);
      return NextResponse.json({ error: "Failed to create account." }, { status: 500 });
    }

    const { anonId, isNew } = await getAnonIdFromCookies();
    await supabase.from("events").insert({
      user_id: inserted.id,
      anon_id: anonId,
      type: "signup",
      meta: { email },
    });

    const token = await signSessionToken({
      userId: inserted.id,
      email: inserted.email,
      plan: inserted.plan === "pro" ? "pro" : "free",
    });

    const res = NextResponse.json({
      user: {
        id: inserted.id,
        email: inserted.email,
        name: inserted.name,
        plan: inserted.plan,
      },
    });

    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });

    if (isNew) {
      res.cookies.set(ANON_COOKIE_NAME, anonId, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
      });
    }

    return res;
  } catch (err) {
    console.error("[HappyQR Signup Exception]:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
