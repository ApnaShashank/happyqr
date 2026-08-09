"use client";

import { QRHistoryEntry } from "@/types";
import { Toast } from "@/hooks/useToast";
import { ActiveTab } from "@/app/page";
import { Clock, Copy, X } from "lucide-react";

interface HistoryPanelProps {
  history: QRHistoryEntry[];
  onClear: () => void;
  onRemove: (id: string) => void;
  showToast: (message: string, type?: Toast["type"]) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function HistoryPanel({
  history,
  onClear,
  onRemove,
  showToast,
  setActiveTab,
}: HistoryPanelProps) {
  const handleDownload = (entry: QRHistoryEntry) => {
    if (!entry.dataUrl) return;
    const a = document.createElement("a");
    a.href = entry.dataUrl;
    const safeContent = entry.content.replace(/[^a-zA-Z0-9]/g, "_").slice(0, 20);
    a.download = `happyqr-${safeContent}-${Date.now()}.png`;
    a.click();
    showToast("Downloaded from history!", "success");
  };

  const handleCopy = async (entry: QRHistoryEntry) => {
    if (!entry.dataUrl) return;
    try {
      const res = await fetch(entry.dataUrl);
      const blob = await res.blob();
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      showToast("Copied QR to clipboard!", "success");
    } catch {
      showToast("Failed to copy image.", "error");
    }
  };

  return (
    <div className="card fade-in" style={{ maxWidth: "800px", margin: "0 auto" }}>
      <div className="card-header">
        <div>
          <div className="card-title">Generation History</div>
          <div className="card-subtitle">Your recently created QR codes (stored locally)</div>
        </div>
        {history.length > 0 && (
          <button
            className="btn btn-danger btn-sm"
            onClick={() => {
              onClear();
              showToast("History cleared!", "info");
            }}
          >
            Clear All
          </button>
        )}
      </div>
      <div className="card-body">
        {history.length === 0 ? (
          <div className="qr-empty-state" style={{ padding: "48px 24px" }}>
            <Clock
              className="qr-empty-icon"
              style={{ width: 48, height: 48 }}
            />
            <p className="qr-empty-text" style={{ maxWidth: "260px" }}>
              No QR codes in your history yet. Start by generating one!
            </p>
            <button
              className="btn btn-primary"
              style={{ marginTop: 12 }}
              onClick={() => setActiveTab("generate")}
            >
              Create QR Now
            </button>
          </div>
        ) : (
          <div className="history-list">
            {history.map((entry) => (
              <div key={entry.id} className="history-item" style={{ flexWrap: "wrap" }}>
                <div className="history-qr-thumb">
                  {entry.dataUrl ? (
                    <img src={entry.dataUrl} alt={`QR code for ${entry.content}`} />
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        background: "var(--border-subtle)",
                      }}
                    />
                  )}
                </div>

                <div className="history-meta" style={{ flex: 1 }}>
                  <div className="history-text">
                    {entry.label ? `${entry.label} (${entry.content})` : entry.content}
                  </div>
                  <div className="history-time">
                    {new Date(entry.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}{" "}
                    · {new Date(entry.createdAt).toLocaleDateString()}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                  <span
                    className={`history-type-badge ${
                      entry.type === "url"
                        ? "badge-url"
                        : entry.type === "bulk"
                        ? "badge-bulk"
                        : "badge-text"
                    }`}
                  >
                    {entry.type}
                  </span>

                  <button
                    className="copy"
                    onClick={() => handleCopy(entry)}
                  >
                    <span data-text-end="Copied!" data-text-initial="Copy QR" className="tooltip"></span>
                    <span>
                      <svg xmlSpace="preserve" viewBox="0 0 6.35 6.35" y="0" x="0" height="20" width="20" version="1.1" xmlns="http://www.w3.org/2000/svg" className="clipboard">
                        <g>
                          <path fill="currentColor" d="M2.43.265c-.3 0-.548.236-.573.53h-.328a.74.74 0 0 0-.735.734v3.822a.74.74 0 0 0 .735.734H4.82a.74.74 0 0 0 .735-.734V1.529a.74.74 0 0 0-.735-.735h-.328a.58.58 0 0 0-.573-.53zm0 .529h1.49c.032 0 .049.017.049.049v.431c0 .032-.017.049-.049.049H2.43c-.032 0-.05-.017-.05-.049V.843c0-.032.018-.05.05-.05zm-.901.53h.328c.026.292.274.528.573.528h1.49a.58.58 0 0 0 .573-.529h.328a.2.2 0 0 1 .206.206v3.822a.2.2 0 0 1-.206.205H1.53a.2.2 0 0 1-.206-.205V1.529a.2.2 0 0 1 .206-.206z"></path>
                        </g>
                      </svg>
                      <svg xmlSpace="preserve" viewBox="0 0 24 24" y="0" x="0" height="18" width="18" version="1.1" xmlns="http://www.w3.org/2000/svg" className="checkmark">
                        <g>
                          <path fill="currentColor" d="M9.707 19.121a.997.997 0 0 1-1.414 0l-5.646-5.647a1.5 1.5 0 0 1 0-2.121l.707-.707a1.5 1.5 0 0 1 2.121 0L9 14.171l9.525-9.525a1.5 1.5 0 0 1 2.121 0l.707.707a1.5 1.5 0 0 1 0 2.121z"></path>
                        </g>
                      </svg>
                    </span>
                  </button>

                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleDownload(entry)}
                    style={{ padding: "0 10px" }}
                  >
                    Download
                  </button>

                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      onRemove(entry.id);
                      showToast("Item removed.", "info");
                    }}
                    style={{ padding: "0 8px", color: "var(--accent-red)" }}
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
