export const ADMIN_STYLES = `
:root {
  color-scheme: light;
  --bg: #f7f7f5;
  --surface: #ffffff;
  --surface-subtle: #fafaf9;
  --surface-hover: #f4f4f2;
  --surface-active: #ebebea;
  --text: #18181b;
  --text-secondary: #52525b;
  --text-muted: #71717a;
  --border: rgba(24, 24, 27, 0.08);
  --border-strong: rgba(24, 24, 27, 0.16);
  --ink: #18181b;
  --ink-hover: #27272a;
  --danger: #dc2626;
  --danger-hover: #b91c1c;
  --danger-soft: #fef2f2;
  --success: #15803d;
  --success-soft: #dcfce7;
  --warn: #b45309;
  --warn-soft: #fef3c7;
  --radius-xl: 16px;
  --radius-lg: 14px;
  --radius-md: 10px;
  --radius-sm: 8px;
  --shadow-xs: 0 1px 2px rgba(24, 24, 27, 0.04);
  --shadow-sm: 0 2px 10px -2px rgba(24, 24, 27, 0.05);
  --shadow-md: 0 12px 28px -10px rgba(24, 24, 27, 0.12);
  --shadow-lg: 0 24px 60px -16px rgba(24, 24, 27, 0.24);
}

* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  min-height: 100%;
  background: var(--bg);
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
  max-width: 390px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 32px 28px 28px;
  box-shadow: var(--shadow-md);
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
  border-radius: 7px;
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
  height: 40px;
  padding: 0 12px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  background: var(--surface);
  color: var(--text);
  font-size: 13.5px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.input::placeholder {
  color: #a1a1aa;
}

.input:focus {
  border-color: var(--ink);
  box-shadow: 0 0 0 3px rgba(24, 24, 27, 0.08);
}

.alert {
  padding: 10px 12px;
  border-radius: var(--radius-md);
  font-size: 13px;
  line-height: 1.55;
  margin-bottom: 16px;
}

.alert-error {
  background: var(--danger-soft);
  color: var(--danger);
  border: 1px solid rgba(220, 38, 38, 0.18);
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
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  font-size: 13px;
  font-weight: 550;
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

.btn-primary,
.btn-ink {
  background: var(--ink);
  color: #ffffff;
}

.btn-primary:hover:not(:disabled),
.btn-ink:hover:not(:disabled) {
  background: var(--ink-hover);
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
  background: var(--surface-hover);
  color: var(--text);
}

.btn-soft:hover:not(:disabled) {
  background: var(--surface-active);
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
  height: 31px;
  padding: 0 10px;
  font-size: 12.5px;
  border-radius: var(--radius-sm);
}

.btn-full {
  width: 100%;
  height: 40px;
}

/* ==================== Topbar ==================== */
.topbar {
  position: sticky;
  top: 0;
  z-index: 30;
  background: rgba(247, 247, 245, 0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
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
  align-items: baseline;
  gap: 8px;
  font-size: 16px;
  font-weight: 660;
  letter-spacing: -0.02em;
  color: var(--text);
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
  padding: 12px 14px;
  box-shadow: var(--shadow-xs);
  transition: border-color 0.15s ease;
}

.upload-panel.dragover {
  border-color: var(--ink);
}

.dropzone {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1.5px dashed rgba(24, 24, 27, 0.18);
  background: var(--surface-subtle);
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.dropzone:hover,
.dropzone.dragover {
  border-color: var(--ink);
  background: var(--surface-hover);
}

.dropzone-text {
  min-width: 0;
}

.dropzone-title {
  margin: 0 0 2px;
  font-size: 14px;
  font-weight: 600;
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
  gap: 8px;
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
  height: 36px;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.folder-input-wrap:focus-within {
  border-color: var(--ink);
  box-shadow: 0 0 0 3px rgba(24, 24, 27, 0.08);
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
  color: #a1a1aa;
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

.status-uploading { background: var(--surface-active); color: var(--text); }
.status-success { background: var(--success-soft); color: var(--success); }
.status-conflict { background: var(--warn-soft); color: var(--warn); }
.status-error { background: var(--danger-soft); color: var(--danger); }

.progress-track {
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: rgba(24, 24, 27, 0.08);
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: var(--ink);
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
  background: rgba(24, 24, 27, 0.36);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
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
  border: 1.5px dashed var(--ink);
  text-align: center;
  box-shadow: var(--shadow-lg);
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
  left: 11px;
  color: #a1a1aa;
  pointer-events: none;
}

.search-box .input {
  height: 36px;
  padding-left: 34px;
  background: var(--surface);
  border-color: var(--border-strong);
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
  background: rgba(24, 24, 27, 0.06);
}

.segmented button {
  border: none;
  background: transparent;
  color: var(--text-muted);
  height: 28px;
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
  border: 1px solid var(--border-strong);
  background: var(--surface);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s ease;
}

.chip:hover {
  background: var(--surface-hover);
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
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}

.img-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
  border-color: rgba(24, 24, 27, 0.14);
}

.thumb-box {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background:
    linear-gradient(45deg, #efefec 25%, transparent 25%),
    linear-gradient(-45deg, #efefec 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #efefec 75%),
    linear-gradient(-45deg, transparent 75%, #efefec 75%);
  background-size: 16px 16px;
  background-position: 0 0, 0 8px, 8px -8px, -8px 0;
  background-color: #f8f8f6;
  overflow: hidden;
  cursor: pointer;
}

.thumb-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transition: opacity 0.22s ease, transform 0.3s ease;
}

.thumb-box img.loaded {
  opacity: 1;
}

.img-card:hover .thumb-box img.loaded {
  transform: scale(1.025);
}

.thumb-skeleton {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #efefec 25%, #e6e6e2 50%, #efefec 75%);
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
  background: rgba(24, 24, 27, 0.78);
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
  background: rgba(24, 24, 27, 0.65);
  color: #fafafa;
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
  gap: 6px;
  margin-top: auto;
}

.card-actions .btn-copy-main {
  flex: 1;
  min-width: 0;
  height: 31px;
  padding: 0 10px;
  font-size: 12.5px;
  border-radius: var(--radius-sm);
}

.icon-action {
  width: 31px;
  height: 31px;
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
  border-color: rgba(220, 38, 38, 0.22);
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
  background: rgba(24, 24, 27, 0.52);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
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
  max-width: 430px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 24px;
  box-shadow: var(--shadow-lg);
}

.modal-card h2 {
  margin: 0 0 8px;
  font-size: 17.5px;
  font-weight: 650;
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
  border-radius: 10px;
  padding: 10px 12px;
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
  background: #18181b;
  color: #fafafa;
  border-color: rgba(255, 255, 255, 0.10);
}

.lightbox-stage {
  position: relative;
  width: 100%;
  height: min(72vh, 680px);
  background: #09090b;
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
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(24, 24, 27, 0.68);
  color: #ffffff;
  display: grid;
  place-items: center;
  cursor: pointer;
  backdrop-filter: blur(8px);
  transition: background 0.15s ease;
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
  color: #fafafa;
  word-break: break-all;
}

.lightbox-meta {
  font-size: 12px;
  color: #a1a1aa;
  margin-top: 2px;
}

.lightbox-btn {
  background: rgba(255, 255, 255, 0.10);
  color: #fafafa;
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
  background: #18181b;
  color: #ffffff;
  padding: 10px 14px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 500;
  box-shadow: 0 12px 28px -8px rgba(24, 24, 27, 0.32);
  animation: fadeInUp 0.18s ease;
}

.toast-success { background: #14532d; }
.toast-error { background: #991b1b; }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ==================== Mobile Responsive ==================== */
@media (max-width: 760px) {
  .topbar-inner {
    padding: 10px 14px;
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
    border-radius: 14px;
  }
  .dropzone {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    padding: 12px;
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
