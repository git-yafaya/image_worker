export const ADMIN_STYLES = `
/* ==================== 5 Curated Themes ==================== */
:root,
[data-theme="paper"] {
  color-scheme: light;
  --bg: #f5f0e6;
  --bg-accent: radial-gradient(960px 420px at 15% -10%, rgba(184, 90, 64, 0.08), transparent 62%);
  --surface: #fffdf9;
  --surface-subtle: #faf6ee;
  --surface-hover: #f1eadf;
  --surface-topbar: rgba(245, 240, 230, 0.86);
  --text: #26211d;
  --text-secondary: #5a5048;
  --text-muted: #84786d;
  --border: rgba(38, 33, 29, 0.09);
  --border-strong: rgba(38, 33, 29, 0.17);
  --accent: #b85a40;
  --accent-hover: #9f4931;
  --accent-soft: rgba(184, 90, 64, 0.11);
  --accent-fg: #ffffff;
  --chip-active-bg: #26211d;
  --chip-active-fg: #fffdf9;
  --checker-a: #efe9de;
  --checker-b: #faf6ee;
  --skeleton-a: #ede7dc;
  --skeleton-b: #e2d9ca;
  --danger: #c53030;
  --danger-hover: #9b2c2c;
  --danger-soft: rgba(197, 48, 48, 0.10);
  --success: #2f7d4d;
  --success-soft: rgba(47, 125, 77, 0.12);
  --warn: #b45309;
  --warn-soft: rgba(180, 83, 9, 0.12);
  --card-shadow: 0 2px 10px -3px rgba(38, 33, 29, 0.06);
  --card-hover-shadow: 0 14px 30px -12px rgba(38, 33, 29, 0.16);
}

[data-theme="frost"] {
  color-scheme: light;
  --bg: #eef3f7;
  --bg-accent: radial-gradient(980px 460px at 80% -12%, rgba(125, 179, 212, 0.18), transparent 64%);
  --surface: #fafcfe;
  --surface-subtle: #f2f7fa;
  --surface-hover: #e5eef5;
  --surface-topbar: rgba(238, 243, 247, 0.86);
  --text: #1c2a38;
  --text-secondary: #44586c;
  --text-muted: #6e8296;
  --border: rgba(28, 42, 56, 0.09);
  --border-strong: rgba(28, 42, 56, 0.16);
  --accent: #4a7c9b;
  --accent-hover: #3a6784;
  --accent-soft: rgba(74, 124, 155, 0.12);
  --accent-fg: #ffffff;
  --chip-active-bg: #1c2a38;
  --chip-active-fg: #fafcfe;
  --checker-a: #e6eef4;
  --checker-b: #f4f8fb;
  --skeleton-a: #e5edf4;
  --skeleton-b: #d6e3ee;
  --danger: #d1384b;
  --danger-hover: #b1293a;
  --danger-soft: rgba(209, 56, 75, 0.10);
  --success: #1f7a67;
  --success-soft: rgba(31, 122, 103, 0.12);
  --warn: #b46914;
  --warn-soft: rgba(180, 105, 20, 0.12);
  --card-shadow: 0 2px 10px -3px rgba(28, 42, 56, 0.06);
  --card-hover-shadow: 0 14px 32px -12px rgba(28, 42, 56, 0.16);
}

[data-theme="citrus"] {
  color-scheme: light;
  --bg: #fdf8f1;
  --bg-accent: radial-gradient(960px 440px at 50% -15%, rgba(235, 134, 62, 0.14), transparent 64%);
  --surface: #ffffff;
  --surface-subtle: #fcf4ea;
  --surface-hover: #f7eadb;
  --surface-topbar: rgba(253, 248, 241, 0.88);
  --text: #2e2018;
  --text-secondary: #624a3c;
  --text-muted: #907666;
  --border: rgba(46, 32, 24, 0.09);
  --border-strong: rgba(46, 32, 24, 0.16);
  --accent: #e06d2b;
  --accent-hover: #c5591b;
  --accent-soft: rgba(224, 109, 43, 0.12);
  --accent-fg: #ffffff;
  --chip-active-bg: #e06d2b;
  --chip-active-fg: #ffffff;
  --checker-a: #f5ebe0;
  --checker-b: #fcf7f0;
  --skeleton-a: #f4e8da;
  --skeleton-b: #ead7c3;
  --danger: #cf3434;
  --danger-hover: #a82424;
  --danger-soft: rgba(207, 52, 52, 0.10);
  --success: #2b7a4b;
  --success-soft: rgba(43, 122, 75, 0.12);
  --warn: #b45309;
  --warn-soft: rgba(180, 83, 9, 0.12);
  --card-shadow: 0 2px 10px -3px rgba(46, 32, 24, 0.06);
  --card-hover-shadow: 0 14px 32px -12px rgba(180, 85, 32, 0.18);
}

[data-theme="fir"] {
  color-scheme: light;
  --bg: #eef3f0;
  --bg-accent: radial-gradient(960px 440px at 20% -12%, rgba(45, 106, 86, 0.11), transparent 64%);
  --surface: #fafdfb;
  --surface-subtle: #f1f6f3;
  --surface-hover: #e4ede8;
  --surface-topbar: rgba(238, 243, 240, 0.88);
  --text: #182924;
  --text-secondary: #3f5850;
  --text-muted: #677f77;
  --border: rgba(24, 41, 36, 0.09);
  --border-strong: rgba(24, 41, 36, 0.16);
  --accent: #2d6a56;
  --accent-hover: #215242;
  --accent-soft: rgba(45, 106, 86, 0.12);
  --accent-fg: #ffffff;
  --chip-active-bg: #182924;
  --chip-active-fg: #fafdfb;
  --checker-a: #e5eee9;
  --checker-b: #f4f8f6;
  --skeleton-a: #e3ece7;
  --skeleton-b: #d4e2da;
  --danger: #c83745;
  --danger-hover: #a22733;
  --danger-soft: rgba(200, 55, 69, 0.10);
  --success: #1f7a52;
  --success-soft: rgba(31, 122, 82, 0.12);
  --warn: #b46914;
  --warn-soft: rgba(180, 105, 20, 0.12);
  --card-shadow: 0 2px 10px -3px rgba(24, 41, 36, 0.06);
  --card-hover-shadow: 0 14px 32px -12px rgba(24, 41, 36, 0.16);
}

[data-theme="cyber"] {
  color-scheme: dark;
  --bg: #0a0b10;
  --bg-accent:
    radial-gradient(760px 380px at 12% -10%, rgba(0, 229, 255, 0.13), transparent 60%),
    radial-gradient(680px 380px at 88% -8%, rgba(255, 46, 147, 0.12), transparent 60%);
  --surface: #12141f;
  --surface-subtle: #181b2a;
  --surface-hover: #21253a;
  --surface-topbar: rgba(10, 11, 16, 0.84);
  --text: #eef2ff;
  --text-secondary: #b7c1dc;
  --text-muted: #7c87a6;
  --border: rgba(0, 229, 255, 0.16);
  --border-strong: rgba(0, 229, 255, 0.30);
  --accent: #00e5ff;
  --accent-hover: #38efff;
  --accent-soft: rgba(0, 229, 255, 0.13);
  --accent-fg: #071018;
  --chip-active-bg: #00e5ff;
  --chip-active-fg: #071018;
  --checker-a: #181c2c;
  --checker-b: #121521;
  --skeleton-a: #181b2b;
  --skeleton-b: #232840;
  --danger: #ff3b7f;
  --danger-hover: #e12669;
  --danger-soft: rgba(255, 59, 127, 0.15);
  --success: #22e58b;
  --success-soft: rgba(34, 229, 139, 0.15);
  --warn: #ffb020;
  --warn-soft: rgba(255, 176, 32, 0.16);
  --card-shadow: 0 4px 16px -4px rgba(0, 0, 0, 0.45);
  --card-hover-shadow: 0 14px 32px -10px rgba(0, 229, 255, 0.18), 0 0 0 1px rgba(255, 46, 147, 0.25);
}

* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  min-height: 100%;
  background: var(--bg-accent), var(--bg);
  background-attachment: fixed;
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  -webkit-font-smoothing: antialiased;
  transition: background-color 0.22s ease, color 0.22s ease;
}

button, input {
  font-family: inherit;
}

.hidden {
  display: none !important;
}

/* ==================== Auth View ==================== */
.auth-wrap {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
}

.auth-card {
  width: 100%;
  max-width: 396px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 34px 28px 28px;
  box-shadow: var(--card-hover-shadow);
}

.auth-card h1 {
  margin: 0 0 6px;
  font-size: 21px;
  font-weight: 660;
  letter-spacing: -0.02em;
}

.auth-card .subtitle {
  margin: 0 0 22px;
  font-size: 13.5px;
  color: var(--text-muted);
  line-height: 1.6;
}

.field {
  margin-bottom: 16px;
}

.field label {
  display: block;
  margin-bottom: 7px;
  font-size: 13px;
  font-weight: 550;
  color: var(--text-secondary);
}

.input-password-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.input-password-wrap .input {
  padding-right: 42px;
}

.eye-btn {
  position: absolute;
  right: 5px;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  border-radius: 8px;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.eye-btn:hover {
  color: var(--text);
  background: var(--surface-hover);
}

.input {
  width: 100%;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  background: var(--surface);
  color: var(--text);
  font-size: 13.5px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.input::placeholder {
  color: var(--text-muted);
  opacity: 0.75;
}

.input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.alert {
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 13px;
  line-height: 1.55;
  margin-bottom: 16px;
}

.alert-error {
  background: var(--danger-soft);
  color: var(--danger);
  border: 1px solid var(--danger);
}

.auth-tip {
  margin: 18px 0 0;
  font-size: 12px;
  color: var(--text-muted);
  line-height: 1.65;
}

.auth-tip code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11.5px;
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--surface-hover);
  color: var(--text-secondary);
}

/* ==================== Buttons ==================== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid transparent;
  font-size: 13px;
  font-weight: 560;
  cursor: pointer;
  text-decoration: none;
  transition: transform 0.12s ease, background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
  white-space: nowrap;
  user-select: none;
}

.btn:active:not(:disabled) {
  transform: scale(0.98);
}

.btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.btn-primary {
  background: var(--accent);
  color: var(--accent-fg);
}

.btn-primary:hover:not(:disabled) {
  background: var(--accent-hover);
}

.btn-secondary {
  background: var(--surface);
  color: var(--text-secondary);
  border-color: var(--border-strong);
}

.btn-secondary:hover:not(:disabled) {
  background: var(--surface-hover);
  color: var(--text);
}

.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
}

.btn-ghost:hover:not(:disabled) {
  background: var(--surface-hover);
  color: var(--text);
}

.btn-soft {
  background: var(--accent-soft);
  color: var(--accent);
}

.btn-soft:hover:not(:disabled) {
  filter: brightness(0.95);
}

.btn-success-soft {
  background: var(--success-soft);
  color: var(--success);
}

.btn-danger {
  background: var(--danger);
  color: #ffffff;
}

.btn-danger:hover:not(:disabled) {
  background: var(--danger-hover);
}

.btn-sm {
  height: 30px;
  padding: 0 10px;
  font-size: 12px;
  border-radius: 8px;
}

.btn-full {
  width: 100%;
  height: 40px;
}

/* ==================== Topbar & Theme Switcher ==================== */
.topbar {
  position: sticky;
  top: 0;
  z-index: 30;
  background: var(--surface-topbar);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border);
}

.topbar-inner {
  max-width: 1360px;
  margin: 0 auto;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}

.brand {
  font-size: 17px;
  font-weight: 680;
  letter-spacing: -0.02em;
  color: var(--text);
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.theme-switcher {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  border-radius: 999px;
  background: var(--surface);
  border: 1px solid var(--border);
}

.theme-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 520;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
  white-space: nowrap;
}

.theme-pill:hover {
  background: var(--surface-hover);
  color: var(--text);
}

.theme-pill.active {
  background: var(--chip-active-bg);
  color: var(--chip-active-fg);
}

.theme-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  flex-shrink: 0;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 7px;
}

/* ==================== Main Container ==================== */
.container {
  max-width: 1360px;
  margin: 0 auto;
  padding: 18px 24px 56px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* ==================== Upload Strip ==================== */
.upload-panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 12px 14px;
  box-shadow: var(--card-shadow);
}

.dropzone {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 11px 14px;
  border-radius: 12px;
  border: 1.5px dashed var(--border-strong);
  background: var(--surface-subtle);
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.dropzone:hover,
.dropzone.dragover {
  border-color: var(--accent);
  background: var(--surface-hover);
}

.dropzone-title {
  margin: 0 0 2px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text);
}

.dropzone-desc {
  margin: 0;
  font-size: 12px;
  color: var(--text-muted);
}

.upload-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.folder-input-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  padding: 0 11px;
  height: 36px;
}

.folder-input-wrap:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.folder-input-wrap svg {
  color: var(--text-muted);
  flex-shrink: 0;
}

.folder-input-wrap input {
  border: none;
  outline: none;
  font-size: 13px;
  width: 152px;
  background: transparent;
  color: var(--text);
}

.upload-queue {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.upload-queue-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  font-weight: 550;
  color: var(--text-secondary);
}

.upload-item {
  border: 1px solid var(--border);
  border-radius: 11px;
  padding: 10px 12px;
  background: var(--surface-subtle);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.upload-item-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.upload-item-name {
  font-size: 13px;
  font-weight: 560;
  word-break: break-all;
}

.upload-item-meta {
  font-size: 11.5px;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.upload-status {
  font-size: 11.5px;
  font-weight: 550;
  padding: 3px 9px;
  border-radius: 999px;
}

.status-uploading { background: var(--accent-soft); color: var(--accent); }
.status-success { background: var(--success-soft); color: var(--success); }
.status-conflict { background: var(--warn-soft); color: var(--warn); }
.status-error { background: var(--danger-soft); color: var(--danger); }

.progress-track {
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: var(--border);
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: var(--accent);
  border-radius: 999px;
  transition: width 0.15s ease;
}

.upload-item-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.rename-inline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  width: 100%;
}

.rename-inline .input {
  height: 32px;
  flex: 1;
  min-width: 180px;
  font-size: 13px;
}

/* ==================== Global Drag Overlay ==================== */
.drag-overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(10, 11, 16, 0.45);
  backdrop-filter: blur(6px);
  display: grid;
  place-items: center;
  padding: 24px;
  pointer-events: none;
}

.drag-overlay-box {
  width: 100%;
  max-width: 400px;
  padding: 32px 26px;
  border-radius: 18px;
  background: var(--surface);
  border: 1.5px dashed var(--accent);
  text-align: center;
  box-shadow: var(--card-hover-shadow);
}

.drag-overlay-box h3 {
  margin: 0 0 6px;
  font-size: 17px;
  font-weight: 620;
}

.drag-overlay-box p {
  margin: 0;
  font-size: 13px;
  color: var(--text-muted);
}

/* ==================== Classification & Search Bar ==================== */
.filter-panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 14px 16px;
  box-shadow: var(--card-shadow);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.filter-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.search-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 260px;
  flex-wrap: wrap;
}

.search-box {
  position: relative;
  flex: 1;
  min-width: 200px;
  display: flex;
  align-items: center;
}

.search-box svg {
  position: absolute;
  left: 11px;
  color: var(--text-muted);
  pointer-events: none;
}

.search-box .input {
  height: 36px;
  padding-left: 34px;
}

.prefix-form {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 0.9;
  min-width: 220px;
}

.category-rows {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid var(--border);
}

.category-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.category-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
  white-space: nowrap;
  min-width: 42px;
}

.chip-scroll {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
  scrollbar-width: none;
  padding-bottom: 1px;
}

.chip-scroll::-webkit-scrollbar {
  display: none;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 27px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  background: var(--surface-subtle);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.chip:hover {
  background: var(--surface-hover);
  color: var(--text);
}

.chip.active {
  background: var(--chip-active-bg);
  border-color: var(--chip-active-bg);
  color: var(--chip-active-fg);
}

.chip-count {
  font-size: 11px;
  opacity: 0.72;
  font-variant-numeric: tabular-nums;
}

.scope-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

/* ==================== Waterfall Masonry Layout ==================== */
.masonry-grid {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  width: 100%;
}

.masonry-col {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.img-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--card-shadow);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.img-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--card-hover-shadow);
  border-color: var(--border-strong);
}

.thumb-box {
  position: relative;
  width: 100%;
  min-height: 120px;
  background:
    linear-gradient(45deg, var(--checker-a) 25%, transparent 25%),
    linear-gradient(-45deg, var(--checker-a) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, var(--checker-a) 75%),
    linear-gradient(-45deg, transparent 75%, var(--checker-a) 75%);
  background-size: 16px 16px;
  background-position: 0 0, 0 8px, 8px -8px, -8px 0;
  background-color: var(--checker-b);
  overflow: hidden;
  cursor: pointer;
}

.thumb-box.is-loaded {
  min-height: 0;
  height: auto !important;
}

.thumb-box img {
  width: 100%;
  height: auto;
  display: block;
  opacity: 0;
  transition: opacity 0.28s ease, transform 0.35s ease;
}

.thumb-box img.loaded {
  opacity: 1;
}

.img-card:hover .thumb-box img.loaded {
  transform: scale(1.02);
}

.thumb-skeleton {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, var(--skeleton-a) 25%, var(--skeleton-b) 50%, var(--skeleton-a) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.25s infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.thumb-top-tags {
  position: absolute;
  left: 8px;
  right: 8px;
  top: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  pointer-events: none;
}

.thumb-pill {
  max-width: 72%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 10.5px;
  font-weight: 550;
  padding: 3px 7px;
  border-radius: 6px;
  background: rgba(15, 17, 22, 0.66);
  color: #f8fafc;
  backdrop-filter: blur(6px);
}

.thumb-badge {
  position: absolute;
  left: 8px;
  bottom: 8px;
  font-size: 11px;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 7px;
  background: rgba(15, 17, 22, 0.78);
  color: #ffffff;
  backdrop-filter: blur(6px);
}

.card-body {
  padding: 11px 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.card-title {
  font-size: 13px;
  font-weight: 580;
  color: var(--text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.card-actions {
  display: flex;
  align-items: center;
  gap: 5px;
}

.card-actions .btn-copy-main {
  flex: 1;
  min-width: 0;
  height: 30px;
  padding: 0 8px;
  font-size: 12px;
  border-radius: 8px;
}

.icon-action {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--surface-subtle);
  color: var(--text-secondary);
  display: inline-grid;
  place-items: center;
  cursor: pointer;
  text-decoration: none;
  flex-shrink: 0;
  transition: all 0.15s ease;
}

.icon-action:hover {
  background: var(--surface-hover);
  color: var(--text);
  border-color: var(--border-strong);
}

.icon-action.danger:hover {
  background: var(--danger-soft);
  color: var(--danger);
  border-color: var(--danger);
}

.icon-action.md-btn {
  width: auto;
  padding: 0 7px;
  font-size: 11px;
  font-weight: 600;
}

/* Skeleton Waterfall Cards */
.skeleton-line {
  height: 12px;
  border-radius: 6px;
  background: linear-gradient(90deg, var(--skeleton-a) 25%, var(--skeleton-b) 50%, var(--skeleton-a) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.25s infinite;
}

/* ==================== Empty & Pagination ==================== */
.empty-state {
  background: var(--surface);
  border: 1px dashed var(--border-strong);
  border-radius: 16px;
  padding: 52px 24px;
  text-align: center;
  color: var(--text-muted);
}

.empty-state h3 {
  margin: 0 0 6px;
  font-size: 15.5px;
  font-weight: 600;
  color: var(--text);
}

.empty-state p {
  margin: 0 0 18px;
  font-size: 13.5px;
}

.pagination-bar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 14px 0 6px;
}

.pagination-info {
  font-size: 12px;
  color: var(--text-muted);
}

/* ==================== Modals ==================== */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(10, 11, 16, 0.56);
  backdrop-filter: blur(5px);
  display: grid;
  place-items: center;
  padding: 18px;
}

.modal-card {
  width: 100%;
  max-width: 430px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 24px;
  box-shadow: var(--card-hover-shadow);
}

.modal-card h2 {
  margin: 0 0 8px;
  font-size: 17.5px;
  font-weight: 650;
}

.modal-desc {
  margin: 0 0 16px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-muted);
}

.modal-desc code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--surface-hover);
  color: var(--text-secondary);
}

.filename-box {
  background: var(--surface-subtle);
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  padding: 10px 12px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 13px;
  word-break: break-all;
  margin-bottom: 16px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 18px;
}

/* Lightbox */
.lightbox-card {
  max-width: 980px;
  padding: 14px;
  background: #111319;
  color: #f8fafc;
  border-color: rgba(255, 255, 255, 0.12);
}

.lightbox-stage {
  position: relative;
  width: 100%;
  height: min(72vh, 680px);
  background: #07080c;
  border-radius: 12px;
  display: grid;
  place-items: center;
  overflow: hidden;
  margin-bottom: 12px;
}

.lightbox-stage img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  display: block;
}

.lightbox-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 38px;
  height: 38px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(17, 19, 25, 0.70);
  color: #ffffff;
  display: grid;
  place-items: center;
  cursor: pointer;
}

.lightbox-nav:hover {
  background: rgba(255, 255, 255, 0.20);
}

.lightbox-nav.prev { left: 12px; }
.lightbox-nav.next { right: 12px; }

.lightbox-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding: 2px 4px;
}

.lightbox-title {
  font-size: 13.5px;
  font-weight: 580;
  color: #f8fafc;
  word-break: break-all;
}

.lightbox-meta {
  font-size: 12px;
  color: #94a3b8;
  margin-top: 2px;
}

.lightbox-btn {
  background: rgba(255, 255, 255, 0.10);
  color: #f8fafc;
  border-color: rgba(255, 255, 255, 0.14);
}

.lightbox-btn:hover {
  background: rgba(255, 255, 255, 0.18);
}

/* ==================== Toast ==================== */
.toast-container {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 100;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 340px;
}

.toast {
  background: var(--text);
  color: var(--surface);
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 500;
  box-shadow: var(--card-hover-shadow);
  animation: fadeInUp 0.18s ease;
}

.toast-success { background: #14532d; color: #ffffff; }
.toast-error { background: #991b1b; color: #ffffff; }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ==================== Mobile Responsive ==================== */
@media (max-width: 820px) {
  .topbar-inner {
    padding: 10px 14px;
    gap: 8px;
  }
  .topbar-right {
    width: 100%;
    justify-content: space-between;
  }
  .theme-switcher {
    overflow-x: auto;
    max-width: 100%;
    scrollbar-width: none;
  }
  .theme-switcher::-webkit-scrollbar {
    display: none;
  }
  .topbar-actions .btn-text-hide-sm {
    display: none;
  }
  .topbar-actions .btn {
    height: 33px;
    padding: 0 10px;
    font-size: 12.5px;
  }
  .container {
    padding: 12px 14px 36px;
    gap: 14px;
  }
  .upload-panel, .filter-panel {
    padding: 12px;
  }
  .dropzone {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
  .upload-controls {
    flex-direction: column;
    align-items: stretch;
  }
  .folder-input-wrap input {
    width: 100%;
    flex: 1;
  }
  .search-row, .search-box, .prefix-form {
    min-width: 0;
    width: 100%;
    flex: 1 1 100%;
  }
  .masonry-grid {
    gap: 10px;
  }
  .masonry-col {
    gap: 10px;
  }
  .card-body {
    padding: 9px;
    gap: 7px;
  }
  .card-title {
    font-size: 12px;
  }
  .icon-action.md-btn {
    display: none;
  }
  .toast-container {
    left: 14px;
    right: 14px;
    bottom: 14px;
    max-width: none;
  }
}
`;
