"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { LogoMark } from "@/components/Navbar";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (email: string, plan?: "free" | "pro") => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg("");
    setEmail("");
    setPassword("");
    setName("");
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!email || !password || (!isLoginTab && !name.trim())) {
      setErrorMsg("Please fill all required fields.");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      const endpoint = isLoginTab ? "/api/auth/login" : "/api/auth/signup";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
          name: isLoginTab ? undefined : name.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Authentication failed.");
        setLoading(false);
        return;
      }

      setLoading(false);
      onLoginSuccess(data.user.email, data.user.plan === "pro" ? "pro" : "free");
      onClose();
    } catch {
      setErrorMsg("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", marginBottom: "16px" }}>
          <LogoMark size={28} />
          <span style={{ fontSize: "19px", fontWeight: "800", letterSpacing: "-0.5px", color: "var(--text-primary)" }}>
            Happy<span style={{ color: "var(--accent)" }}>QR</span>
          </span>
        </div>
        <h2 className="modal-title">{isLoginTab ? "Welcome Back" : "Create Free Account"}</h2>
        <p className="modal-desc">
          {isLoginTab
            ? "Sign in for higher daily QR generation, bulk & poster limits"
            : "Unlock extended daily QR generation & file uploads"}
        </p>

        {errorMsg && (
          <div
            style={{
              background: "rgba(248, 113, 113, 0.12)",
              border: "1px solid rgba(248, 113, 113, 0.3)",
              color: "var(--error)",
              padding: "10px 14px",
              borderRadius: "var(--radius-md)",
              fontSize: "13px",
              fontWeight: 600,
              marginTop: "12px",
              textAlign: "center",
              lineHeight: "1.4",
            }}
          >
            {errorMsg}
          </div>
        )}

        <div className="auth-tabs" style={{ marginTop: "16px" }}>
          <button
            type="button"
            className={`auth-tab ${isLoginTab ? "active" : ""}`}
            onClick={() => {
              setIsLoginTab(true);
              setErrorMsg("");
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={`auth-tab ${!isLoginTab ? "active" : ""}`}
            onClick={() => {
              setIsLoginTab(false);
              setErrorMsg("");
            }}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {!isLoginTab && (
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="auth-name">Name</label>
              <input
                id="auth-name"
                type="text"
                className="form-input"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              type="email"
              className="form-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label" htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%", marginTop: "6px" }}
            disabled={loading}
          >
            {loading ? "Please wait…" : isLoginTab ? "Sign In" : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}
