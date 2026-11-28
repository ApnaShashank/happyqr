import { NextResponse } from "next/server";
import {
  ANON_COOKIE_NAME,
  getAnonIdFromCookies,
  getSessionFromRequestCookies,
} from "@/lib/auth";
import { checkFeatureLimit } from "@/lib/limits";

const API_KEYS = [
  process.env.HF_API_KEY_1 || "",
  process.env.HF_API_KEY_2 || "",
  process.env.HF_API_KEY_3 || "",
  process.env.HF_API_KEY_4 || "",
  process.env.HF_API_KEY_5 || "",
].filter(Boolean);

let keyIndex = 0;

function getNextKey() {
  if (API_KEYS.length === 0) return "";
  const key = API_KEYS[keyIndex % API_KEYS.length];
  keyIndex++;
  return key;
}

export async function POST(req: Request) {
  try {
    const session = await getSessionFromRequestCookies();
    const { anonId, isNew } = await getAnonIdFromCookies();

    const limitCheck = await checkFeatureLimit({
      userId: session?.userId || null,
      anonId,
      feature: "poster",
    });

    if (!limitCheck.allowed) {
      return NextResponse.json(
        { error: limitCheck.reason || "Poster Art limit reached." },
        { status: 429 }
      );
    }

    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const maxRetries = 3;
    let lastError = "";

    for (let attempt = 0; attempt < maxRetries; attempt++) {
      const apiKey = getNextKey();
      try {
        const response = await fetch(
          "https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-schnell",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              inputs: prompt,
              parameters: {
                width: 1024,
                height: 1024,
              },
            }),
          }
        );

        if (response.ok) {
          const arrayBuffer = await response.arrayBuffer();
          const base64 = Buffer.from(arrayBuffer).toString("base64");
          const res = NextResponse.json({ image: `data:image/jpeg;base64,${base64}` });
          if (isNew) {
            res.cookies.set(ANON_COOKIE_NAME, anonId, {
              httpOnly: true,
              sameSite: "lax",
              path: "/",
              maxAge: 60 * 60 * 24 * 365,
            });
          }
          return res;
        }

        const errText = await response.text();
        console.error(`Attempt ${attempt + 1} failed with status ${response.status}:`, errText);
        lastError = `Status ${response.status}: ${errText}`;
      } catch (err: unknown) {
        console.error(`Attempt ${attempt + 1} request error:`, err);
        lastError = err instanceof Error ? err.message : "Request failed";
      }
    }

    return NextResponse.json(
      { error: `Failed to generate image after retries. Last error: ${lastError}` },
      { status: 500 }
    );
  } catch (err: unknown) {
    console.error("API handler error:", err);
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
