import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getMongoDb } from "@/lib/mongodb";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await getMongoDb();
  if (!db) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const docs = await db
    .collection("contact_messages")
    .find({})
    .sort({ created_at: -1 })
    .limit(100)
    .toArray();

  const messages = docs.map((m) => ({
    id: m._id.toString(),
    name: m.name,
    email: m.email,
    message: m.message,
    created_at: m.created_at instanceof Date ? m.created_at.toISOString() : String(m.created_at),
  }));

  return NextResponse.json({ messages });
}
