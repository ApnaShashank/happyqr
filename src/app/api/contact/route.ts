import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";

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

    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return NextResponse.json(
        { error: "Database is currently unavailable. Please email support directly." },
        { status: 503 }
      );
    }

    const { error } = await supabase.from("contact_messages").insert({
      name,
      email,
      message,
    });

    if (error) {
      console.error("[HappyQR Contact Error]:", error.message);
      return NextResponse.json({ error: "Failed to save your message." }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[HappyQR Contact Exception]:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
