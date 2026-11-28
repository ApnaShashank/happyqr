"use client";

import Link from "next/link";
import { Shield } from "lucide-react";

export default function AdminPanel() {
  return (
    <div className="card" style={{ padding: "32px", textAlign: "center", maxWidth: "480px", margin: "40px auto" }}>
      <Shield size={32} style={{ color: "var(--accent)", margin: "0 auto 12px" }} />
      <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Admin Console Moved</h2>
      <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "20px" }}>
        The database-backed Admin Console is hosted at <code>/admin</code>.
      </p>
      <Link href="/admin" className="btn btn-primary">
        Open /admin
      </Link>
    </div>
  );
}
