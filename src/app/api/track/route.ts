import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getMongoDb } from "@/lib/mongodb";
import {
  ANON_COOKIE_NAME,
  getAnonIdFromCookies,
  getSessionFromRequestCookies,
} from "@/lib/auth";

const ALLOWED_TYPES = new Set([
  "page_view",
  "generate_single",
  "generate_bulk",
  "generate_poster",
  "download_png",
  "download_svg",
  "download_pdf",
  "upload_file",
  "signup",
  "login",
]);

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || !ALLOWED_TYPES.has(body.type)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const session = await getSessionFromRequestCookies();
    const { anonId, isNew } = await getAnonIdFromCookies();

    const db = await getMongoDb();
    if (db) {
      await db.collection("events").insertOne({
        user_id: session?.userId || null,
        anon_id: anonId,
        type: body.type,
        qr_type: typeof body.qr_type === "string" ? body.qr_type.slice(0, 64) : null,
        meta: body.meta && typeof body.meta === "object" ? body.meta : {},
        created_at: new Date(),
      });

      if (session?.userId) {
        try {
          await db
            .collection("users")
            .updateOne({ _id: new ObjectId(session.userId) }, { $set: { last_active_at: new Date() } });
        } catch {
          // ignore invalid ObjectId
        }
      }
    }

    const res = NextResponse.json({ ok: true });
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
    console.error("[HappyQR Track Error]:", err);
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
