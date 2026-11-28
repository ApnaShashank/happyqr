import { NextResponse } from "next/server";
import {
  ANON_COOKIE_NAME,
  getAnonIdFromCookies,
  getSessionFromRequestCookies,
} from "@/lib/auth";
import { checkFeatureLimit } from "@/lib/limits";
import { getMongoDb } from "@/lib/mongodb";

export async function POST(req: Request) {
  try {
    const session = await getSessionFromRequestCookies();
    const { anonId, isNew } = await getAnonIdFromCookies();

    const limitCheck = await checkFeatureLimit({
      userId: session?.userId || null,
      anonId,
      feature: "uploads",
    });

    if (!limitCheck.allowed) {
      return NextResponse.json(
        { error: limitCheck.reason || "Upload limit reached." },
        { status: 429 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    if (!privateKey) {
      return NextResponse.json({ error: "ImageKit private key not configured" }, { status: 500 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64File = buffer.toString("base64");

    const uploadBody = new FormData();
    uploadBody.append("file", base64File);
    uploadBody.append("fileName", file.name);
    uploadBody.append("useUniqueFileName", "true");

    const authHeader = "Basic " + Buffer.from(privateKey + ":").toString("base64");

    const response = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
      method: "POST",
      headers: {
        Authorization: authHeader,
      },
      body: uploadBody,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("ImageKit upload failure:", errorText);
      return NextResponse.json(
        { error: `ImageKit upload failed: ${errorText}` },
        { status: response.status }
      );
    }

    const data = await response.json();

    const db = await getMongoDb();
    if (db) {
      await db.collection("events").insertOne({
        user_id: session?.userId || null,
        anon_id: anonId,
        type: "upload_file",
        qr_type: null,
        meta: { fileName: file.name, size: file.size },
        created_at: new Date(),
      });
    }

    const res = NextResponse.json({ url: data.url });
    if (isNew) {
      res.cookies.set(ANON_COOKIE_NAME, anonId, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 365,
      });
    }
    return res;
  } catch (error: unknown) {
    console.error("Upload API error:", error);
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
