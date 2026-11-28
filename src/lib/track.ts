export type TrackEventType =
  | "page_view"
  | "generate_single"
  | "generate_bulk"
  | "generate_poster"
  | "download_png"
  | "download_svg"
  | "download_pdf"
  | "upload_file"
  | "signup"
  | "login";

/**
 * Fire-and-forget analytics event helper.
 * Never throws or blocks QR generation if the network or DB fails.
 */
export function track(
  type: TrackEventType,
  qrType?: string | null,
  meta?: Record<string, unknown>
): void {
  if (typeof window === "undefined") return;
  try {
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type,
        qr_type: qrType || null,
        meta: meta || {},
      }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Never break UI
  }
}
