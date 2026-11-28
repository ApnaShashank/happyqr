"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ActiveTab } from "@/app/page";
import { LogOut, Sparkles } from "lucide-react";

interface NavbarProps {
  activeTab?: ActiveTab;
  setActiveTab?: (tab: ActiveTab) => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
  userEmail: string | null;
  userPlan?: "free" | "pro";
  onLoginClick: () => void;
  onLogout: () => void;
}

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0, display: "block" }}
      aria-hidden="true"
    >
      {/* Top-Left Finder Eye */}
      <rect x="10" y="10" width="34" height="34" rx="9" stroke="var(--accent)" strokeWidth="4.5" fill="none" />
      <rect x="20" y="20" width="14" height="14" rx="3.5" fill="var(--accent)" />

      {/* Top-Right Finder Eye */}
      <rect x="56" y="10" width="34" height="34" rx="9" stroke="var(--accent)" strokeWidth="4.5" fill="none" />
      <rect x="66" y="20" width="14" height="14" rx="3.5" fill="var(--accent)" />

      {/* Bottom-Left Finder Eye */}
      <rect x="10" y="56" width="34" height="34" rx="9" stroke="var(--accent)" strokeWidth="4.5" fill="none" />
      <rect x="20" y="66" width="14" height="14" rx="3.5" fill="var(--accent)" />

      {/* Bottom-Right Smile Arc */}
      <path d="M 60 70 C 64 82, 82 82, 86 70" stroke="var(--accent)" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export default function Navbar({
  setActiveTab,
  theme,
  toggleTheme,
  userEmail,
  userPlan = "free",
  onLoginClick,
  onLogout,
}: NavbarProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleBrandClick = (e: React.MouseEvent) => {
    if (setActiveTab) {
      e.preventDefault();
      setActiveTab("generate");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
      {/* Brand logo (exactly one mark + wordmark) */}
      <Link
        href="/"
        className="navbar-brand"
        onClick={handleBrandClick}
        aria-label="HappyQR Home"
      >
        <div className="navbar-logo-badge">
          <LogoMark size={26} />
        </div>
        <span className="navbar-wordmark">
          Happy<span className="navbar-wordmark-accent">QR</span>
        </span>
      </Link>

      {/* Subtle nav links on desktop */}
      <div className="navbar-nav-links desktop-only">
        <Link href="/templates" className="navbar-nav-link">Templates</Link>
        <Link href="/features" className="navbar-nav-link">Features</Link>
        <Link href="/pricing" className="navbar-nav-link">Pricing</Link>
        <Link href="/blog" className="navbar-nav-link">Blog</Link>
      </div>

      {/* Right side actions in strict priority order */}
      <div className="navbar-actions">
        {/* Theme Toggler */}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {theme === "dark" ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>

        {/* PRO chip on desktop if user has Pro */}
        {userEmail && userPlan === "pro" && (
          <span className="pro-chip desktop-only" title="Pro Account Active">
            PRO
          </span>
        )}

        {/* User Session buttons: Avatar dropdown or Sign In */}
        {userEmail ? (
          <div className="navbar-user-dropdown" ref={menuRef}>
            <button
              className="user-menu-avatar-btn"
              onClick={() => setShowUserMenu(!showUserMenu)}
              title={`${userEmail} (${userPlan.toUpperCase()})`}
              aria-label="User account menu"
            >
              {userEmail[0].toUpperCase()}
            </button>

            {showUserMenu && (
              <div className="user-dropdown-menu">
                <div className="user-dropdown-header">
                  <span className="user-dropdown-email">{userEmail}</span>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "6px" }}>
                    <span style={{ fontSize: "11px", color: "var(--text-tertiary)" }}>Account Tier:</span>
                    <span className="pro-chip" style={{ fontSize: "10px", padding: "2px 6px" }}>
                      {userPlan.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="user-dropdown-divider" />

                <Link
                  href="/pricing"
                  className="user-dropdown-item"
                  onClick={() => setShowUserMenu(false)}
                >
                  <Sparkles size={14} style={{ color: "var(--accent)" }} />
                  <span>{userPlan === "free" ? "View Pro Plans" : "Pro Plan Details"}</span>
                </Link>

                <div className="user-dropdown-divider" />

                <button
                  type="button"
                  className="user-dropdown-item logout-btn"
                  onClick={() => {
                    setShowUserMenu(false);
                    onLogout();
                  }}
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            className="btn btn-primary btn-sm"
            onClick={onLoginClick}
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}
