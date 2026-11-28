"use client";

import { useState } from "react";
import PageShell from "@/components/PageShell";
import { Mail, Send, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not send message.");
      } else {
        setSent(true);
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageShell>
      <div style={{ maxWidth: "640px", margin: "0 auto", paddingBottom: "48px" }}>
        <div className="hero" style={{ padding: "24px 0 28px" }}>
          <div className="hero-eyebrow">
            <Mail size={12} /> Get in Touch
          </div>
          <h1 className="hero-title" style={{ marginBottom: "12px" }}>
            Contact <span style={{ color: "var(--accent)" }}>HappyQR</span>
          </h1>
          <p className="hero-subtitle">
            Questions about Pro plans, bulk printing, or bug reports? Send us a message below or email{" "}
            <strong style={{ color: "var(--text-primary)" }}>support@happyqr.io</strong>.
          </p>
        </div>

        <div className="card" style={{ padding: "28px" }}>
          {sent ? (
            <div style={{ textAlign: "center", padding: "24px 0" }}>
              <CheckCircle2 size={40} style={{ color: "var(--success)", margin: "0 auto 12px" }} />
              <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px", color: "var(--text-primary)" }}>
                Message Received
              </h2>
              <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "20px" }}>
                Thank you for reaching out. Our team will review your message shortly.
              </p>
              <button className="btn btn-secondary" onClick={() => setSent(false)}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {error && (
                <div style={{ padding: "10px 14px", borderRadius: "var(--radius-md)", background: "rgba(248,113,113,0.12)", color: "var(--error)", fontSize: "13px", fontWeight: 600 }}>
                  {error}
                </div>
              )}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-input"
                  placeholder="Aarav Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="contact-msg">Message</label>
                <textarea
                  id="contact-msg"
                  className="form-textarea"
                  rows={5}
                  placeholder="Tell us how we can help..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  minLength={5}
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                <Send size={15} />
                <span>{loading ? "Sending…" : "Send Message"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </PageShell>
  );
}
