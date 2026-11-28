import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAppSettings } from "@/lib/limits";
import { getMongoDb } from "@/lib/mongodb";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const settings = await getAppSettings();
  return NextResponse.json(settings);
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await getMongoDb();
  if (!db) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  if (!body || (!body.limits && !body.features)) {
    return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
  }

  const settingsCol = db.collection<{ _id: string; value: unknown }>("settings");

  if (body.limits) {
    await settingsCol.updateOne(
      { _id: "limits" },
      { $set: { value: body.limits } },
      { upsert: true }
    );
  }
  if (body.features) {
    await settingsCol.updateOne(
      { _id: "features" },
      { $set: { value: body.features } },
      { upsert: true }
    );
  }

  return NextResponse.json({ ok: true });
}
