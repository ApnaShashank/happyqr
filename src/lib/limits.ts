import { getSupabaseAdmin } from "./supabase";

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
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return { limits: null, features: DEFAULT_FEATURES, dbConnected: false };
  }

  try {
    const { data, error } = await supabase
      .from("settings")
      .select("key, value")
      .in("key", ["limits", "features"]);

    if (error) {
      console.error("[HappyQR] Failed to read settings:", error.message);
      return { limits: null, features: DEFAULT_FEATURES, dbConnected: false };
    }

    let limits: LimitsConfig = DEFAULT_LIMITS;
    let features: FeaturesConfig = DEFAULT_FEATURES;

    for (const row of data || []) {
      if (row.key === "limits" && row.value) {
        limits = {
          anon: { ...DEFAULT_LIMITS.anon, ...(row.value.anon || {}) },
          free: { ...DEFAULT_LIMITS.free, ...(row.value.free || {}) },
          pro: { ...DEFAULT_LIMITS.pro, ...(row.value.pro || {}) },
        };
      } else if (row.key === "features" && row.value) {
        features = { ...DEFAULT_FEATURES, ...row.value };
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
  const supabase = getSupabaseAdmin();

  // If DB is not configured yet, allow graceful fallback with default limits
  if (!supabase) {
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

  // Feature flags check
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
    const { data: userRow, error: userError } = await supabase
      .from("users")
      .select("plan, is_blocked")
      .eq("id", userId)
      .single();

    if (userError || !userRow) {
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
      reason: tier === "anon"
        ? "Sign in with a free account to unlock this feature."
        : "This feature is not available on your current plan.",
    };
  }

  const eventType = FEATURE_TO_EVENT_TYPE[feature];
  let query = supabase
    .from("events")
    .select("*", { count: "exact", head: true })
    .eq("type", eventType);

  if (userId) {
    query = query.eq("user_id", userId);
  } else if (anonId) {
    query = query.eq("anon_id", anonId).is("user_id", null);
  } else {
    return { allowed: true, used: 0, limit, tier };
  }

  // Anon single is lifetime; all other limits are per-day (UTC midnight)
  if (!(tier === "anon" && feature === "single")) {
    const todayStart = new Date();
    todayStart.setUTCHours(0, 0, 0, 0);
    query = query.gte("created_at", todayStart.toISOString());
  }

  const { count, error: countErr } = await query;
  if (countErr) {
    console.error("[HappyQR] Count error:", countErr.message);
    return { allowed: true, used: 0, limit, tier };
  }

  const used = count || 0;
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
}
