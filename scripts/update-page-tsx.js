const fs = require('fs');
const path = require('path');

const pagePath = path.join(__dirname, '..', 'src', 'app', 'page.tsx');
let code = fs.readFileSync(pagePath, 'utf8');

// Ensure Link and UserIcon are imported
if (!code.includes('import Link from "next/link";')) {
  code = 'import Link from "next/link";\n' + code;
}
if (!code.includes('LogoMark')) {
  code = code.replace(
    'import Navbar from "@/components/Navbar";',
    'import Navbar, { LogoMark } from "@/components/Navbar";'
  );
}
if (!code.includes('User as UserIcon')) {
  code = code.replace(
    'import { \n  Palette,',
    'import { \n  Palette, \n  User as UserIcon,'
  );
}

// Replace the SEOContentBlock function
const startToken = 'function SEOContentBlock() {';
const endToken = 'export default function Home() {';
const startIndex = code.indexOf(startToken);
const endIndex = code.indexOf(endToken);

if (startIndex !== -1 && endIndex !== -1) {
  const newContent = `function SEOContentBlock() {
  return (
    <section className="seo-content-block" aria-label="About HappyQR">
      {/* ── Features Grid ───────────────────────────────────── */}
      <div className="seo-section">
        <div className="hero-eyebrow" style={{ marginBottom: "16px" }}>
          <Sparkles size={12} /> Why HappyQR
        </div>
        <h2 className="seo-heading">
          The Most Powerful Free <span className="highlight" style={{ color: "var(--accent)" }}>QR Code Generator</span> Online
        </h2>
        <p className="seo-subheading">
          Design professional QR codes with complete customization. Free to use,
          no watermarks, no signup required — just beautiful, scannable QR codes
          that represent your brand.
        </p>
        <div className="features-grid" role="list">
          {FEATURES.map((f, i) => (
            <article key={i} className="feature-card" role="listitem">
              <div className="feature-icon-chip" aria-hidden="true">
                {f.icon}
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
              {f.link && (
                <Link href={f.link} className="feature-action-link">
                  Create now →
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* ── How-To Steps ────────────────────────────────────── */}
      <div className="seo-section seo-section-alt">
        <div className="hero-eyebrow" style={{ marginBottom: "16px" }}>
          <Sparkles size={12} /> Getting Started
        </div>
        <h2 className="seo-heading">
          Create a Custom QR Code in <span className="highlight" style={{ color: "var(--accent)" }}>3 Simple Steps</span>
        </h2>
        <p className="seo-subheading">
          No design experience required. Go from idea to a print-ready QR code
          in under 60 seconds.
        </p>
        <div className="steps-timeline" role="list">
          {HOW_TO_STEPS.map((s, i) => (
            <div key={i} className="step-card" role="listitem">
              <div className="step-ghost-number" aria-hidden="true">{s.step}</div>
              <span className="step-eyebrow">STEP {s.step}</span>
              <h3 className="step-title">{s.title}</h3>
              <p className="step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── FAQ ─────────────────────────────────────────────── */}
      <div className="seo-section">
        <div className="hero-eyebrow" style={{ marginBottom: "16px" }}>
          <Sparkles size={12} /> FAQs
        </div>
        <h2 className="seo-heading">
          Frequently Asked <span className="highlight" style={{ color: "var(--accent)" }}>Questions</span>
        </h2>
        <p className="seo-subheading">
          Everything you need to know about generating, downloading and using
          your QR codes.
        </p>
        <FAQAccordion />
      </div>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="site-footer" role="contentinfo">
        <div className="footer-module-field" aria-hidden="true" />
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <LogoMark size={28} />
              <span className="navbar-wordmark" style={{ fontSize: "20px" }}>
                Happy<span className="navbar-wordmark-accent">QR</span>
              </span>
            </div>
            <p className="footer-tagline">
              Free, high-resolution QR code generator with logo embedding and vector SVG downloads. No watermarks. Never expires.
            </p>
            <div className="footer-badges">
              <span className="footer-badge" style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <CheckCircle size={12} style={{ color: "var(--success)" }} /> Free Forever
              </span>
              <span className="footer-badge" style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <Ban size={12} style={{ color: "var(--error)" }} /> No Watermark
              </span>
              <span className="footer-badge" style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <Zap size={12} style={{ color: "var(--warning)" }} /> Instant Vector SVG
              </span>
            </div>
          </div>
          <div className="footer-links-group">
            <h4 className="footer-links-title">QR Code Types</h4>
            <ul className="footer-links">
              <li><Link href="/url-qr-code-generator">URL / Website QR Code</Link></li>
              <li><Link href="/wifi-qr-code-generator">WiFi QR Code</Link></li>
              <li><Link href="/vcard-qr-code-generator">vCard Contact QR Code</Link></li>
              <li><Link href="/email-qr-code-generator">Email QR Code</Link></li>
              <li><Link href="/phone-qr-code-generator">Phone Number QR Code</Link></li>
              <li><Link href="/pdf-qr-code-generator">PDF Document QR Code</Link></li>
              <li><Link href="/audio-qr-code-generator">Audio File QR Code</Link></li>
              <li><Link href="/text-qr-code-generator">Plain Text QR Code</Link></li>
            </ul>
          </div>
          <div className="footer-links-group">
            <h4 className="footer-links-title">Design Features</h4>
            <ul className="footer-links">
              <li><Link href="/bulk-qr-code-generator">Bulk QR Generation (100x)</Link></li>
              <li><Link href="/qr-code-generator-with-logo">Logo &amp; Brand Embedding</Link></li>
              <li><Link href="/url-qr-code-generator">Custom Module Shapes</Link></li>
              <li><Link href="/url-qr-code-generator">Corner &amp; Eye Styles</Link></li>
              <li><Link href="/url-qr-code-generator">Color Gradients</Link></li>
              <li><Link href="/url-qr-code-generator">Frames &amp; Labels</Link></li>
            </ul>
          </div>
          <div className="footer-links-group">
            <h4 className="footer-links-title">Download Formats</h4>
            <ul className="footer-links">
              <li><Link href="/url-qr-code-generator">SVG — Scalable Vector</Link></li>
              <li><Link href="/url-qr-code-generator">PNG — 2048px (HD Print)</Link></li>
              <li><Link href="/url-qr-code-generator">PNG — 1024px (Standard)</Link></li>
              <li><Link href="/url-qr-code-generator">PNG — 512px (Web)</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} HappyQR — Free QR Code Generator. All rights reserved.
          </p>
          <div className="footer-legal-links" style={{ display: "flex", gap: "16px", marginTop: "8px", marginBottom: "8px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/about" className="hover-underline">About Us</Link>
            <Link href="/privacy" className="hover-underline">Privacy Policy</Link>
            <Link href="/terms" className="hover-underline">Terms of Service</Link>
          </div>
          <p className="footer-note" style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>
            Built with precision for creators, marketers, and businesses. Static QR codes never expire.
          </p>
        </div>
      </footer>
    </section>
  );
}

`;

  code = code.slice(0, startIndex) + newContent + code.slice(endIndex);

  // Update FEATURES array links
  code = code.replace(
    'title: "Custom Shapes & Colors",\n    desc: "Choose from 9 module shapes, 6 corner styles, solid colors or gradients. No other free tool matches this level of design control.",\n  },',
    'title: "Custom Shapes & Colors",\n    desc: "Choose from 9 module shapes, 6 corner styles, solid colors or gradients. Complete design control.",\n    link: "/url-qr-code-generator",\n  },'
  );
  code = code.replace(
    'title: "Logo & Brand Embedding",\n    desc: "Embed your company logo at the center with adjustable size, padding, and corner radius. Error correction ensures your QR stays scannable.",\n  },',
    'title: "Logo & Brand Embedding",\n    desc: "Embed your company logo at the center with adjustable size, padding, and corner radius. Error correction ensures your QR stays scannable.",\n    link: "/qr-code-generator-with-logo",\n  },'
  );
  code = code.replace(
    'title: "Bulk Generate 100 QR Codes",\n    desc: "Paste or upload a list of URLs and generate up to 100 QR codes simultaneously. Download all in one click — perfect for campaigns and print runs.",\n  },',
    'title: "Bulk Generate 100 QR Codes",\n    desc: "Paste or upload a list of URLs and generate up to 100 QR codes simultaneously. Download all in one click — perfect for campaigns and print runs.",\n    link: "/bulk-qr-code-generator",\n  },'
  );
  code = code.replace(
    'title: "WiFi, vCard & More Formats",\n    desc: "Generate QR codes for WiFi networks, contacts (vCard), email, phone numbers, PDF documents, and audio files hosted in the cloud.",\n  },',
    'title: "WiFi QR Code Generator",\n    desc: "Generate QR codes for WiFi networks with WPA, WPA2, or WEP. Connect guests instantly without typing passwords.",\n    link: "/wifi-qr-code-generator",\n  },'
  );

  fs.writeFileSync(pagePath, code, 'utf8');
  console.log('✓ Successfully updated src/app/page.tsx with new SEO layout & links!');
} else {
  console.error('Could not find tokens in page.tsx:', { startIndex, endIndex });
}
