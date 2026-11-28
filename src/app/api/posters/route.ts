import { NextResponse } from "next/server";
import { POSTER_TEMPLATES, PosterTemplate } from "@/data/posterTemplates";
import { getMongoDb } from "@/lib/mongodb";

export async function GET() {
  const db = await getMongoDb();
  if (!db) {
    return NextResponse.json({ posters: POSTER_TEMPLATES });
  }

  try {
    const docs = await db
      .collection("posters")
      .find({})
      .sort({ isBuiltIn: -1, created_at: 1 })
      .limit(100)
      .toArray();

    if (docs.length === 0) {
      return NextResponse.json({ posters: POSTER_TEMPLATES });
    }

    const posters: PosterTemplate[] = docs.map((d) => ({
      id: String(d.slug || d._id.toString()),
      name: String(d.name || "Custom Poster"),
      useCase: String(d.useCase || "Custom Print Poster"),
      file: String(d.file || ""),
      qrBox: d.qrBox || { x: 22, y: 35, w: 56, h: 44 },
      recommendedTypes: Array.isArray(d.recommendedTypes) ? d.recommendedTypes : [],
    }));

    return NextResponse.json({ posters });
  } catch {
    return NextResponse.json({ posters: POSTER_TEMPLATES });
  }
}
