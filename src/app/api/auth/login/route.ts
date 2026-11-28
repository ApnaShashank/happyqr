import { NextResponse } from "next/server";
import { getMongoDb } from "@/lib/mongodb";
import {
  ANON_COOKIE_NAME,
  getAnonIdFromCookies,
  SESSION_COOKIE_NAME,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const db = await getMongoDb();
    if (!db) {
      return NextResponse.json(
        { error: "Database is not configured. Please add MONGODB_URI in environment variables." },
        { status: 503 }
      );
    }

    const usersCol = db.collection("users");
    const user = await usersCol.findOne({ email });

    if (!user || !user.password_hash) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    if (user.is_blocked) {
      return NextResponse.json({ error: "Your account has been suspended." }, { status: 403 });
    }

    const valid = await verifyPassword(password, String(user.password_hash));
    if (!valid) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const now = new Date();
    const userId = user._id.toString();
    await usersCol.updateOne({ _id: user._id }, { $set: { last_active_at: now } });

    const { anonId, isNew } = await getAnonIdFromCookies();
    await db.collection("events").insertOne({
      user_id: userId,
      anon_id: anonId,
      type: "login",
      qr_type: null,
      meta: { email: user.email },
      created_at: now,
    });

    const plan = user.plan === "pro" ? "pro" : "free";
    const token = await signSessionToken({
      userId,
      email: String(user.email),
      plan,
    });

    const res = NextResponse.json({
      user: {
        id: userId,
        email: user.email,
        name: user.name || null,
        plan,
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
    console.error("[HappyQR Login Exception]:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
