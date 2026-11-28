import { ObjectId } from "mongodb";
import { getMongoDb } from "./mongodb";

export type FeatureKey = "single" | "bulk" | "poster" | "uploads";
export type TierKey = "anon" | "free" | "pro";

export interface TierLimits {
  single: number;
  bulk: number;
  poster: number;
  uploads: number;
}

export interface LimitsConfig {
  anon: TierLimits;
  free: TierLimits;
  pro: TierLimits;
}

export interface FeaturesConfig {
  bulk_enabled: boolean;
  poster_enabled: boolean;
  uploads_enabled: boolean;
  signups_enabled: boolean;
}

export const DEFAULT_LIMITS: LimitsConfig = {
  anon: { single: 3, bulk: 0, poster: 0, uploads: 0 },
  free: { single: 10, bulk: 5, poster: 2, uploads: 3 },
  pro: { single: 100, bulk: 100, poster: 10, uploads: 25 },
};

export const DEFAULT_FEATURES: FeaturesConfig = {
  bulk_enabled: true,
  poster_enabled: true,
  uploads_enabled: true,
  signups_enabled: true,
};

export async function getAppSettings(): Promise<{
  limits: LimitsConfig | null;
  features: FeaturesConfig;
  dbConnected: boolean;
}> {
  const db = await getMongoDb();
  if (!db) {
    return { limits: null, features: DEFAULT_FEATURES, dbConnected: false };
  }

  try {
    const docs = await db
      .collection<{ _id: string; value: Record<string, unknown> }>("settings")
      .find({ _id: { $in: ["limits", "features"] } })
      .toArray();

    let limits: LimitsConfig = DEFAULT_LIMITS;
    let features: FeaturesConfig = DEFAULT_FEATURES;

    for (const doc of docs) {
      if (doc._id === "limits" && doc.value) {
        const val = doc.value as Partial<LimitsConfig>;
        limits = {
          anon: { ...DEFAULT_LIMITS.anon, ...(val.anon || {}) },
          free: { ...DEFAULT_LIMITS.free, ...(val.free || {}) },
          pro: { ...DEFAULT_LIMITS.pro, ...(val.pro || {}) },
        };
      } else if (doc._id === "features" && doc.value) {
        features = { ...DEFAULT_FEATURES, ...(doc.value as Partial<FeaturesConfig>) };
      }
    }

    return { limits, features, dbConnected: true };
  } catch (err) {
    console.error("[HappyQR] Settings fetch exception:", err);
    return { limits: null, features: DEFAULT_FEATURES, dbConnected: false };
  }
}

const FEATURE_TO_EVENT_TYPE: Record<FeatureKey, string> = {
  single: "generate_single",
  bulk: "generate_bulk",
  poster: "generate_poster",
  uploads: "upload_file",
};

export async function checkFeatureLimit(params: {
  userId?: string | null;
  anonId?: string | null;
  feature: FeatureKey;
}): Promise<{
  allowed: boolean;
  used: number;
  limit: number;
  reason?: string;
  tier: TierKey;
}> {
  const { userId, anonId, feature } = params;
  const db = await getMongoDb();

  if (!db) {
    const tier: TierKey = userId ? "free" : "anon";
    const limit = DEFAULT_LIMITS[tier][feature];
    return {
      allowed: limit > 0,
      used: 0,
      limit,
      tier,
      reason: limit === 0 ? "Sign in required to use this feature." : undefined,
    };
  }

  const { limits, features } = await getAppSettings();
  const effectiveLimits = limits || DEFAULT_LIMITS;

  if (feature === "bulk" && !features.bulk_enabled) {
    return { allowed: false, used: 0, limit: 0, tier: "anon", reason: "Bulk generation is currently disabled by admin." };
  }
  if (feature === "poster" && !features.poster_enabled) {
    return { allowed: false, used: 0, limit: 0, tier: "anon", reason: "Poster Art is currently disabled by admin." };
  }
  if (feature === "uploads" && !features.uploads_enabled) {
    return { allowed: false, used: 0, limit: 0, tier: "anon", reason: "File uploads are currently disabled by admin." };
  }

  let tier: TierKey = "anon";

  if (userId) {
    let userRow = null;
    try {
      userRow = await db.collection("users").findOne(
        { _id: new ObjectId(userId) },
        { projection: { plan: 1, is_blocked: 1 } }
      );
    } catch {
      userRow = null;
    }

    if (!userRow) {
      return { allowed: false, used: 0, limit: 0, tier: "free", reason: "User account not found." };
    }

    if (userRow.is_blocked) {
      return { allowed: false, used: 0, limit: 0, tier: "free", reason: "Your account has been suspended." };
    }

    tier = userRow.plan === "pro" ? "pro" : "free";
  }

  const limit = effectiveLimits[tier][feature];
  if (limit <= 0) {
    return {
      allowed: false,
      used: 0,
      limit: 0,
      tier,
      reason:
        tier === "anon"
          ? "Sign in with a free account to unlock this feature."
          : "This feature is not available on your current plan.",
    };
  }

  const eventType = FEATURE_TO_EVENT_TYPE[feature];
  const filter: Record<string, unknown> = { type: eventType };

  if (userId) {
    filter.user_id = userId;
  } else if (anonId) {
    filter.anon_id = anonId;
    filter.user_id = null;
  } else {
    return { allowed: true, used: 0, limit, tier };
  }

  if (!(tier === "anon" && feature === "single")) {
    const todayStart = new Date();
    todayStart.setUTCHours(0, 0, 0, 0);
    filter.created_at = { $gte: todayStart };
  }

  try {
    const used = await db.collection("events").countDocuments(filter);
    const allowed = used < limit;
    return {
      allowed,
      used,
      limit,
      tier,
      reason: allowed
        ? undefined
        : tier === "anon"
          ? `Guest limit reached (${used}/${limit}). Sign in for higher daily limits!`
          : `Daily limit reached (${used}/${limit}) for your ${tier.toUpperCase()} plan.`,
    };
  } catch (err) {
    console.error("[HappyQR] Count error:", err);
    return { allowed: true, used: 0, limit, tier };
  }
}
