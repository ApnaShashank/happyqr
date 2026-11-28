import { NextResponse } from "next/server";
import {
  ANON_COOKIE_NAME,
  getAnonIdFromCookies,
  getSessionFromRequestCookies,
} from "@/lib/auth";
import { checkFeatureLimit, FeatureKey } from "@/lib/limits";

const VALID_FEATURES = new Set<FeatureKey>(["single", "bulk", "poster", "uploads"]);

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const feature = body?.feature as FeatureKey;
    if (!feature || !VALID_FEATURES.has(feature)) {
      return NextResponse.json({ error: "Invalid feature" }, { status: 400 });
    }

    const session = await getSessionFromRequestCookies();
    const { anonId, isNew } = await getAnonIdFromCookies();

    const result = await checkFeatureLimit({
      userId: session?.userId || null,
      anonId,
      feature,
    });

    const res = NextResponse.json(result);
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
    console.error("[HappyQR /api/check-limit Error]:", err);
    return NextResponse.json(
      { allowed: true, used: 0, limit: 10, tier: "anon" },
      { status: 200 }
    );
  }
}
