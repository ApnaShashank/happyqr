import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { isAdminAuthenticated } from "@/lib/auth";
import { getMongoDb } from "@/lib/mongodb";
import { POSTER_TEMPLATES } from "@/data/posterTemplates";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await getMongoDb();
  const builtInFallback = POSTER_TEMPLATES.map((p) => ({ ...p, isBuiltIn: true }));

  if (!db) {
    return NextResponse.json({ posters: builtInFallback, dbConnected: false });
  }

  const docs = await db
    .collection("posters")
    .find({})
    .sort({ isBuiltIn: -1, created_at: 1 })
    .limit(100)
    .toArray();

  const posters = docs.map((d) => ({
    id: d._id.toString(),
    slug: String(d.slug || d._id.toString()),
    name: String(d.name || "Custom Poster"),
    useCase: String(d.useCase || "Custom Print Poster"),
    file: String(d.file || ""),
    qrBox: d.qrBox || { x: 22, y: 35, w: 56, h: 44 },
    recommendedTypes: Array.isArray(d.recommendedTypes) ? d.recommendedTypes : [],
    isBuiltIn: Boolean(d.isBuiltIn),
  }));

  return NextResponse.json({ posters, dbConnected: true });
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
  const name = typeof body?.name === "string" ? body.name.trim().slice(0, 80) : "";
  const useCase = typeof body?.useCase === "string" ? body.useCase.trim().slice(0, 80) : "Custom Print";
  const imageDataUrl = typeof body?.imageDataUrl === "string" ? body.imageDataUrl : "";
  const qrBox = body?.qrBox || { x: 22, y: 35, w: 56, h: 44 };
  const recommendedTypes = Array.isArray(body?.recommendedTypes) ? body.recommendedTypes : [];

  if (!name || !imageDataUrl) {
    return NextResponse.json({ error: "Name and image file are required." }, { status: 400 });
  }

  let fileUrl = imageDataUrl;

  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (privateKey && imageDataUrl.startsWith("data:image/")) {
    try {
      const base64Part = imageDataUrl.split(",")[1] || "";
      const uploadBody = new FormData();
      uploadBody.append("file", base64Part);
      uploadBody.append("fileName", `poster-${Date.now()}.webp`);
      uploadBody.append("useUniqueFileName", "true");
      const authHeader = "Basic " + Buffer.from(privateKey + ":").toString("base64");
      const ikRes = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
        method: "POST",
        headers: { Authorization: authHeader },
        body: uploadBody,
      });
      if (ikRes.ok) {
        const ikData = await ikRes.json();
        if (ikData.url) fileUrl = ikData.url;
      }
    } catch {
      // fallback to stored data URL
    }
  }

  const slug = `custom-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`;
  const doc = {
    slug,
    name,
    useCase,
    file: fileUrl,
    qrBox: {
      x: Number(qrBox.x) || 22,
      y: Number(qrBox.y) || 35,
      w: Number(qrBox.w) || 56,
      h: Number(qrBox.h) || 44,
    },
    recommendedTypes,
    isBuiltIn: false,
    created_at: new Date(),
  };

  const ins = await db.collection("posters").insertOne(doc);
  return NextResponse.json({
    ok: true,
    poster: { id: ins.insertedId.toString(), ...doc },
  });
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = await getMongoDb();
  if (!db) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id") || "";
  try {
    const query = ObjectId.isValid(id) ? { _id: new ObjectId(id) } : { slug: id };
    const doc = await db.collection("posters").findOne(query);
    if (doc?.slug) {
      await db
        .collection<{ _id: string; value: string[] }>("settings")
        .updateOne(
          { _id: "deleted_posters" },
          { $addToSet: { value: String(doc.slug) } },
          { upsert: true }
        );
    }
    await db.collection("posters").deleteOne(query);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid poster id" }, { status: 400 });
  }
}
