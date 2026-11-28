"use client";

import { useState, useRef, useEffect } from "react";
import { X, Camera, Upload, ShieldCheck, Copy, ExternalLink, Check, AlertCircle, ScanLine } from "lucide-react";

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentText: string;
  selfScanPassed: boolean;
  selfScanError: string | null;
}

function detectPayloadType(data: string): string {
  const s = data.trim();
  if (/^https?:\/\//i.test(s)) return "URL";
  if (/^upi:\/\/pay/i.test(s)) return "UPI Payment";
  if (/^WIFI:/i.test(s)) return "WiFi";
  if (/^BEGIN:VCARD/i.test(s)) return "vCard";
  if (/^BEGIN:VEVENT/i.test(s)) return "Calendar Event";
  if (/^mailto:/i.test(s)) return "Email";
  if (/^tel:/i.test(s)) return "Phone";
  if (/^SMSTO:/i.test(s)) return "SMS";
  return "Text";
}

export default function QRScannerModal({
  isOpen,
  onClose,
  currentText,
  selfScanPassed,
  selfScanError,
}: QRScannerModalProps) {
  const [mode, setMode] = useState<"camera" | "image" | "self">("camera");
  const [cameraActive, setCameraActive] = useState(false);
  const [scannedResult, setScannedResult] = useState<string | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const stopCamera = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    if (!isOpen) {
      stopCamera();
      setScannedResult(null);
      setScanError(null);
    }
    return () => stopCamera();
  }, [isOpen]);

  const startCamera = async () => {
    stopCamera();
    setScanError(null);
    setScannedResult(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
      });
      streamRef.current = stream;
      setCameraActive(true);

      const { default: jsQR } = await import("jsqr");
      const scanCanvas = document.createElement("canvas");
      const scanCtx = scanCanvas.getContext("2d");

      // Wait a tick for videoRef to mount
      setTimeout(async () => {
        if (!videoRef.current) return;
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});

        const tick = () => {
          if (!videoRef.current || !streamRef.current) return;
          if (videoRef.current.readyState === 4 && videoRef.current.videoWidth > 0) {
            scanCanvas.width = videoRef.current.videoWidth;
            scanCanvas.height = videoRef.current.videoHeight;
            if (scanCtx) {
              scanCtx.drawImage(videoRef.current, 0, 0);
              const img = scanCtx.getImageData(0, 0, scanCanvas.width, scanCanvas.height);
              const code = jsQR(img.data, scanCanvas.width, scanCanvas.height, {
                inversionAttempts: "attemptBoth",
              });
              if (code?.data) {
                setScannedResult(code.data);
                stopCamera();
                return;
              }
            }
          }
          rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      }, 60);
    } catch {
      setScanError("Camera access denied or unavailable. Try uploading a QR image instead.");
      setCameraActive(false);
    }
  };

  const handleImageScan = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScanError(null);
    setScannedResult(null);

    try {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.src = url;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Invalid image"));
      });
      const c = document.createElement("canvas");
      c.width = img.width;
      c.height = img.height;
      const ctx = c.getContext("2d");
      if (!ctx) throw new Error("Canvas unavailable");
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, c.width, c.height);
      const { default: jsQR } = await import("jsqr");
      const code = jsQR(imgData.data, c.width, c.height, { inversionAttempts: "attemptBoth" });
      URL.revokeObjectURL(url);
      if (code?.data) {
        setScannedResult(code.data);
      } else {
        setScanError("No readable QR code found in this image.");
      }
    } catch {
      setScanError("Could not read this image file.");
    }
  };

  const handleCopy = async (txt: string) => {
    try {
      await navigator.clipboard.writeText(txt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: "460px", padding: "24px" }}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close QR scanner">
          <X size={18} />
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: "var(--accent-tint)", color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ScanLine size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>
              QR Code Scanner &amp; Verifier
            </h3>
            <p style={{ fontSize: "12.5px", color: "var(--text-secondary)", margin: 0 }}>
              Test with your camera, upload an image, or inspect live decode
            </p>
          </div>
        </div>

        {/* Mode Tabs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "6px", margin: "16px 0", padding: "4px", borderRadius: "12px", background: "var(--bg-secondary)", border: "1px solid var(--border-subtle)" }}>
          {[
            { id: "camera" as const, label: "Camera", icon: <Camera size={14} /> },
            { id: "image" as const, label: "Image", icon: <Upload size={14} /> },
            { id: "self" as const, label: "Self-Test", icon: <ShieldCheck size={14} /> },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                if (t.id !== "camera") stopCamera();
                setMode(t.id);
                setScanError(null);
              }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
                padding: "8px 10px",
                borderRadius: "9px",
                border: "none",
                cursor: "pointer",
                fontSize: "12.5px",
                fontWeight: 600,
                background: mode === t.id ? "var(--accent-strong)" : "transparent",
                color: mode === t.id ? "#ffffff" : "var(--text-secondary)",
                transition: "all 150ms ease",
              }}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* CAMERA MODE */}
        {mode === "camera" && (
          <div>
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "4 / 3",
                borderRadius: "14px",
                overflow: "hidden",
                background: "#0B0B12",
                border: "1px solid var(--border-default)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <video
                ref={videoRef}
                muted
                playsInline
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: cameraActive ? "block" : "none",
                }}
              />
              {/* Scanner reticle overlay */}
              {cameraActive && (
                <div style={{ position: "absolute", width: "56%", aspectRatio: "1 / 1", pointerEvents: "none" }}>
                  <span style={{ position: "absolute", top: 0, left: 0, width: 22, height: 22, borderTop: "3.5px solid var(--accent)", borderLeft: "3.5px solid var(--accent)", borderRadius: "4px 0 0 0" }} />
                  <span style={{ position: "absolute", top: 0, right: 0, width: 22, height: 22, borderTop: "3.5px solid var(--accent)", borderRight: "3.5px solid var(--accent)", borderRadius: "0 4px 0 0" }} />
                  <span style={{ position: "absolute", bottom: 0, left: 0, width: 22, height: 22, borderBottom: "3.5px solid var(--accent)", borderLeft: "3.5px solid var(--accent)", borderRadius: "0 0 0 4px" }} />
                  <span style={{ position: "absolute", bottom: 0, right: 0, width: 22, height: 22, borderBottom: "3.5px solid var(--accent)", borderRight: "3.5px solid var(--accent)", borderRadius: "0 0 4px 0" }} />
                </div>
              )}
              {!cameraActive && (
                <div style={{ textAlign: "center", padding: "24px" }}>
                  <Camera size={36} style={{ color: "var(--accent)", margin: "0 auto 10px", opacity: 0.9 }} />
                  <p style={{ fontSize: "13px", color: "#A6A6B3", marginBottom: "14px" }}>
                    Point your camera at any QR code to decode it live.
                  </p>
                  <button type="button" className="btn btn-primary btn-sm" onClick={startCamera}>
                    <Camera size={14} />
                    <span>Enable Camera</span>
                  </button>
                </div>
              )}
            </div>
            {cameraActive && (
              <div style={{ marginTop: "10px", display: "flex", justifyContent: "flex-end" }}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={stopCamera}>
                  Stop Camera
                </button>
              </div>
            )}
          </div>
        )}

        {/* IMAGE UPLOAD MODE */}
        {mode === "image" && (
          <div
            onClick={() => fileInputRef.current?.click()}
            style={{
              padding: "32px 20px",
              borderRadius: "14px",
              border: "1.5px dashed var(--border-strong)",
              background: "var(--bg-secondary)",
              textAlign: "center",
              cursor: "pointer",
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageScan}
              style={{ display: "none" }}
            />
            <Upload size={32} style={{ color: "var(--accent)", margin: "0 auto 10px" }} />
            <p style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>
              Choose a QR Image to Scan
            </p>
            <p style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>
              Supports PNG, JPG, or WebP posters and screenshots
            </p>
          </div>
        )}

        {/* SELF-TEST MODE */}
        {mode === "self" && (
          <div style={{ padding: "16px", borderRadius: "14px", border: "1px solid var(--border-default)", background: "var(--bg-secondary)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              {selfScanPassed ? (
                <Check size={18} style={{ color: "var(--success)" }} />
              ) : (
                <AlertCircle size={18} style={{ color: "var(--error)" }} />
              )}
              <strong style={{ fontSize: "14px", color: selfScanPassed ? "var(--success)" : "var(--error)" }}>
                {selfScanPassed ? "Canvas Self-Decode Passed" : "Canvas Self-Decode Failed"}
              </strong>
            </div>
            <p style={{ fontSize: "13px", color: "var(--text-secondary)", wordBreak: "break-all", lineHeight: 1.55 }}>
              {selfScanPassed
                ? `Your live QR design decodes cleanly to: ${currentText}`
                : selfScanError || "Try stronger contrast or a simpler module pattern."}
            </p>
          </div>
        )}

        {/* Error Box */}
        {scanError && (
          <div style={{ marginTop: "12px", padding: "10px 12px", borderRadius: "10px", background: "rgba(248, 113, 113, 0.12)", color: "var(--error)", fontSize: "12.5px", fontWeight: 600 }}>
            {scanError}
          </div>
        )}

        {/* Decoded Result Card */}
        {scannedResult && (
          <div style={{ marginTop: "14px", padding: "14px", borderRadius: "12px", background: "var(--bg-secondary)", border: "1px solid var(--accent)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
              <span className="pro-chip" style={{ fontSize: "10px" }}>
                {detectPayloadType(scannedResult)}
              </span>
              <div style={{ display: "flex", gap: "6px" }}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleCopy(scannedResult)}>
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
                {/^https?:\/\//i.test(scannedResult) && (
                  <a
                    href={scannedResult}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <ExternalLink size={13} />
                    <span>Open</span>
                  </a>
                )}
              </div>
            </div>
            <p style={{ fontSize: "13px", color: "var(--text-primary)", wordBreak: "break-all", fontFamily: "var(--font-mono)" }}>
              {scannedResult}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
