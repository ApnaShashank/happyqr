"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToastContainer from "@/components/Toast";
import { useToast } from "@/hooks/useToast";

const AuthModal = dynamic(() => import("@/components/AuthModal"), { ssr: false });

export default function PageShell({ children }: { children: React.ReactNode }) {
  const { toasts, showToast } = useToast();
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userPlan, setUserPlan] = useState<"free" | "pro">("free");
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("happyqr_theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
    }

    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.user?.email) {
          setUserEmail(d.user.email);
          setUserPlan(d.user.plan === "pro" ? "pro" : "free");
        }
      })
      .catch(() => {});
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("happyqr_theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  const handleLoginSuccess = (email: string, plan: "free" | "pro" = "free") => {
    setUserEmail(email);
    setUserPlan(plan);
    showToast(`Logged in as ${email}`, "success");
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    setUserEmail(null);
    setUserPlan("free");
    showToast("Logged out successfully", "info");
  };

  return (
    <>
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        userEmail={userEmail}
        userPlan={userPlan}
        onLoginClick={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
      />
      <main className="main-content" style={{ paddingTop: "32px" }}>
        {children}
      </main>
      <Footer />
      <ToastContainer toasts={toasts} />
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </>
  );
}
