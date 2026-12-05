export const ADMIN_STYLES = `
:root {
  color-scheme: light;
  --bg: #f4f5f7;
  --surface: #ffffff;
  --surface-glass: rgba(255, 255, 255, 0.84);
  --surface-subtle: #f8fafc;
  --surface-hover: #f1f5f9;
  --text: #0f172a;
  --text-secondary: #334155;
  --text-muted: #64748b;
  --border: rgba(15, 23, 42, 0.08);
  --border-strong: rgba(15, 23, 42, 0.14);
  --primary: #4f46e5;
  --primary-hover: #4338ca;
  --primary-soft: rgba(79, 70, 229, 0.09);
  --ink: #0f172a;
  --ink-hover: #1e293b;
  --danger: #e11d48;
  --danger-hover: #be123c;
  --danger-soft: rgba(225, 29, 72, 0.08);
  --success: #059669;
  --success-soft: rgba(5, 150, 105, 0.10);
  --warn: #d97706;
  --warn-soft: rgba(217, 119, 6, 0.11);
  --radius-xl: 20px;
  --radius-lg: 16px;
  --radius-md: 12px;
  --radius-sm: 9px;
  --shadow-xs: 0 1px 2px rgba(15, 23, 42, 0.04);
  --shadow-sm: 0 4px 14px -4px rgba(15, 23, 42, 0.06);
  --shadow-md: 0 14px 34px -10px rgba(15, 23, 42, 0.12);
  --shadow-lg: 0 26px 64px -16px rgba(15, 23, 42, 0.24);
}

* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  min-height: 100%;
  background:
    radial-gradient(1000px 440px at 50% -120px, rgba(79, 70, 229, 0.08), transparent 65%),
    var(--bg);
  background-attachment: fixed;
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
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
  max-width: 400px;
  background: var(--surface-glass);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border);
  border-radius: 24px;
  padding: 34px 28px 28px;
  box-shadow: var(--shadow-md);
}

.auth-logo {
  width: 50px;
  height: 50px;
  border-radius: 15px;
  background: linear-gradient(135deg, #111827 0%, #312e81 100%);
  color: #ffffff;
  display: grid;
  place-items: center;
  margin-bottom: 18px;
  box-shadow: 0 10px 24px -8px rgba(49, 46, 129, 0.45);
}

.auth-card h1 {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 680;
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
  right: 6px;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  border-radius: 8px;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: color 0.15s ease, background 0.15s ease;
}

.eye-btn:hover {
  color: var(--text);
  background: var(--surface-hover);
}

.input {
  width: 100%;
  height: 42px;
  padding: 0 13px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  background: var(--surface);
  color: var(--text);
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}

.input::placeholder {
  color: #94a3b8;
}

.input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3.5px rgba(79, 70, 229, 0.14);
}

.alert {
  padding: 11px 13px;
  border-radius: var(--radius-md);
  font-size: 13px;
  line-height: 1.55;
  margin-bottom: 16px;
}

.alert-error {
  background: var(--danger-soft);
  color: var(--danger);
  border: 1px solid rgba(225, 29, 72, 0.18);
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
  height: 38px;
  padding: 0 15px;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  font-size: 13.5px;
  font-weight: 550;
  cursor: pointer;
  text-decoration: none;
  transition: transform 0.12s ease, background 0.15s ease, border-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
  white-space: nowrap;
  user-select: none;
}

.btn:active:not(:disabled) {
  transform: scale(0.98);
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background: var(--primary);
  color: #ffffff;
  box-shadow: 0 6px 16px -6px rgba(79, 70, 229, 0.55);
}

.btn-primary:hover:not(:disabled) {
  background: var(--primary-hover);
  box-shadow: 0 8px 20px -6px rgba(79, 70, 229, 0.65);
}

.btn-ink {
  background: var(--ink);
  color: #ffffff;
  box-shadow: 0 6px 16px -6px rgba(15, 23, 42, 0.35);
}

.btn-ink:hover:not(:disabled) {
  background: var(--ink-hover);
}

.btn-secondary {
  background: var(--surface);
  color: var(--text-secondary);
  border-color: var(--border-strong);
  box-shadow: var(--shadow-xs);
}

.btn-secondary:hover:not(:disabled) {
  background: var(--surface-subtle);
  color: var(--text);
  border-color: rgba(15, 23, 42, 0.22);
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
  background: var(--primary-soft);
  color: var(--primary);
}

.btn-soft:hover:not(:disabled) {
  background: rgba(79, 70, 229, 0.15);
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
  height: 32px;
  padding: 0 11px;
  font-size: 12.5px;
  border-radius: var(--radius-sm);
}

.btn-icon {
  width: 32px;
  height: 32px;
  padding: 0;
  border-radius: var(--radius-sm);
}

.btn-full {
  width: 100%;
  height: 42px;
}

/* ==================== Topbar ==================== */
.topbar {
  position: sticky;
  top: 0;
  z-index: 30;
  background: rgba(244, 245, 247, 0.80);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border);
}

.topbar-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 680;
  letter-spacing: -0.015em;
  color: var(--text);
}

.brand-badge {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, #111827 0%, #312e81 100%);
  color: #ffffff;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  box-shadow: 0 6px 14px -6px rgba(49, 46, 129, 0.5);
}

.brand-sub {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-muted);
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.05);
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* ==================== Main Container ==================== */
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 20px 24px 48px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* ==================== Compact Upload Strip ==================== */
.upload-panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  padding: 14px 16px;
  box-shadow: var(--shadow-sm);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.upload-panel.dragover {
  border-color: var(--primary);
  box-shadow: 0 0 0 4px rgba(79, 70, 229, 0.12);
}

.dropzone {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 14px;
  border-radius: 14px;
  border: 1.5px dashed rgba(79, 70, 229, 0.26);
  background: linear-gradient(180deg, rgba(79, 70, 229, 0.03) 0%, rgba(79, 70, 229, 0.01) 100%);
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.dropzone:hover,
.dropzone.dragover {
  border-color: var(--primary);
  background: rgba(79, 70, 229, 0.055);
}

.dropzone-left {
  display: flex;
  align-items: center;
  gap: 13px;
  min-width: 0;
}

.dropzone-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: var(--primary-soft);
  color: var(--primary);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.dropzone-text {
  min-width: 0;
}

.dropzone-title {
  margin: 0 0 2px;
  font-size: 14.5px;
  font-weight: 620;
  color: var(--text);
}

.dropzone-desc {
  margin: 0;
  font-size: 12.5px;
  color: var(--text-muted);
  line-height: 1.45;
}

.upload-controls {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.folder-input-wrap {
  display: flex;
  align-items: center;
  gap: 7px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  padding: 0 11px;
  height: 38px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.folder-input-wrap:focus-within {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.12);
}

.folder-input-wrap svg {
  color: var(--text-muted);
  flex-shrink: 0;
}

.folder-input-wrap input {
  border: none;
  outline: none;
  font-size: 13px;
  width: 156px;
  background: transparent;
  color: var(--text);
}

.folder-input-wrap input::placeholder {
  color: #94a3b8;
}

/* Upload Queue */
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
  border-radius: 12px;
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

.upload-item-info {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}

.upload-item-name {
  font-size: 13.5px;
  font-weight: 550;
  word-break: break-all;
  color: var(--text);
}

.upload-item-meta {
  font-size: 12px;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.upload-status {
  font-size: 11.5px;
  font-weight: 550;
  padding: 3px 9px;
  border-radius: 999px;
  flex-shrink: 0;
}

.status-uploading { background: var(--primary-soft); color: var(--primary); }
.status-success { background: var(--success-soft); color: var(--success); }
.status-conflict { background: var(--warn-soft); color: var(--warn); }
.status-error { background: var(--danger-soft); color: var(--danger); }

.progress-track {
  width: 100%;
  height: 5px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.08);
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #4f46e5, #6366f1);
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
  height: 34px;
  flex: 1;
  min-width: 180px;
  font-size: 13px;
}

/* ==================== Global Drag Overlay ==================== */
.drag-overlay {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(15, 23, 42, 0.42);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: grid;
  place-items: center;
  padding: 24px;
  pointer-events: none;
}

.drag-overlay-box {
  width: 100%;
  max-width: 440px;
  padding: 36px 28px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.96);
  border: 2px dashed var(--primary);
  text-align: center;
  box-shadow: var(--shadow-lg);
}

.drag-overlay-box h3 {
  margin: 12px 0 6px;
  font-size: 18px;
  font-weight: 650;
}

.drag-overlay-box p {
  margin: 0;
  font-size: 13.5px;
  color: var(--text-muted);
}

/* ==================== Toolbar & Folder Chips ==================== */
.toolbar {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.toolbar-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.search-bar {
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
  left: 12px;
  color: #94a3b8;
  pointer-events: none;
}

.search-box .input {
  height: 38px;
  padding-left: 36px;
  background: var(--surface);
  border-color: var(--border);
  box-shadow: var(--shadow-xs);
}

.search-box .input:focus {
  border-color: var(--primary);
}

.prefix-form {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 0.9;
  min-width: 220px;
}

.toolbar-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.segmented {
  display: inline-flex;
  padding: 3px;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.055);
}

.segmented button {
  border: none;
  background: transparent;
  color: var(--text-muted);
  height: 30px;
  padding: 0 10px;
  border-radius: 7px;
  font-size: 12.5px;
  font-weight: 550;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}

.segmented button.active {
  background: var(--surface);
  color: var(--text);
  box-shadow: var(--shadow-xs);
}

.toolbar-sub {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.folder-chips {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
  padding-bottom: 2px;
  scrollbar-width: none;
}

.folder-chips::-webkit-scrollbar {
  display: none;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s ease;
}

.chip:hover {
  border-color: var(--border-strong);
  color: var(--text);
}

.chip.active {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}

.scope-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

/* ==================== Gallery Grid ==================== */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(248px, 1fr));
  gap: 16px;
}

.gallery-grid.compact {
  grid-template-columns: repeat(auto-fill, minmax(192px, 1fr));
  gap: 12px;
}

.img-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-xs);
  transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.2s ease, border-color 0.2s ease;
}

.img-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
  border-color: rgba(15, 23, 42, 0.12);
}

.thumb-box {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background:
    linear-gradient(45deg, #f1f5f9 25%, transparent 25%),
    linear-gradient(-45deg, #f1f5f9 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #f1f5f9 75%),
    linear-gradient(-45deg, transparent 75%, #f1f5f9 75%);
  background-size: 16px 16px;
  background-position: 0 0, 0 8px, 8px -8px, -8px 0;
  background-color: #f8fafc;
  overflow: hidden;
  cursor: pointer;
}

.thumb-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transition: opacity 0.24s ease, transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.thumb-box img.loaded {
  opacity: 1;
}

.img-card:hover .thumb-box img.loaded {
  transform: scale(1.03);
}

.thumb-skeleton {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #eef2f6 25%, #e2e8f0 50%, #eef2f6 75%);
  background-size: 200% 100%;
  animation: shimmer 1.25s infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.thumb-badge {
  position: absolute;
  left: 10px;
  bottom: 10px;
  font-size: 11px;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 7px;
  background: rgba(15, 23, 42, 0.76);
  color: #ffffff;
  backdrop-filter: blur(6px);
}

.thumb-folder-pill {
  position: absolute;
  left: 10px;
  top: 10px;
  max-width: calc(100% - 20px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11px;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: 7px;
  background: rgba(15, 23, 42, 0.62);
  color: #f8fafc;
  backdrop-filter: blur(6px);
}

.card-body {
  padding: 12px 13px 13px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

.card-header {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.card-title {
  font-size: 13.5px;
  font-weight: 600;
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
  gap: 6px;
  margin-top: auto;
}

.card-actions .btn-copy-main {
  flex: 1;
  min-width: 0;
  height: 32px;
  padding: 0 10px;
  font-size: 12.5px;
  border-radius: var(--radius-sm);
}

.icon-action {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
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
  border-color: rgba(225, 29, 72, 0.25);
}

.icon-action.md-btn {
  width: auto;
  padding: 0 8px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

/* ==================== Empty & Pagination ==================== */
.empty-state {
  background: var(--surface);
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-xl);
  padding: 56px 24px;
  text-align: center;
  color: var(--text-muted);
}

.empty-icon {
  width: 52px;
  height: 52px;
  margin: 0 auto 14px;
  border-radius: 15px;
  background: var(--surface-hover);
  color: var(--text-muted);
  display: grid;
  place-items: center;
}

.empty-state h3 {
  margin: 0 0 6px;
  font-size: 16px;
  font-weight: 620;
  color: var(--text);
}

.empty-state p {
  margin: 0 0 20px;
  font-size: 13.5px;
}

.pagination-bar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px 0 8px;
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
  background: rgba(15, 23, 42, 0.56);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: grid;
  place-items: center;
  padding: 18px;
  animation: fadeIn 0.14s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-card {
  width: 100%;
  max-width: 440px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 24px;
  box-shadow: var(--shadow-lg);
}

.modal-card h2 {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 660;
  letter-spacing: -0.015em;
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
  border-radius: 11px;
  padding: 11px 13px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 13px;
  word-break: break-all;
  margin-bottom: 16px;
  color: var(--text);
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
  background: #0f172a;
  color: #f8fafc;
  border-color: rgba(255, 255, 255, 0.10);
}

.lightbox-stage {
  position: relative;
  width: 100%;
  height: min(72vh, 680px);
  background: #020617;
  border-radius: 14px;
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
  width: 40px;
  height: 40px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(15, 23, 42, 0.65);
  color: #ffffff;
  display: grid;
  place-items: center;
  cursor: pointer;
  backdrop-filter: blur(8px);
  transition: background 0.15s ease;
}

.lightbox-nav:hover {
  background: rgba(255, 255, 255, 0.2);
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
  font-weight: 600;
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
  border-color: rgba(255, 255, 255, 0.12);
}

.lightbox-btn:hover {
  background: rgba(255, 255, 255, 0.18);
  color: #ffffff;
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
  display: flex;
  align-items: center;
  gap: 8px;
  background: #0f172a;
  color: #ffffff;
  padding: 11px 15px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 500;
  box-shadow: 0 12px 28px -8px rgba(15, 23, 42, 0.35);
  animation: fadeInUp 0.18s ease;
}

.toast-success { background: #065f46; }
.toast-error { background: #9f1239; }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ==================== Mobile Responsive ==================== */
@media (max-width: 760px) {
  .topbar-inner {
    padding: 10px 14px;
  }
  .brand-sub {
    display: none;
  }
  .topbar-actions .btn-text-hide-sm {
    display: none;
  }
  .topbar-actions .btn {
    height: 34px;
    padding: 0 10px;
    font-size: 13px;
  }
  .container {
    padding: 14px 14px 36px;
    gap: 14px;
  }
  .upload-panel {
    padding: 10px;
    border-radius: 16px;
  }
  .dropzone {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    padding: 14px 12px;
  }
  .upload-controls {
    flex-direction: column;
    align-items: stretch;
  }
  .folder-input-wrap input {
    width: 100%;
    flex: 1;
  }
  .search-bar {
    min-width: 0;
    width: 100%;
  }
  .search-box, .prefix-form {
    min-width: 0;
    flex: 1 1 100%;
  }
  .toolbar-right {
    width: 100%;
    justify-content: space-between;
  }
  .gallery-grid,
  .gallery-grid.compact {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .card-body {
    padding: 10px;
    gap: 8px;
  }
  .card-title {
    font-size: 12.5px;
  }
  .card-actions {
    gap: 4px;
  }
  .card-actions .btn-copy-main {
    padding: 0 6px;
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
