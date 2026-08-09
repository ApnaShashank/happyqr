$file = "c:\Users\brije\OneDrive\Desktop\autoqrgenerate\frontend\src\components\QRGenerator.tsx"
$lines = [System.IO.File]::ReadAllLines($file, [System.Text.Encoding]::UTF8)

$startLine = 2610  # 0-indexed = line 2611
$endLine = 2854    # 0-indexed = line 2854 (inclusive, the "];")

# Build the new content for lines 2611-2854
$newLines = @'

  // -- Frame Picker Data --
  type FrameValue = CustomQRStyle["frameStyle"];
  const frameCategories: { category: string; frames: { value: FrameValue; label: string; preview: React.ReactNode }[] }[] = [
    {
      category: "No Frame",
      frames: [
        {
          value: "none", label: "Clean",
          preview: (
            <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
              <rect x="8" y="8" width="34" height="34" rx="3" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 3"/>
              <rect x="14" y="14" width="10" height="10" rx="1" fill="#94a3b8" opacity="0.4"/>
              <rect x="26" y="14" width="10" height="10" rx="1" fill="#94a3b8" opacity="0.4"/>
              <rect x="14" y="26" width="10" height="10" rx="1" fill="#94a3b8" opacity="0.4"/>
              <rect x="27" y="27" width="4" height="4" fill="#94a3b8" opacity="0.4"/>
              <rect x="32" y="27" width="4" height="4" fill="#94a3b8" opacity="0.4"/>
              <rect x="27" y="32" width="4" height="4" fill="#94a3b8" opacity="0.4"/>
              <rect x="32" y="32" width="4" height="4" fill="#94a3b8" opacity="0.4"/>
            </svg>
          ),
        },
      ],
    },
    {
      category: "Premium Effects",
      frames: [
        {
          value: "neon-glow", label: "Neon Glow",
          preview: (
            <svg width="52" height="60" viewBox="0 0 52 60" fill="none">
              <rect x="3" y="3" width="46" height="46" rx="8" stroke="#a855f7" strokeWidth="5" opacity="0.35"/>
              <rect x="3" y="3" width="46" height="46" rx="8" stroke="#a855f7" strokeWidth="3" opacity="0.65"/>
              <rect x="3" y="3" width="46" height="46" rx="8" stroke="#e879f9" strokeWidth="1.5"/>
              <rect x="6" y="6" width="40" height="40" rx="5" stroke="#ffffff" strokeWidth="0.5" opacity="0.5"/>
              <rect x="4" y="50" width="44" height="8" rx="3" fill="#a855f7" opacity="0.9"/>
              <line x1="13" y1="54" x2="38" y2="54" stroke="#e879f9" strokeWidth="1.5" opacity="0.8"/>
            </svg>
          ),
        },
        {
          value: "gradient-burst", label: "Gradient Burst",
          preview: (
            <svg width="52" height="60" viewBox="0 0 52 60" fill="none">
              <defs>
                <radialGradient id="f-burst-bg" cx="50%" cy="45%" r="60%">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity="0"/>
                  <stop offset="60%" stopColor="#7c3aed" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0.7"/>
                </radialGradient>
                <linearGradient id="f-burst-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff6b6b"/>
                  <stop offset="33%" stopColor="#7c3aed"/>
                  <stop offset="66%" stopColor="#a855f7"/>
                  <stop offset="100%" stopColor="#2563eb"/>
                </linearGradient>
              </defs>
              <rect width="52" height="52" rx="10" fill="url(#f-burst-bg)"/>
              <rect x="2" y="2" width="48" height="48" rx="9" stroke="url(#f-burst-ring)" strokeWidth="3.5"/>
              <rect x="7" y="7" width="38" height="38" rx="5" stroke="#ffffff" strokeWidth="0.8" opacity="0.4"/>
              <rect x="3" y="52" width="46" height="6" rx="2" fill="url(#f-burst-ring)"/>
            </svg>
          ),
        },
        {
          value: "sunburst", label: "Sunburst",
          preview: (
            <svg width="52" height="60" viewBox="0 0 52 60" fill="none">
              <defs>
                <linearGradient id="f-sun-label" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f59e0b"/>
                  <stop offset="100%" stopColor="#d97706"/>
                </linearGradient>
              </defs>
              <line x1="26" y1="26" x2="52" y2="26" stroke="#fbbf24" strokeWidth="1.5" opacity="0.35"/>
              <line x1="26" y1="26" x2="44" y2="8" stroke="#fbbf24" strokeWidth="1.5" opacity="0.35"/>
              <line x1="26" y1="26" x2="26" y2="0" stroke="#fbbf24" strokeWidth="1.5" opacity="0.35"/>
              <line x1="26" y1="26" x2="8" y2="8" stroke="#fbbf24" strokeWidth="1.5" opacity="0.35"/>
              <line x1="26" y1="26" x2="0" y2="26" stroke="#fbbf24" strokeWidth="1.5" opacity="0.35"/>
              <line x1="26" y1="26" x2="8" y2="44" stroke="#fbbf24" strokeWidth="1.5" opacity="0.35"/>
              <line x1="26" y1="26" x2="26" y2="50" stroke="#fbbf24" strokeWidth="1.5" opacity="0.35"/>
              <line x1="26" y1="26" x2="44" y2="44" stroke="#fbbf24" strokeWidth="1.5" opacity="0.35"/>
              <rect x="8" y="8" width="36" height="36" rx="4" fill="white" fillOpacity="0.85"/>
              <rect x="2" y="2" width="48" height="48" rx="7" stroke="#f59e0b" strokeWidth="3"/>
              <rect x="6" y="6" width="40" height="40" rx="4" stroke="#fbbf24" strokeWidth="1" opacity="0.6"/>
              <rect x="3" y="52" width="46" height="6" rx="2" fill="url(#f-sun-label)"/>
            </svg>
          ),
        },
        {
          value: "paint-splash", label: "Paint Splash",
          preview: (
            <svg width="52" height="60" viewBox="0 0 52 60" fill="none">
              <circle cx="0" cy="0" r="22" fill="#ef4444" opacity="0.6"/>
              <circle cx="52" cy="0" r="22" fill="#f97316" opacity="0.6"/>
              <circle cx="0" cy="52" r="22" fill="#22c55e" opacity="0.6"/>
              <circle cx="52" cy="52" r="22" fill="#8b5cf6" opacity="0.6"/>
              <circle cx="26" cy="0" r="16" fill="#eab308" opacity="0.5"/>
              <circle cx="26" cy="52" r="16" fill="#3b82f6" opacity="0.5"/>
              <rect x="10" y="8" width="32" height="36" rx="4" fill="white" opacity="0.9"/>
              <rect x="5" y="50" width="42" height="8" rx="3" fill="#7c3aed"/>
            </svg>
          ),
        },
      ],
    },
    {
      category: "Artistic",
      frames: [
        {
          value: "polaroid", label: "Polaroid",
          preview: (
            <svg width="50" height="62" viewBox="0 0 50 62" fill="none">
              <rect x="3" y="3" width="44" height="56" rx="3" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5"/>
              <rect x="8" y="8" width="34" height="34" rx="2" fill="#ddd6fe" opacity="0.4"/>
              <rect x="8" y="8" width="34" height="34" rx="2" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
              <rect x="18" y="0" width="14" height="8" rx="2" fill="#a78bfa" opacity="0.7"/>
              <line x1="10" y1="56" x2="40" y2="56" stroke="#c4b5fd" strokeWidth="0.8" opacity="0.6"/>
            </svg>
          ),
        },
        {
          value: "ornamental", label: "Ornamental",
          preview: (
            <svg width="52" height="60" viewBox="0 0 52 60" fill="none">
              <defs>
                <linearGradient id="f-orn-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7c3aed"/>
                  <stop offset="100%" stopColor="#2563eb"/>
                </linearGradient>
              </defs>
              <rect x="3" y="3" width="46" height="46" rx="3" stroke="url(#f-orn-grad)" strokeWidth="4"/>
              <rect x="9" y="9" width="34" height="34" rx="2" stroke="#7c3aed" strokeWidth="1" opacity="0.5"/>
              <circle cx="3" cy="3" r="5" fill="#7c3aed"/>
              <circle cx="49" cy="3" r="5" fill="#7c3aed"/>
              <circle cx="3" cy="49" r="5" fill="#7c3aed"/>
              <circle cx="49" cy="49" r="5" fill="#7c3aed"/>
              <circle cx="3" cy="3" r="2.5" fill="white"/>
              <circle cx="49" cy="3" r="2.5" fill="white"/>
              <circle cx="3" cy="49" r="2.5" fill="white"/>
              <circle cx="49" cy="49" r="2.5" fill="white"/>
              <circle cx="3" cy="18" r="2" fill="#7c3aed"/>
              <circle cx="3" cy="34" r="2" fill="#7c3aed"/>
              <circle cx="49" cy="18" r="2" fill="#7c3aed"/>
              <circle cx="49" cy="34" r="2" fill="#7c3aed"/>
              <rect x="4" y="52" width="44" height="6" rx="2" fill="url(#f-orn-grad)"/>
            </svg>
          ),
        },
        {
          value: "floral-wreath", label: "Floral Wreath",
          preview: (
            <svg width="52" height="60" viewBox="0 0 52 60" fill="none">
              <circle cx="46" cy="25" r="6" fill="#f43f5e" opacity="0.8"/>
              <circle cx="38" cy="8" r="6" fill="#f59e0b" opacity="0.8"/>
              <circle cx="26" cy="4" r="6" fill="#10b981" opacity="0.8"/>
              <circle cx="14" cy="8" r="6" fill="#8b5cf6" opacity="0.8"/>
              <circle cx="6" cy="25" r="6" fill="#3b82f6" opacity="0.8"/>
              <circle cx="14" cy="42" r="6" fill="#f43f5e" opacity="0.8"/>
              <circle cx="26" cy="46" r="6" fill="#f59e0b" opacity="0.8"/>
              <circle cx="38" cy="42" r="6" fill="#10b981" opacity="0.8"/>
              <circle cx="46" cy="25" r="2.5" fill="#fbbf24"/>
              <circle cx="38" cy="8" r="2.5" fill="#fbbf24"/>
              <circle cx="26" cy="4" r="2.5" fill="#fbbf24"/>
              <circle cx="14" cy="8" r="2.5" fill="#fbbf24"/>
              <circle cx="6" cy="25" r="2.5" fill="#fbbf24"/>
              <circle cx="14" cy="42" r="2.5" fill="#fbbf24"/>
              <circle cx="26" cy="46" r="2.5" fill="#fbbf24"/>
              <circle cx="38" cy="42" r="2.5" fill="#fbbf24"/>
              <circle cx="26" cy="25" r="16" fill="white" opacity="0.9"/>
              <circle cx="26" cy="25" r="16" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="4 3" fill="none"/>
              <rect x="4" y="52" width="44" height="6" rx="2" fill="#16a34a"/>
            </svg>
          ),
        },
      ],
    },
    {
      category: "Banners & Bubbles",
      frames: [
        {
          value: "banner-bottom", label: "Bottom Banner",
          preview: (
            <svg width="50" height="60" viewBox="0 0 50 60" fill="none">
              <defs>
                <linearGradient id="f-banner-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7c3aed"/>
                  <stop offset="100%" stopColor="#2563eb"/>
                </linearGradient>
              </defs>
              <rect x="3" y="3" width="44" height="44" rx="4" stroke="#64748b" strokeWidth="1.5"/>
              <rect x="8" y="8" width="12" height="12" rx="1" fill="#94a3b8" opacity="0.4"/>
              <rect x="22" y="8" width="12" height="12" rx="1" fill="#94a3b8" opacity="0.4"/>
              <rect x="8" y="22" width="12" height="12" rx="1" fill="#94a3b8" opacity="0.4"/>
              <rect x="3" y="49" width="44" height="9" rx="3" fill="url(#f-banner-grad)"/>
              <line x1="14" y1="54" x2="36" y2="54" stroke="white" strokeWidth="1.5" opacity="0.8"/>
            </svg>
          ),
        },
        {
          value: "banner-top", label: "Top Banner",
          preview: (
            <svg width="50" height="60" viewBox="0 0 50 60" fill="none">
              <defs>
                <linearGradient id="f-topbanner-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0891b2"/>
                  <stop offset="100%" stopColor="#7c3aed"/>
                </linearGradient>
              </defs>
              <rect x="3" y="2" width="44" height="9" rx="3" fill="url(#f-topbanner-grad)"/>
              <line x1="14" y1="7" x2="36" y2="7" stroke="white" strokeWidth="1.5" opacity="0.8"/>
              <rect x="3" y="13" width="44" height="44" rx="4" stroke="#64748b" strokeWidth="1.5"/>
              <rect x="8" y="18" width="12" height="12" rx="1" fill="#94a3b8" opacity="0.4"/>
              <rect x="22" y="18" width="12" height="12" rx="1" fill="#94a3b8" opacity="0.4"/>
              <rect x="8" y="32" width="12" height="12" rx="1" fill="#94a3b8" opacity="0.4"/>
            </svg>
          ),
        },
        {
          value: "bubble-bottom", label: "Bubble Down",
          preview: (
            <svg width="52" height="64" viewBox="0 0 52 64" fill="none">
              <defs>
                <linearGradient id="f-bubble-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ec4899"/>
                  <stop offset="100%" stopColor="#8b5cf6"/>
                </linearGradient>
              </defs>
              <rect x="3" y="3" width="46" height="46" rx="10" stroke="url(#f-bubble-grad)" strokeWidth="2.5" fill="none"/>
              <rect x="3" y="3" width="46" height="46" rx="10" fill="url(#f-bubble-grad)" opacity="0.08"/>
              <path d="M20 49L26 60L32 49Z" fill="url(#f-bubble-grad)"/>
            </svg>
          ),
        },
        {
          value: "bubble-top", label: "Bubble Up",
          preview: (
            <svg width="52" height="64" viewBox="0 0 52 64" fill="none">
              <defs>
                <linearGradient id="f-bubbletop-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f97316"/>
                  <stop offset="100%" stopColor="#ef4444"/>
                </linearGradient>
              </defs>
              <path d="M20 15L26 4L32 15Z" fill="url(#f-bubbletop-grad)"/>
              <rect x="3" y="15" width="46" height="46" rx="10" stroke="url(#f-bubbletop-grad)" strokeWidth="2.5" fill="none"/>
              <rect x="3" y="15" width="46" height="46" rx="10" fill="url(#f-bubbletop-grad)" opacity="0.08"/>
            </svg>
          ),
        },
        {
          value: "elegant-border", label: "Elegant",
          preview: (
            <svg width="52" height="60" viewBox="0 0 52 60" fill="none">
              <defs>
                <linearGradient id="f-elegant-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b"/>
                  <stop offset="100%" stopColor="#475569"/>
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="48" height="48" rx="2" stroke="url(#f-elegant-grad)" strokeWidth="4"/>
              <rect x="8" y="8" width="36" height="36" rx="1" stroke="#94a3b8" strokeWidth="1" opacity="0.4"/>
              <rect x="2" y="50" width="48" height="8" rx="2" fill="url(#f-elegant-grad)"/>
              <line x1="12" y1="54" x2="40" y2="54" stroke="#94a3b8" strokeWidth="1" opacity="0.6"/>
            </svg>
          ),
        },
        {
          value: "corners-only", label: "Brackets",
          preview: (
            <svg width="52" height="60" viewBox="0 0 52 60" fill="none">
              <defs>
                <linearGradient id="f-corners-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4"/>
                  <stop offset="100%" stopColor="#2563eb"/>
                </linearGradient>
              </defs>
              <path d="M4 18V4H18" stroke="url(#f-corners-grad)" strokeWidth="3.5" strokeLinecap="round"/>
              <path d="M34 4H48V18" stroke="url(#f-corners-grad)" strokeWidth="3.5" strokeLinecap="round"/>
              <path d="M4 34V48H18" stroke="url(#f-corners-grad)" strokeWidth="3.5" strokeLinecap="round"/>
              <path d="M34 48H48V34" stroke="url(#f-corners-grad)" strokeWidth="3.5" strokeLinecap="round"/>
              <rect x="16" y="16" width="20" height="20" rx="2" fill="#06b6d4" opacity="0.1"/>
              <rect x="5" y="52" width="42" height="6" rx="2" fill="url(#f-corners-grad)"/>
            </svg>
          ),
        },
      ],
    },
    {
      category: "Device Mockups",
      frames: [
        {
          value: "phone-bezel", label: "Phone",
          preview: (
            <svg width="44" height="64" viewBox="0 0 44 64" fill="none">
              <defs>
                <linearGradient id="f-phone-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b"/>
                  <stop offset="100%" stopColor="#334155"/>
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="40" height="60" rx="8" fill="url(#f-phone-grad)"/>
              <rect x="5" y="10" width="34" height="44" rx="3" fill="#f8fafc"/>
              <rect x="16" y="4.5" width="12" height="3" rx="1.5" fill="#64748b"/>
              <circle cx="22" cy="59" r="2.5" stroke="#475569" strokeWidth="1.5" fill="none"/>
            </svg>
          ),
        },
        {
          value: "clipboard", label: "Clipboard",
          preview: (
            <svg width="48" height="60" viewBox="0 0 48 60" fill="none">
              <defs>
                <linearGradient id="f-clip-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d97706"/>
                  <stop offset="100%" stopColor="#f59e0b"/>
                </linearGradient>
              </defs>
              <rect x="4" y="10" width="40" height="48" rx="4" fill="white" stroke="url(#f-clip-grad)" strokeWidth="2"/>
              <rect x="14" y="3" width="20" height="12" rx="3" fill="url(#f-clip-grad)"/>
              <circle cx="24" cy="9" r="2.5" fill="white"/>
              <rect x="10" y="50" width="28" height="5" rx="2" fill="url(#f-clip-grad)" opacity="0.8"/>
            </svg>
          ),
        },
        {
          value: "laptop-monitor", label: "Laptop",
          preview: (
            <svg width="58" height="52" viewBox="0 0 58 52" fill="none">
              <defs>
                <linearGradient id="f-laptop-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#334155"/>
                  <stop offset="100%" stopColor="#1e293b"/>
                </linearGradient>
              </defs>
              <rect x="6" y="3" width="46" height="32" rx="4" fill="url(#f-laptop-grad)"/>
              <rect x="9" y="6" width="40" height="26" rx="2" fill="#f1f5f9"/>
              <path d="M2 38H56L52 50H6Z" fill="url(#f-laptop-grad)"/>
              <rect x="20" y="43" width="18" height="3" rx="1.5" fill="#64748b"/>
            </svg>
          ),
        },
        {
          value: "retro-tv", label: "Retro TV",
          preview: (
            <svg width="52" height="64" viewBox="0 0 52 64" fill="none">
              <defs>
                <linearGradient id="f-tv-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7c3aed"/>
                  <stop offset="100%" stopColor="#4c1d95"/>
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="48" height="60" rx="10" fill="url(#f-tv-grad)"/>
              <rect x="7" y="8" width="38" height="36" rx="4" fill="#f8fafc"/>
              <line x1="26" y1="8" x2="18" y2="2" stroke="#c4b5fd" strokeWidth="3" strokeLinecap="round"/>
              <line x1="26" y1="8" x2="34" y2="2" stroke="#c4b5fd" strokeWidth="3" strokeLinecap="round"/>
              <circle cx="15" cy="55" r="5" fill="#1e293b"/>
              <circle cx="26" cy="55" r="5" fill="#1e293b"/>
              <circle cx="37" cy="55" r="5" fill="#1e293b"/>
              <circle cx="15" cy="55" r="2" fill="#64748b"/>
              <circle cx="26" cy="55" r="2" fill="#64748b"/>
              <circle cx="37" cy="55" r="2" fill="#64748b"/>
            </svg>
          ),
        },
      ],
    },
    {
      category: "E-Commerce",
      frames: [
        {
          value: "shopping-bag", label: "Shop Bag",
          preview: (
            <svg width="50" height="60" viewBox="0 0 50 60" fill="none">
              <defs>
                <linearGradient id="f-bag-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ec4899"/>
                  <stop offset="100%" stopColor="#8b5cf6"/>
                </linearGradient>
              </defs>
              <path d="M8 16H42L38 56H12Z" fill="white" stroke="url(#f-bag-grad)" strokeWidth="2"/>
              <path d="M18 16C18 10 20 5 25 5C30 5 32 10 32 16" stroke="url(#f-bag-grad)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              <rect x="12" y="46" width="26" height="7" rx="2" fill="url(#f-bag-grad)" opacity="0.85"/>
              <line x1="18" y1="50" x2="32" y2="50" stroke="white" strokeWidth="1" opacity="0.8"/>
            </svg>
          ),
        },
        {
          value: "tag-pendant", label: "Price Tag",
          preview: (
            <svg width="46" height="62" viewBox="0 0 46 62" fill="none">
              <defs>
                <linearGradient id="f-tag-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#059669"/>
                  <stop offset="100%" stopColor="#0891b2"/>
                </linearGradient>
              </defs>
              <circle cx="23" cy="7" r="5" stroke="url(#f-tag-grad)" strokeWidth="2" fill="none"/>
              <circle cx="23" cy="7" r="2" fill="#059669"/>
              <rect x="3" y="11" width="40" height="48" rx="6" fill="white" stroke="url(#f-tag-grad)" strokeWidth="2"/>
              <line x1="23" y1="7" x2="23" y2="11" stroke="url(#f-tag-grad)" strokeWidth="2"/>
              <rect x="6" y="50" width="34" height="7" rx="3" fill="url(#f-tag-grad)"/>
            </svg>
          ),
        },
        {
          value: "ticket-coupon", label: "Coupon",
          preview: (
            <svg width="62" height="44" viewBox="0 0 62 44" fill="none">
              <defs>
                <linearGradient id="f-ticket-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f97316"/>
                  <stop offset="100%" stopColor="#eab308"/>
                </linearGradient>
              </defs>
              <rect x="3" y="3" width="56" height="38" rx="4" fill="white" stroke="url(#f-ticket-grad)" strokeWidth="2"/>
              <circle cx="3" cy="22" r="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1"/>
              <circle cx="59" cy="22" r="6" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1"/>
              <line x1="31" y1="3" x2="31" y2="41" stroke="#fed7aa" strokeWidth="1.5" strokeDasharray="3 3"/>
              <rect x="8" y="32" width="20" height="7" rx="2" fill="url(#f-ticket-grad)" opacity="0.8"/>
              <rect x="34" y="32" width="20" height="7" rx="2" fill="url(#f-ticket-grad)" opacity="0.8"/>
            </svg>
          ),
        },
        {
          value: "gift-box", label: "Gift Box",
          preview: (
            <svg width="52" height="60" viewBox="0 0 52 60" fill="none">
              <defs>
                <linearGradient id="f-gift-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ef4444"/>
                  <stop offset="100%" stopColor="#f97316"/>
                </linearGradient>
              </defs>
              <rect x="4" y="16" width="44" height="40" rx="3" fill="white" stroke="url(#f-gift-grad)" strokeWidth="2"/>
              <rect x="4" y="8" width="44" height="10" rx="2" fill="url(#f-gift-grad)" opacity="0.9"/>
              <path d="M26 8C26 8 20 2 16 4C13 6 15 8 26 8" fill="#ef4444"/>
              <path d="M26 8C26 8 32 2 36 4C39 6 37 8 26 8" fill="#f97316"/>
              <line x1="26" y1="8" x2="26" y2="56" stroke="url(#f-gift-grad)" strokeWidth="2"/>
              <rect x="6" y="50" width="40" height="6" rx="2" fill="url(#f-gift-grad)" opacity="0.8"/>
            </svg>
          ),
        },
      ],
    },
    {
      category: "Borders & Shapes",
      frames: [
        {
          value: "circular-ring", label: "Ring",
          preview: (
            <svg width="56" height="64" viewBox="0 0 56 64" fill="none">
              <defs>
                <linearGradient id="f-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7c3aed"/>
                  <stop offset="50%" stopColor="#ec4899"/>
                  <stop offset="100%" stopColor="#2563eb"/>
                </linearGradient>
              </defs>
              <circle cx="28" cy="26" r="23" stroke="url(#f-ring-grad)" strokeWidth="4" fill="none"/>
              <circle cx="28" cy="26" r="17" stroke="url(#f-ring-grad)" strokeWidth="1.5" fill="none" opacity="0.5"/>
              <rect x="10" y="52" width="36" height="8" rx="3" fill="url(#f-ring-grad)"/>
            </svg>
          ),
        },
        {
          value: "dashed-border", label: "Dashed",
          preview: (
            <svg width="52" height="60" viewBox="0 0 52 60" fill="none">
              <defs>
                <linearGradient id="f-dash-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0891b2"/>
                  <stop offset="100%" stopColor="#06b6d4"/>
                </linearGradient>
              </defs>
              <rect x="3" y="3" width="46" height="46" rx="4" stroke="url(#f-dash-grad)" strokeWidth="3" strokeDasharray="5 4"/>
              <rect x="10" y="10" width="32" height="32" rx="2" fill="#cffafe" opacity="0.3"/>
              <rect x="4" y="51" width="44" height="7" rx="3" fill="url(#f-dash-grad)"/>
            </svg>
          ),
        },
        {
          value: "double-border", label: "Double",
          preview: (
            <svg width="52" height="60" viewBox="0 0 52 60" fill="none">
              <defs>
                <linearGradient id="f-double-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b"/>
                  <stop offset="100%" stopColor="#475569"/>
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="48" height="48" rx="3" stroke="url(#f-double-grad)" strokeWidth="3"/>
              <rect x="8" y="8" width="36" height="36" rx="2" stroke="url(#f-double-grad)" strokeWidth="1.5"/>
              <rect x="3" y="52" width="46" height="6" rx="2" fill="url(#f-double-grad)"/>
            </svg>
          ),
        },
        {
          value: "heart-love", label: "Heart",
          preview: (
            <svg width="54" height="60" viewBox="0 0 54 60" fill="none">
              <defs>
                <linearGradient id="f-heart-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f43f5e"/>
                  <stop offset="100%" stopColor="#ec4899"/>
                </linearGradient>
              </defs>
              <path d="M27 46C27 46 4 32 4 18C4 9 10 5 17 7C21 8 25 11 27 15C29 11 33 8 37 7C44 5 50 9 50 18C50 32 27 46 27 46Z" stroke="url(#f-heart-grad)" strokeWidth="2.5" fill="none"/>
              <path d="M27 46C27 46 4 32 4 18C4 9 10 5 17 7C21 8 25 11 27 15C29 11 33 8 37 7C44 5 50 9 50 18C50 32 27 46 27 46Z" fill="url(#f-heart-grad)" opacity="0.12"/>
              <rect x="8" y="52" width="38" height="6" rx="2" fill="url(#f-heart-grad)"/>
            </svg>
          ),
        },
        {
          value: "star-sparkle", label: "Star",
          preview: (
            <svg width="54" height="62" viewBox="0 0 54 62" fill="none">
              <defs>
                <linearGradient id="f-star-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b"/>
                  <stop offset="100%" stopColor="#f97316"/>
                </linearGradient>
              </defs>
              <path d="M27 3L32 18H48L35 28L40 43L27 33L14 43L19 28L6 18H22Z" stroke="url(#f-star-grad)" strokeWidth="2" fill="none"/>
              <path d="M27 3L32 18H48L35 28L40 43L27 33L14 43L19 28L6 18H22Z" fill="url(#f-star-grad)" opacity="0.15"/>
              <path d="M5 5Q5 5 5 8Q5 5 8 5Q5 5 5 2Q5 5 2 5Z" fill="#f59e0b"/>
              <path d="M49 5Q49 5 49 8Q49 5 52 5Q49 5 49 2Q49 5 46 5Z" fill="#f59e0b"/>
              <rect x="7" y="54" width="40" height="6" rx="2" fill="url(#f-star-grad)"/>
            </svg>
          ),
        },
      ],
    },
    {
      category: "Thematic",
      frames: [
        {
          value: "book-cover", label: "Book",
          preview: (
            <svg width="48" height="60" viewBox="0 0 48 60" fill="none">
              <defs>
                <linearGradient id="f-book-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#7c3aed"/>
                  <stop offset="100%" stopColor="#4c1d95"/>
                </linearGradient>
              </defs>
              <rect x="3" y="3" width="42" height="54" rx="3" fill="url(#f-book-grad)"/>
              <rect x="10" y="3" width="35" height="54" rx="2" fill="white" stroke="#e2e8f0" strokeWidth="1"/>
              <rect x="3" y="3" width="8" height="54" rx="2" fill="url(#f-book-grad)"/>
              <line x1="3" y1="12" x2="11" y2="12" stroke="#a78bfa" strokeWidth="1" opacity="0.5"/>
              <line x1="3" y1="26" x2="11" y2="26" stroke="#a78bfa" strokeWidth="1" opacity="0.5"/>
              <line x1="3" y1="40" x2="11" y2="40" stroke="#a78bfa" strokeWidth="1" opacity="0.5"/>
              <rect x="14" y="48" width="28" height="6" rx="2" fill="url(#f-book-grad)" opacity="0.8"/>
            </svg>
          ),
        },
        {
          value: "coffee-cup", label: "Mug",
          preview: (
            <svg width="54" height="60" viewBox="0 0 54 60" fill="none">
              <defs>
                <linearGradient id="f-mug-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#78350f"/>
                  <stop offset="100%" stopColor="#92400e"/>
                </linearGradient>
              </defs>
              <path d="M8 6H40L36 52H12Z" fill="#fef3c7" stroke="url(#f-mug-grad)" strokeWidth="2"/>
              <path d="M40 16C40 16 50 16 50 26C50 36 40 36 40 36" stroke="url(#f-mug-grad)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              <rect x="10" y="44" width="28" height="7" rx="2" fill="url(#f-mug-grad)" opacity="0.85"/>
              <path d="M17 3C17 3 17 0 19 3C19 6 17 9 19 12" stroke="#94a3b8" strokeWidth="1" fill="none" strokeLinecap="round"/>
              <path d="M24 2C24 2 24 -1 26 2C26 5 24 8 26 11" stroke="#94a3b8" strokeWidth="1" fill="none" strokeLinecap="round"/>
            </svg>
          ),
        },
        {
          value: "envelope-mail", label: "Envelope",
          preview: (
            <svg width="58" height="50" viewBox="0 0 58 50" fill="none">
              <defs>
                <linearGradient id="f-env-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563eb"/>
                  <stop offset="100%" stopColor="#0891b2"/>
                </linearGradient>
              </defs>
              <rect x="3" y="8" width="52" height="38" rx="4" fill="white" stroke="url(#f-env-grad)" strokeWidth="2"/>
              <path d="M3 10L29 26L55 10" stroke="url(#f-env-grad)" strokeWidth="2" strokeLinecap="round" fill="none"/>
              <rect x="6" y="40" width="46" height="5" rx="2" fill="url(#f-env-grad)" opacity="0.8"/>
            </svg>
          ),
        },
        {
          value: "shield-badge", label: "Shield",
          preview: (
            <svg width="52" height="62" viewBox="0 0 52 62" fill="none">
              <defs>
                <linearGradient id="f-shield-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#059669"/>
                  <stop offset="100%" stopColor="#0891b2"/>
                </linearGradient>
              </defs>
              <path d="M26 3L4 11V28C4 44 26 56 26 56C26 56 48 44 48 28V11Z" fill="white" stroke="url(#f-shield-grad)" strokeWidth="2.5"/>
              <path d="M26 3L4 11V28C4 44 26 56 26 56C26 56 48 44 48 28V11Z" fill="url(#f-shield-grad)" opacity="0.1"/>
              <rect x="8" y="54" width="36" height="6" rx="2" fill="url(#f-shield-grad)"/>
            </svg>
          ),
        },
      ],
    },
    {
      category: "Tech & Gaming",
      frames: [
        {
          value: "circuit-board", label: "Circuit",
          preview: (
            <svg width="52" height="60" viewBox="0 0 52 60" fill="none">
              <defs>
                <linearGradient id="f-circuit-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#059669"/>
                  <stop offset="100%" stopColor="#047857"/>
                </linearGradient>
              </defs>
              <rect x="3" y="3" width="46" height="46" rx="2" stroke="url(#f-circuit-grad)" strokeWidth="3"/>
              <rect x="9" y="9" width="34" height="34" rx="1" stroke="#059669" strokeWidth="1" opacity="0.4"/>
              <line x1="3" y1="15" x2="16" y2="15" stroke="#059669" strokeWidth="2"/>
              <line x1="3" y1="27" x2="12" y2="27" stroke="#059669" strokeWidth="2"/>
              <line x1="49" y1="15" x2="36" y2="15" stroke="#059669" strokeWidth="2"/>
              <line x1="49" y1="27" x2="38" y2="27" stroke="#059669" strokeWidth="2"/>
              <line x1="15" y1="3" x2="15" y2="14" stroke="#059669" strokeWidth="2"/>
              <line x1="27" y1="3" x2="27" y2="12" stroke="#059669" strokeWidth="2"/>
              <circle cx="16" cy="15" r="3" fill="#059669"/>
              <circle cx="12" cy="27" r="3" fill="#059669"/>
              <circle cx="36" cy="15" r="3" fill="#059669"/>
              <circle cx="38" cy="27" r="3" fill="#059669"/>
              <circle cx="15" cy="14" r="3" fill="#059669"/>
              <circle cx="27" cy="12" r="3" fill="#059669"/>
              <rect x="4" y="51" width="44" height="7" rx="1" fill="url(#f-circuit-grad)"/>
              <line x1="12" y1="55" x2="40" y2="55" stroke="#00ff88" strokeWidth="1.5" opacity="0.8"/>
            </svg>
          ),
        },
        {
          value: "trophy", label: "Trophy",
          preview: (
            <svg width="52" height="64" viewBox="0 0 52 64" fill="none">
              <defs>
                <linearGradient id="f-trophy-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fbbf24"/>
                  <stop offset="50%" stopColor="#d97706"/>
                  <stop offset="100%" stopColor="#fbbf24"/>
                </linearGradient>
              </defs>
              <rect x="3" y="3" width="46" height="50" rx="6" stroke="url(#f-trophy-ring)" strokeWidth="5"/>
              <rect x="11" y="11" width="30" height="30" rx="3" stroke="#fef3c7" strokeWidth="2"/>
              <path d="M12 12L14 15H17L15 17L16 20L12 18L8 20L9 17L7 15H10Z" fill="#fbbf24"/>
              <path d="M40 12L42 15H45L43 17L44 20L40 18L36 20L37 17L35 15H38Z" fill="#fbbf24"/>
              <rect x="19" y="4" width="14" height="8" rx="2" fill="url(#f-trophy-ring)"/>
              <path d="M21 6H31L30 10H22Z" fill="#fbbf24"/>
              <rect x="4" y="56" width="44" height="6" rx="3" fill="url(#f-trophy-ring)"/>
              <line x1="12" y1="59" x2="40" y2="59" stroke="#fef3c7" strokeWidth="1.2" opacity="0.8"/>
            </svg>
          ),
        },
      ],
    },
  ];
'@

# Split the new content into lines
$newLineArray = $newLines -split "`r`n|`n"

# Replace lines 2610 to 2854 (0-indexed)
$before = $lines[0..($startLine-1)]
$after = $lines[$endLine..($lines.Length-1)]

$combined = $before + $newLineArray + $after
[System.IO.File]::WriteAllLines($file, $combined, [System.Text.Encoding]::UTF8)
Write-Host "Done! File updated. Total lines: $($combined.Length)"
