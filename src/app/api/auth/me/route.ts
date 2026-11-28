import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getSessionFromRequestCookies } from "@/lib/auth";
import { getMongoDb } from "@/lib/mongodb";
import { getAppSettings } from "@/lib/limits";

export async function GET() {
  try {
    const session = await getSessionFromRequestCookies();
    const { features } = await getAppSettings();

    if (!session) {
      return NextResponse.json({ user: null, features });
    }

    const db = await getMongoDb();
    if (!db) {
      return NextResponse.json({
        user: { id: session.userId, email: session.email, plan: session.plan },
        features,
      });
    }

    let user = null;
    try {
      user = await db.collection("users").findOne(
        { _id: new ObjectId(session.userId) },
        { projection: { email: 1, name: 1, plan: 1, is_blocked: 1 } }
      );
    } catch {
      user = null;
    }

    if (!user || user.is_blocked) {
      return NextResponse.json({ user: null, features });
    }

    return NextResponse.json({
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name || null,
        plan: user.plan === "pro" ? "pro" : "free",
      },
      features,
    });
  } catch (err) {
    console.error("[HappyQR /api/auth/me Error]:", err);
    return NextResponse.json({ user: null });
  }
}
