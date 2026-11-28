import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { randomUUID } from "crypto";

export const SESSION_COOKIE_NAME = "happyqr_session";
export const ADMIN_COOKIE_NAME = "happyqr_admin_session";
export const ANON_COOKIE_NAME = "happyqr_anon_id";

function getSecretKey(): Uint8Array {
  const secret =
    process.env.ADMIN_PANEL_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    "happyqr-dev-fallback-secret-change-in-prod";
  return new TextEncoder().encode(secret);
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export interface SessionPayload {
  userId: string;
  email: string;
  plan: "free" | "pro";
}

export async function signSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(getSecretKey());
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (typeof payload.userId === "string" && typeof payload.email === "string") {
      return {
        userId: payload.userId,
        email: payload.email,
        plan: payload.plan === "pro" ? "pro" : "free",
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function signAdminToken(): Promise<string> {
  return new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(getSecretKey());
}

export async function verifyAdminToken(token: string): Promise<boolean> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return payload.role === "admin";
  } catch {
    return false;
  }
}

export async function getSessionFromRequestCookies(): Promise<SessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;
    return await verifySessionToken(token);
  } catch {
    return null;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) return false;
    return await verifyAdminToken(token);
  } catch {
    return false;
  }
}

export async function getAnonIdFromCookies(): Promise<{ anonId: string; isNew: boolean }> {
  try {
    const cookieStore = await cookies();
    const existing = cookieStore.get(ANON_COOKIE_NAME)?.value;
    if (existing && existing.length >= 8) {
      return { anonId: existing, isNew: false };
    }
  } catch {
    // ignore
  }
  return { anonId: randomUUID(), isNew: true };
}
