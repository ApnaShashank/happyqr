const fs = require('fs');
const path = require('path');

const targetPath = path.join(__dirname, '..', 'src', 'components', 'QRGenerator.tsx');
let code = fs.readFileSync(targetPath, 'utf8');

const startToken = '{/* ── Mobile Floating QR Preview ── */}';
const endToken = '{/* ── Main Generator Grid ── */}';

const startIndex = code.indexOf(startToken);
const endIndex = code.indexOf(endToken);

if (startIndex !== -1 && endIndex !== -1) {
  const replacement = `/* ── Mobile Sticky Download Bar (while editing controls) ── */}
      {isMobileView && (
        <aside className="mobile-sticky-preview-bar" aria-label="Quick download bar">
          <button
            type="button"
            className="mobile-sticky-thumb"
            onClick={() => {
              const el = document.getElementById("qr-preview-panel");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            title="Scroll down to full preview"
            aria-label="Scroll down to full preview"
          >
            {qrDataUrl ? (
              <img src={qrDataUrl} alt="QR Thumbnail" width={38} height={38} style={{ objectFit: "contain", borderRadius: "6px" }} />
            ) : (
              <div style={{ width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div className="spinner" style={{ width: 18, height: 18 }} />
              </div>
            )}
          </button>
          <div className="mobile-sticky-info">
            <span className="mobile-sticky-title">Ready to Export</span>
            <span className="mobile-sticky-sub">{contentType.toUpperCase()} · {customStyle.downloadSize}px</span>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm mobile-sticky-dl-btn"
            disabled={!qrDataUrl}
            onClick={handleDownloadPNG}
          >
            <Download size={14} />
            <span>Download</span>
          </button>
        </aside>
      )}

      {`;

  code = code.slice(0, startIndex + 3) + replacement + code.slice(endIndex);
  fs.writeFileSync(targetPath, code, 'utf8');
  console.log('✓ Replaced mobile preview in QRGenerator successfully!');
} else {
  console.error('Tokens not found:', { startIndex, endIndex });
}
