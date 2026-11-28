"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Shield,
  BarChart3,
  Users,
  Sliders,
  ListChecks,
  Mail,
  Lock,
  LogOut,
  RefreshCw,
  Check,
  Ban,
  Unlock,
  QrCode,
  Download,
  Upload,
  UserPlus,
  Activity,
  Image as ImageIcon,
  Trash2,
} from "lucide-react";
import { LogoMark } from "@/components/Navbar";

interface OverviewData {
  range: string;
  totals: {
    qrsGenerated: number;
    downloads: number;
    uploads: number;
    signups: number;
    activeUsers: number;
    activeGuests: number;
  };
  byFeature: Record<string, number>;
  perDaySeries: { date: string; count: number }[];
  topQrTypes: { qrType: string; count: number }[];
}

interface AdminUser {
  id: string;
  email: string;
  name: string | null;
  plan: "free" | "pro";
  is_blocked: boolean;
  created_at: string;
  last_active_at: string;
  usageToday: number;
  usageAllTime: number;
}

interface LimitsData {
  anon: { single: number; bulk: number; poster: number; uploads: number };
  free: { single: number; bulk: number; poster: number; uploads: number };
  pro: { single: number; bulk: number; poster: number; uploads: number };
}

interface FeaturesData {
  bulk_enabled: boolean;
  poster_enabled: boolean;
  uploads_enabled: boolean;
  signups_enabled: boolean;
}

interface LogEntry {
  id: string;
  user_id: string | null;
  anon_id: string | null;
  type: string;
  qr_type: string | null;
  meta: Record<string, unknown>;
  created_at: string;
}

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

interface AdminPoster {
  id: string;
  name: string;
  useCase: string;
  file: string;
  qrBox: { x: number; y: number; w: number; h: number };
  recommendedTypes: string[];
  isBuiltIn?: boolean;
}

