import { NextResponse } from "next/server";
import { getMongoDb } from "@/lib/mongodb";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const name = typeof body?.name === "string" ? body.name.trim().slice(0, 120) : "";
    const email = typeof body?.email === "string" ? body.email.trim().slice(0, 180) : "";
    const message = typeof body?.message === "string" ? body.message.trim().slice(0, 3000) : "";

    if (!name || !email || !email.includes("@") || message.length < 5) {
      return NextResponse.json(
        { error: "Please enter your name, a valid email, and a message." },
        { status: 400 }
      );
    }

    const db = await getMongoDb();
    if (!db) {
      return NextResponse.json(
        { error: "Database is currently unavailable. Please email support directly." },
        { status: 503 }
      );
    }

    await db.collection("contact_messages").insertOne({
      name,
      email,
      message,
      created_at: new Date(),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[HappyQR Contact Exception]:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
