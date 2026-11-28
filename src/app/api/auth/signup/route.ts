import { NextResponse } from "next/server";
import { getMongoDb } from "@/lib/mongodb";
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

    const db = await getMongoDb();
    if (!db) {
      return NextResponse.json(
        { error: "Database is not configured. Please add MONGODB_URI in environment variables." },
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

    const usersCol = db.collection("users");
    const existing = await usersCol.findOne({ email }, { projection: { _id: 1 } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists. Please log in." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const now = new Date();
    const insertRes = await usersCol.insertOne({
      email,
      name: name || null,
      password_hash: passwordHash,
      plan: "free",
      is_blocked: false,
      created_at: now,
      last_active_at: now,
    });

    const userId = insertRes.insertedId.toString();
    const { anonId, isNew } = await getAnonIdFromCookies();

    await db.collection("events").insertOne({
      user_id: userId,
      anon_id: anonId,
      type: "signup",
      qr_type: null,
      meta: { email },
      created_at: now,
    });

    const token = await signSessionToken({
      userId,
      email,
      plan: "free",
    });

    const res = NextResponse.json({
      user: { id: userId, email, name: name || null, plan: "free" },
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