type AdminTab = "overview" | "users" | "settings" | "posters" | "logs" | "messages";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [secretInput, setSecretInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<AdminTab>("overview");
  const [range, setRange] = useState<"today" | "7d" | "30d">("7d");
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [limits, setLimits] = useState<LimitsData | null>(null);
  const [features, setFeatures] = useState<FeaturesData | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [logFilter, setLogFilter] = useState("all");
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [posters, setPosters] = useState<AdminPoster[]>([]);
  const [newPosterName, setNewPosterName] = useState("");
  const [newPosterUseCase, setNewPosterUseCase] = useState("");
  const [newPosterRecType, setNewPosterRecType] = useState("upi");
  const [newPosterImg, setNewPosterImg] = useState<string | null>(null);
  const [newQrBox, setNewQrBox] = useState({ x: 22, y: 35, w: 56, h: 44 });
  const [uploadingPoster, setUploadingPoster] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [dataError, setDataError] = useState<string | null>(null);
  const [dbConnected, setDbConnected] = useState<boolean>(true);
  const [savingSettings, setSavingSettings] = useState(false);
  const [loadingData, setLoadingData] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", localStorage.getItem("happyqr_theme") || "dark");
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((d) => setAuthenticated(Boolean(d.authenticated)))
      .catch(() => setAuthenticated(false));
  }, []);

  const loadTabData = useCallback(async () => {
    if (!authenticated) return;
    setLoadingData(true);
    setDataError(null);
    try {
      if (tab === "overview") {
        const res = await fetch(`/api/admin/overview?range=${range}`);
        const data = await res.json();
        if (!res.ok) setDataError(data.error || "Failed to load overview.");
        else setOverview(data);
      } else if (tab === "users") {
        const res = await fetch("/api/admin/users");
        const data = await res.json();
        if (!res.ok) setDataError(data.error || "Failed to load users.");
        else setUsers(data.users || []);
      } else if (tab === "settings") {
        const res = await fetch("/api/admin/settings");
        const data = await res.json();
        if (!res.ok) {
          setDataError(data.error || "Failed to load settings.");
        } else {
          setDbConnected(Boolean(data.dbConnected));
          setLimits(data.limits);
          setFeatures(data.features);
          if (!data.dbConnected) {
            setDataError("MongoDB is not connected. Add MONGODB_URI to .env.local or Vercel to manage live settings.");
          }
        }
      } else if (tab === "logs") {
        const res = await fetch(`/api/admin/logs?limit=100&type=${logFilter}`);
        const data = await res.json();
        if (!res.ok) setDataError(data.error || "Failed to load logs.");
        else setLogs(data.logs || []);
      } else if (tab === "messages") {
        const res = await fetch("/api/admin/messages");
        const data = await res.json();
        if (!res.ok) setDataError(data.error || "Failed to load messages.");
        else setMessages(data.messages || []);
      } else if (tab === "posters") {
        const res = await fetch("/api/admin/posters");
        const data = await res.json();
        if (!res.ok) setDataError(data.error || "Failed to load posters.");
        else setPosters(data.posters || []);
      }
    } catch {
      setDataError("Network error while fetching admin data.");
    } finally {
      setLoadingData(false);
    }
  }, [authenticated, tab, range, logFilter]);

  useEffect(() => {
    loadTabData();
  }, [loadTabData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret: secretInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Invalid admin secret");
      } else {
        setAuthenticated(true);
        setSecretInput("");
      }
    } catch {
      setAuthError("Network error");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleAdminLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const handlePlanChange = async (userId: string, plan: "free" | "pro") => {
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, action: "set_plan", plan }),
    });
    if (res.ok) {
      setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, plan } : u)));
      setStatusMsg(`Updated user plan to ${plan.toUpperCase()}`);
      setTimeout(() => setStatusMsg(null), 3000);
    }
  };

  const handleToggleBlock = async (userId: string, currentlyBlocked: boolean) => {
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, action: "toggle_block", is_blocked: !currentlyBlocked }),
    });
    if (res.ok) {
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, is_blocked: !currentlyBlocked } : u))
      );
      setStatusMsg(!currentlyBlocked ? "User blocked" : "User unblocked");
      setTimeout(() => setStatusMsg(null), 3000);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!limits || !features) return;
    setSavingSettings(true);
    setDataError(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ limits, features }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatusMsg("Settings saved to MongoDB and active immediately.");
        setTimeout(() => setStatusMsg(null), 3500);
        await loadTabData();
      } else {
        setDataError(data.error || "Failed to save settings.");
      }
    } catch {
      setDataError("Network error while saving settings.");
    } finally {
      setSavingSettings(false);
    }
  };

  if (authenticated === null) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div className="spinner" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
        <div className="card" style={{ maxWidth: "400px", width: "100%", padding: "32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
            <LogoMark size={28} />
            <span style={{ fontWeight: 800, fontSize: "18px", color: "var(--text-primary)" }}>
              Happy<span style={{ color: "var(--accent)" }}>QR</span> Admin
            </span>
          </div>
          <h1 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px", color: "var(--text-primary)" }}>
            Admin Authentication
          </h1>
          <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "20px" }}>
            Enter your server <code>ADMIN_PANEL_SECRET</code> to access usage metrics, user plans, and live limits.
          </p>
          {authError && (
            <div style={{ background: "rgba(248,113,113,0.12)", color: "var(--error)", padding: "10px 12px", borderRadius: "var(--radius-md)", fontSize: "13px", marginBottom: "14px" }}>
              {authError}
            </div>
          )}
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" htmlFor="admin-secret">Admin Secret</label>
              <input
                id="admin-secret"
                type="password"
                className="form-input"
                placeholder="Enter ADMIN_PANEL_SECRET"
                value={secretInput}
                onChange={(e) => setSecretInput(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={authLoading}>
              <Lock size={15} />
              <span>{authLoading ? "Verifying…" : "Unlock Admin Panel"}</span>
            </button>
          </form>
          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <Link href="/" style={{ fontSize: "13px", color: "var(--text-tertiary)", textDecoration: "none" }}>
              ← Back to HappyQR
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const maxDayCount = Math.max(1, ...(overview?.perDaySeries.map((d) => d.count) || [1]));

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)" }}>
      <header className="navbar scrolled" style={{ position: "sticky", top: 0 }}>
        <Link href="/" className="navbar-brand">
          <div className="navbar-logo-badge"><LogoMark size={24} /></div>
          <span className="navbar-wordmark">Happy<span className="navbar-wordmark-accent">QR</span> Admin</span>
        </Link>
        <div className="navbar-actions">
          <button className="btn btn-ghost btn-sm" onClick={loadTabData} title="Refresh">
            <RefreshCw size={14} />
            <span className="desktop-only">Refresh</span>
          </button>
          <button className="btn btn-secondary btn-sm" onClick={handleAdminLogout}>
            <LogOut size={14} />
            <span>Lock</span>
          </button>
        </div>
      </header>

      <main className="main-content" style={{ paddingTop: "32px", paddingBottom: "64px" }}>
        {dataError && (
          <div style={{ marginBottom: "20px", padding: "12px 16px", borderRadius: "var(--radius-md)", background: "rgba(248, 113, 113, 0.12)", border: "1px solid rgba(248, 113, 113, 0.35)", color: "var(--error)", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
            <span>{dataError}</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={loadTabData}>
              Retry
            </button>
          </div>
        )}

        {statusMsg && (
          <div style={{ marginBottom: "20px", padding: "12px 16px", borderRadius: "var(--radius-md)", background: "var(--accent-tint)", border: "1px solid var(--accent)", color: "var(--text-primary)", fontSize: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
            <Check size={16} style={{ color: "var(--accent)" }} />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Navigation tabs */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "28px" }}>
          {[
            { id: "overview" as const, label: "Overview", icon: <BarChart3 size={15} /> },
            { id: "users" as const, label: "Users", icon: <Users size={15} /> },
            { id: "settings" as const, label: "Settings & Limits", icon: <Sliders size={15} /> },
            { id: "posters" as const, label: "Print Posters", icon: <ImageIcon size={15} /> },
            { id: "logs" as const, label: "Event Logs", icon: <ListChecks size={15} /> },
            { id: "messages" as const, label: "Messages", icon: <Mail size={15} /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`btn btn-sm ${tab === item.id ? "btn-primary" : "btn-secondary"}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
              <div>
                <h1 style={{ fontSize: "24px", fontWeight: 700, color: "var(--text-primary)" }}>Usage Overview</h1>
                <p style={{ fontSize: "13px", color: "var(--text-tertiary)", marginTop: "4px" }}>
                  Live metrics from MongoDB events. Note: visitor &amp; pageview counts live in Vercel Analytics.
                </p>
              </div>
              <div style={{ display: "flex", gap: "6px" }}>
                {(["today", "7d", "30d"] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRange(r)}
                    className={`btn btn-sm ${range === r ? "btn-primary" : "btn-secondary"}`}
                  >
                    {r === "today" ? "Today" : r === "7d" ? "7 Days" : "30 Days"}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px" }}>
              {[
                { label: "QRs Generated", val: overview?.totals.qrsGenerated ?? "—", icon: <QrCode size={18} /> },
                { label: "Downloads", val: overview?.totals.downloads ?? "—", icon: <Download size={18} /> },
                { label: "File Uploads", val: overview?.totals.uploads ?? "—", icon: <Upload size={18} /> },
                { label: "New Signups", val: overview?.totals.signups ?? "—", icon: <UserPlus size={18} /> },
                { label: "Active Users / Guests", val: overview ? `${overview.totals.activeUsers} / ${overview.totals.activeGuests}` : "—", icon: <Activity size={18} /> },
              ].map((stat, idx) => (
                <div key={idx} className="card" style={{ padding: "20px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: 500 }}>{stat.label}</span>
                    <span style={{ color: "var(--accent)" }}>{stat.icon}</span>
                  </div>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "var(--text-primary)" }}>{stat.val}</div>
                </div>
              ))}
            </div>

            {/* Per-day inline SVG bar chart */}
            <div className="card" style={{ padding: "24px" }}>
              <h2 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "16px", color: "var(--text-primary)" }}>
                Daily QR Generations
              </h2>
              {overview && overview.perDaySeries.length > 0 ? (
                <div style={{ width: "100%", overflowX: "auto" }}>
                  <svg viewBox="0 0 600 180" style={{ width: "100%", height: "180px", display: "block" }}>
                    {overview.perDaySeries.map((pt, i) => {
                      const barW = Math.max(8, Math.floor(540 / overview.perDaySeries.length) - 6);
                      const x = 30 + i * (540 / overview.perDaySeries.length);
                      const barH = Math.round((pt.count / maxDayCount) * 120);
                      const y = 140 - barH;
                      return (
                        <g key={pt.date}>
                          <rect x={x} y={y} width={barW} height={Math.max(2, barH)} rx="4" fill="var(--accent)" opacity={pt.count > 0 ? 0.9 : 0.25} />
                          <text x={x + barW / 2} y={162} textAnchor="middle" fill="var(--text-tertiary)" fontSize="10">
                            {pt.date.slice(5)}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              ) : (
                <p style={{ color: "var(--text-tertiary)", fontSize: "14px" }}>—</p>
              )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
              <div className="card" style={{ padding: "20px" }}>
                <h3 style={{ fontSize: "15px", fontWeight: 600, marginBottom: "14px", color: "var(--text-primary)" }}>By Feature</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px" }}>
                  {overview ? (
                    Object.entries(overview.byFeature).map(([k, v]) => (
                      <div key={k} style={{ display: "flex", justifyContent: "space-between", color: "var(--text-secondary)" }}>
                        <span>{k}</span>
                        <strong style={{ color: "var(--text-primary)" }}>{v}</strong>
                      </div>
                    ))
                  ) : (
                    <span>—</span>
                  )}
                </div>
              </div>

              <div className="card" style={{ padding: "20px" }}>
                <h3 style={{ fontSize: "15px", fontWeight: 600, marginBottom: "14px", color: "var(--text-primary)" }}>Top QR Types</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px" }}>
                  {overview && overview.topQrTypes.length > 0 ? (
                    overview.topQrTypes.map((t) => (
                      <div key={t.qrType} style={{ display: "flex", justifyContent: "space-between", color: "var(--text-secondary)" }}>
                        <span style={{ textTransform: "uppercase" }}>{t.qrType}</span>
                        <strong style={{ color: "var(--text-primary)" }}>{t.count}</strong>
                      </div>
                    ))
                  ) : (
                    <span style={{ color: "var(--text-tertiary)" }}>No QR type data yet</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* USERS TAB */}
        {tab === "users" && (
          <div className="card" style={{ padding: "24px", overflowX: "auto" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px", color: "var(--text-primary)" }}>
              Registered Users ({users.length})
            </h2>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border-default)", textAlign: "left", color: "var(--text-tertiary)" }}>
                  <th style={{ padding: "10px 8px" }}>Email</th>
                  <th style={{ padding: "10px 8px" }}>Plan</th>
                  <th style={{ padding: "10px 8px" }}>Joined</th>
                  <th style={{ padding: "10px 8px" }}>Last Active</th>
                  <th style={{ padding: "10px 8px" }}>Today / All-Time</th>
                  <th style={{ padding: "10px 8px" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "12px 8px", color: "var(--text-primary)", fontWeight: 500 }}>{u.email}</td>
                    <td style={{ padding: "12px 8px" }}>
                      <select
                        className="form-select"
                        style={{ width: "90px", padding: "4px 8px", fontSize: "12px" }}
                        value={u.plan}
                        onChange={(e) => handlePlanChange(u.id, e.target.value as "free" | "pro")}
                      >
                        <option value="free">Free</option>
                        <option value="pro">Pro</option>
                      </select>
                    </td>
                    <td style={{ padding: "12px 8px", color: "var(--text-secondary)" }}>
                      {new Date(u.created_at).toLocaleDateString()}
                    </td>
                    <td style={{ padding: "12px 8px", color: "var(--text-secondary)" }}>
                      {new Date(u.last_active_at).toLocaleDateString()}
                    </td>
                    <td style={{ padding: "12px 8px", color: "var(--text-primary)" }}>
                      {u.usageToday} / {u.usageAllTime}
                    </td>
                    <td style={{ padding: "12px 8px" }}>
                      <button
                        className={`btn btn-sm ${u.is_blocked ? "btn-primary" : "btn-secondary"}`}
                        onClick={() => handleToggleBlock(u.id, u.is_blocked)}
                      >
                        {u.is_blocked ? <Unlock size={13} /> : <Ban size={13} />}
                        <span>{u.is_blocked ? "Unblock" : "Block"}</span>
                      </button>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={6} style={{ padding: "24px", textAlign: "center", color: "var(--text-tertiary)" }}>
                      {loadingData ? "Loading users…" : "No registered users yet."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* SETTINGS TAB */}
        {tab === "settings" && !limits && !loadingData && (
          <div className="card" style={{ padding: "24px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px", color: "var(--text-primary)" }}>
              Settings &amp; Limits Unavailable
            </h2>
            <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "16px" }}>
              {dbConnected ? "Could not load settings from MongoDB." : "Connect MongoDB via MONGODB_URI in .env.local or Vercel to view and edit live tier limits."}
            </p>
            <button type="button" className="btn btn-primary btn-sm" onClick={loadTabData}>
              Retry Connection
            </button>
          </div>
        )}

        {tab === "settings" && limits && features && (
          <form onSubmit={handleSaveSettings} style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div className="card" style={{ padding: "24px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px", color: "var(--text-primary)" }}>
                Tier Limits (Database-Enforced)
              </h2>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "20px" }}>
                Guest single QR limit is lifetime; all other limits reset daily (UTC). Changes take effect immediately without redeployment.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
                {(["anon", "free", "pro"] as const).map((tier) => (
                  <div key={tier} style={{ padding: "16px", borderRadius: "var(--radius-md)", border: "1px solid var(--border-default)", background: "var(--bg-secondary)" }}>
                    <h3 style={{ fontSize: "15px", fontWeight: 700, textTransform: "uppercase", marginBottom: "14px", color: "var(--accent)" }}>
                      {tier === "anon" ? "Guest (Anon)" : tier}
                    </h3>
                    {(["single", "bulk", "poster", "uploads"] as const).map((feat) => (
                      <div key={feat} className="form-group" style={{ marginBottom: "10px" }}>
                        <label className="form-label" style={{ textTransform: "capitalize" }}>{feat}</label>
                        <input
                          type="number"
                          min={0}
                          className="form-input"
                          value={limits[tier][feat]}
                          onChange={(e) =>
                            setLimits({
                              ...limits,
                              [tier]: { ...limits[tier], [feat]: Math.max(0, Number(e.target.value) || 0) },
                            })
                          }
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: "24px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px", color: "var(--text-primary)" }}>
                Feature Switches
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
                {(
                  [
                    { key: "bulk_enabled", label: "Bulk Generator" },
                    { key: "poster_enabled", label: "Poster Art" },
                    { key: "uploads_enabled", label: "PDF / Audio Uploads" },
                    { key: "signups_enabled", label: "New Signups" },
                  ] as const
                ).map((item) => (
                  <label key={item.key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderRadius: "var(--radius-md)", border: "1px solid var(--border-default)", cursor: "pointer" }}>
                    <span style={{ fontSize: "14px", fontWeight: 500, color: "var(--text-primary)" }}>{item.label}</span>
                    <input
                      type="checkbox"
                      style={{ width: "20px", height: "20px", minHeight: "20px", accentColor: "var(--accent)", cursor: "pointer" }}
                      checked={features[item.key]}
                      onChange={(e) => setFeatures({ ...features, [item.key]: e.target.checked })}
                    />
                  </label>
                ))}
              </div>
            </div>

            <div>
              <button type="submit" className="btn btn-primary" disabled={savingSettings}>
                <Shield size={15} />
                <span>{savingSettings ? "Saving…" : "Save Settings to Database"}</span>
              </button>
            </div>
          </form>
        )}

        {/* LOGS TAB */}
        {tab === "logs" && (
          <div className="card" style={{ padding: "24px", overflowX: "auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px", flexWrap: "wrap", gap: "12px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "var(--text-primary)" }}>
                Latest 100 Events
              </h2>
              <select
                className="form-select"
                style={{ width: "200px" }}
                value={logFilter}
                onChange={(e) => setLogFilter(e.target.value)}
              >
                <option value="all">All Event Types</option>
                <option value="generate_single">generate_single</option>
                <option value="generate_bulk">generate_bulk</option>
                <option value="generate_poster">generate_poster</option>
                <option value="download_png">download_png</option>
                <option value="download_svg">download_svg</option>
                <option value="download_pdf">download_pdf</option>
                <option value="upload_file">upload_file</option>
                <option value="signup">signup</option>
                <option value="login">login</option>
              </select>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border-default)", textAlign: "left", color: "var(--text-tertiary)" }}>
                  <th style={{ padding: "8px" }}>Time</th>
                  <th style={{ padding: "8px" }}>Type</th>
                  <th style={{ padding: "8px" }}>QR Type</th>
                  <th style={{ padding: "8px" }}>User / Guest</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((l) => (
                  <tr key={l.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "10px 8px", color: "var(--text-secondary)" }}>
                      {new Date(l.created_at).toLocaleString()}
                    </td>
                    <td style={{ padding: "10px 8px", color: "var(--accent)", fontWeight: 600 }}>{l.type}</td>
                    <td style={{ padding: "10px 8px", color: "var(--text-primary)" }}>{l.qr_type || "—"}</td>
                    <td style={{ padding: "10px 8px", color: "var(--text-tertiary)", fontFamily: "var(--font-mono)", fontSize: "11px" }}>
                      {l.user_id ? `user:${l.user_id.slice(0, 8)}` : l.anon_id ? `guest:${l.anon_id.slice(0, 8)}` : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* PRINT POSTERS TAB */}
        {tab === "posters" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div className="card" style={{ padding: "24px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px", color: "var(--text-primary)" }}>
                Upload New Print Poster
              </h2>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "18px" }}>
                Upload a 4:5 poster image with a blank white QR box and set its exact QR slot percentages (%).
              </p>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!newPosterName || !newPosterImg) return;
                  setUploadingPoster(true);
                  setDataError(null);
                  try {
                    const res = await fetch("/api/admin/posters", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        name: newPosterName,
                        useCase: newPosterUseCase || "Custom Print Poster",
                        imageDataUrl: newPosterImg,
                        qrBox: newQrBox,
                        recommendedTypes: newPosterRecType ? [newPosterRecType] : [],
                      }),
                    });
                    const d = await res.json();
                    if (!res.ok) {
                      setDataError(d.error || "Failed to upload poster.");
                    } else {
                      setStatusMsg(`Poster "${newPosterName}" added and live in Generator & /templates!`);
                      setNewPosterName("");
                      setNewPosterUseCase("");
                      setNewPosterImg(null);
                      await loadTabData();
                      setTimeout(() => setStatusMsg(null), 3500);
                    }
                  } catch {
                    setDataError("Network error uploading poster.");
                  } finally {
                    setUploadingPoster(false);
                  }
                }}
                style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px", alignItems: "start" }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Poster Name</label>
                    <input type="text" className="form-input" placeholder="e.g. Diwali Offer Standee" value={newPosterName} onChange={(e) => setNewPosterName(e.target.value)} required />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Use Case / Subtitle</label>
                    <input type="text" className="form-input" placeholder="e.g. Retail & Counter Promos" value={newPosterUseCase} onChange={(e) => setNewPosterUseCase(e.target.value)} />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Smart Suggestion QR Type</label>
                    <select className="form-select" value={newPosterRecType} onChange={(e) => setNewPosterRecType(e.target.value)}>
                      <option value="upi">UPI Payment</option>
                      <option value="google-review">Google Review</option>
                      <option value="social-media">Social Media / Instagram</option>
                      <option value="location">Location / Maps</option>
                      <option value="menu">Restaurant Menu</option>
                      <option value="whatsapp">WhatsApp</option>
                      <option value="url">Website URL</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Poster Image (PNG / JPG / WebP)</label>
                    <input
                      type="file"
                      accept="image/*"
                      className="form-input"
                      style={{ paddingTop: "8px" }}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const reader = new FileReader();
                        reader.onload = (ev) => setNewPosterImg(ev.target?.result as string);
                        reader.readAsDataURL(f);
                      }}
                      required
                    />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                    {(["x", "y", "w", "h"] as const).map((axis) => (
                      <div key={axis} className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">QR Box {axis.toUpperCase()} (%)</label>
                        <input
                          type="number"
                          step="0.5"
                          min={0}
                          max={100}
                          className="form-input"
                          value={newQrBox[axis]}
                          onChange={(e) => setNewQrBox({ ...newQrBox, [axis]: Number(e.target.value) || 0 })}
                        />
                      </div>
                    ))}
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={uploadingPoster || !newPosterImg}>
                    <Upload size={15} />
                    <span>{uploadingPoster ? "Uploading…" : "Save Poster to Database"}</span>
                  </button>
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                  <span className="form-label">Live QR Slot Preview</span>
                  <div style={{ position: "relative", width: "220px", aspectRatio: "4 / 5", borderRadius: "12px", overflow: "hidden", border: "1px solid var(--border-default)", background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {newPosterImg ? (
                      <>
                        <img src={newPosterImg} alt="New poster preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        <div
                          style={{
                            position: "absolute",
                            left: `${newQrBox.x}%`,
                            top: `${newQrBox.y}%`,
                            width: `${newQrBox.w}%`,
                            height: `${newQrBox.h}%`,
                            border: "2px dashed var(--accent)",
                            background: "rgba(139, 92, 246, 0.16)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "11px",
                            fontWeight: 700,
                            color: "var(--accent)",
                          }}
                        >
                          QR SLOT
                        </div>
                      </>
                    ) : (
                      <span style={{ fontSize: "12px", color: "var(--text-tertiary)", padding: "16px", textAlign: "center" }}>
                        Select an image to preview QR slot alignment
                      </span>
                    )}
                  </div>
                </div>
              </form>
            </div>

            <div className="card" style={{ padding: "24px" }}>
              <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px", color: "var(--text-primary)" }}>
                Active Print Posters ({posters.length})
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: "16px" }}>
                {posters.map((p) => (
                  <div key={p.id} style={{ padding: "12px", borderRadius: "12px", border: "1px solid var(--border-default)", background: "var(--bg-secondary)", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <img src={p.file} alt={p.name} style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: "8px" }} />
                    <div style={{ fontWeight: 700, fontSize: "14px", color: "var(--text-primary)" }}>{p.name}</div>
                    <div style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{p.useCase}</div>
                    <div style={{ fontSize: "11px", color: "var(--text-tertiary)", fontFamily: "var(--font-mono)" }}>
                      x:{p.qrBox.x}% y:{p.qrBox.y}% w:{p.qrBox.w}% h:{p.qrBox.h}%
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", marginTop: "auto", paddingTop: "4px" }}>
                      {p.isBuiltIn ? (
                        <span className="pro-chip" style={{ fontSize: "10px" }}>Built-In</span>
                      ) : (
                        <span style={{ fontSize: "10px", color: "var(--text-tertiary)", fontWeight: 600 }}>Custom</span>
                      )}
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ color: "var(--error)" }}
                        onClick={async () => {
                          const res = await fetch(`/api/admin/posters?id=${encodeURIComponent(p.id)}`, { method: "DELETE" });
                          if (res.ok) {
                            setPosters((prev) => prev.filter((x) => x.id !== p.id));
                            setStatusMsg(`Poster "${p.name}" deleted.`);
                            setTimeout(() => setStatusMsg(null), 2500);
                          } else {
                            setDataError("Failed to delete poster.");
                          }
                        }}
                      >
                        <Trash2 size={13} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MESSAGES TAB */}
        {tab === "messages" && (
          <div className="card" style={{ padding: "24px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px", color: "var(--text-primary)" }}>
              Contact Inbox ({messages.length})
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {messages.map((m) => (
                <div key={m.id} style={{ padding: "16px", borderRadius: "var(--radius-md)", border: "1px solid var(--border-default)", background: "var(--bg-secondary)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", flexWrap: "wrap", gap: "8px" }}>
                    <strong style={{ color: "var(--text-primary)", fontSize: "14px" }}>{m.name} ({m.email})</strong>
                    <span style={{ color: "var(--text-tertiary)", fontSize: "12px" }}>{new Date(m.created_at).toLocaleString()}</span>
                  </div>
                  <p style={{ color: "var(--text-secondary)", fontSize: "14px", whiteSpace: "pre-wrap" }}>{m.message}</p>
                </div>
              ))}
              {messages.length === 0 && (
                <p style={{ color: "var(--text-tertiary)", fontSize: "14px" }}>No contact messages yet.</p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
