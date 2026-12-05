export const ADMIN_STYLES = `
:root {
  color-scheme: light;
  --bg: #f5f6f8;
  --surface: #ffffff;
  --surface-subtle: #f9fafb;
  --text: #111827;
  --text-secondary: #4b5563;
  --text-muted: #6b7280;
  --border: #e5e7eb;
  --border-strong: #d1d5db;
  --primary: #2563eb;
  --primary-hover: #1d4ed8;
  --primary-soft: #eff6ff;
  --danger: #dc2626;
  --danger-hover: #b91c1c;
  --danger-soft: #fef2f2;
  --success: #059669;
  --success-soft: #ecfdf5;
  --warn: #d97706;
  --warn-soft: #fffbeb;
  --radius: 14px;
  --radius-sm: 10px;
  --shadow-sm: 0 1px 2px rgba(17, 24, 39, 0.05);
  --shadow-md: 0 10px 28px rgba(17, 24, 39, 0.08);
}

* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  background: var(--bg);
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  -webkit-font-smoothing: antialiased;
}

button, input {
  font-family: inherit;
}

.hidden {
  display: none !important;
}

/* Auth screen */
.auth-wrap {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 20px;
}

.auth-card {
  width: 100%;
  max-width: 400px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  padding: 32px 26px;
  box-shadow: var(--shadow-md);
}

.auth-logo {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: var(--primary-soft);
  color: var(--primary);
  display: grid;
  place-items: center;
  margin-bottom: 16px;
}

.auth-card h1 {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 650;
}

.auth-card .subtitle {
  margin: 0 0 22px;
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.5;
}

.field {
  margin-bottom: 16px;
}

.field label {
  display: block;
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
}

.input {
  width: 100%;
  height: 42px;
  padding: 0 12px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--text);
  font-size: 14px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);
}

.alert {
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  line-height: 1.5;
  margin-bottom: 14px;
}

.alert-error {
  background: var(--danger-soft);
  color: var(--danger);
  border: 1px solid #fecaca;
}

.alert-info {
  background: var(--primary-soft);
  color: #1e40af;
  border: 1px solid #bfdbfe;
}

.auth-tip {
  margin: 16px 0 0;
  font-size: 12px;
  color: var(--text-muted);
  line-height: 1.6;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 40px;
  padding: 0 16px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, opacity 0.15s ease;
  white-space: nowrap;
}

.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.btn-primary {
  background: var(--primary);
  color: #ffffff;
}

.btn-primary:hover:not(:disabled) {
  background: var(--primary-hover);
}

.btn-secondary {
  background: var(--surface);
  color: var(--text);
  border-color: var(--border-strong);
}

.btn-secondary:hover:not(:disabled) {
  background: var(--surface-subtle);
}

.btn-soft {
  background: var(--primary-soft);
  color: var(--primary);
}

.btn-soft:hover:not(:disabled) {
  background: #dbeafe;
}

.btn-danger {
  background: var(--danger);
  color: #ffffff;
}

.btn-danger:hover:not(:disabled) {
  background: var(--danger-hover);
}

.btn-danger-ghost {
  background: transparent;
  color: var(--danger);
  border-color: #fecaca;
}

.btn-danger-ghost:hover:not(:disabled) {
  background: var(--danger-soft);
}

.btn-sm {
  height: 34px;
  padding: 0 10px;
  font-size: 13px;
  border-radius: 8px;
}

.btn-full {
  width: 100%;
}

/* Main App Layout */
.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
}

.topbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 17px;
  font-weight: 650;
  color: var(--text);
}

.brand-badge {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--primary);
  color: #ffffff;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Upload Card */
.upload-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  box-shadow: var(--shadow-sm);
}

.dropzone {
  border: 2px dashed #bfdbfe;
  border-radius: 12px;
  background: #f8fbff;
  padding: 24px 18px;
  text-align: center;
  transition: border-color 0.15s ease, background 0.15s ease;
  cursor: pointer;
}

.dropzone.dragover {
  border-color: var(--primary);
  background: #eff6ff;
}

.dropzone-title {
  margin: 0 0 6px;
  font-size: 16px;
  font-weight: 600;
}

.dropzone-desc {
  margin: 0 0 16px;
  font-size: 13px;
  color: var(--text-muted);
}

.upload-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.folder-input-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  padding: 0 10px;
  height: 40px;
  min-width: 220px;
  max-width: 100%;
}

.folder-input-wrap span {
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;
}

.folder-input-wrap input {
  border: none;
  outline: none;
  font-size: 13px;
  width: 150px;
  background: transparent;
  color: var(--text);
}

/* Upload Queue */
.upload-queue {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.upload-queue-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: var(--text-secondary);
}

.upload-item {
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 12px;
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
  font-size: 14px;
  font-weight: 500;
  word-break: break-all;
}

.upload-item-meta {
  font-size: 12px;
  color: var(--text-muted);
}

.upload-status {
  font-size: 12px;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: 999px;
}

.status-uploading { background: var(--primary-soft); color: var(--primary); }
.status-success { background: var(--success-soft); color: var(--success); }
.status-conflict { background: var(--warn-soft); color: var(--warn); }
.status-error { background: var(--danger-soft); color: var(--danger); }

.progress-track {
  width: 100%;
  height: 6px;
  border-radius: 999px;
  background: #e5e7eb;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: var(--primary);
  border-radius: 999px;
  transition: width 0.15s ease;
}

.upload-item-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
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

/* Search & Filter Toolbar */
.toolbar-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.toolbar-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.search-group {
  display: flex;
  gap: 8px;
}

.search-group .input {
  flex: 1;
  min-width: 0;
}

.scope-hint {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12px;
  color: var(--text-muted);
  background: var(--surface-subtle);
  padding: 8px 12px;
  border-radius: 8px;
}

/* Gallery Grid */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 16px;
}

.img-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-sm);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.img-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.thumb-box {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: #eef1f5;
  overflow: hidden;
  cursor: pointer;
}

.thumb-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.thumb-box img.loaded {
  opacity: 1;
}

.thumb-skeleton {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #eef1f5 25%, #e5e7eb 50%, #eef1f5 75%);
  background-size: 200% 100%;
  animation: shimmer 1.2s infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.thumb-badge {
  position: absolute;
  left: 8px;
  bottom: 8px;
  font-size: 11px;
  padding: 3px 7px;
  border-radius: 6px;
  background: rgba(17, 24, 39, 0.72);
  color: #ffffff;
  backdrop-filter: blur(4px);
}

.card-body {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

.card-title {
  font-size: 13px;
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
  font-size: 12px;
  color: var(--text-muted);
}

.card-actions {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 6px;
  margin-top: auto;
}

.card-actions .btn-sm {
  padding: 0 8px;
  font-size: 12px;
}

/* States */
.empty-state {
  background: var(--surface);
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius);
  padding: 48px 20px;
  text-align: center;
  color: var(--text-muted);
}

.empty-state h3 {
  margin: 0 0 8px;
  font-size: 16px;
  color: var(--text);
}

.empty-state p {
  margin: 0 0 18px;
  font-size: 13px;
}

.pagination-bar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 8px 0 24px;
}

.pagination-info {
  font-size: 12px;
  color: var(--text-muted);
}

/* Modal */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: rgba(17, 24, 39, 0.52);
  display: grid;
  place-items: center;
  padding: 16px;
}

.modal-card {
  width: 100%;
  max-width: 440px;
  background: var(--surface);
  border-radius: 16px;
  padding: 22px;
  box-shadow: 0 20px 50px rgba(17, 24, 39, 0.22);
}

.modal-card.lightbox-card {
  max-width: 920px;
  padding: 16px;
}

.modal-card h2 {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 650;
}

.modal-desc {
  margin: 0 0 16px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-secondary);
}

.filename-box {
  background: var(--surface-subtle);
  border: 1px solid var(--border);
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
  margin-top: 16px;
}

.lightbox-img-wrap {
  width: 100%;
  max-height: 70vh;
  background: #111827;
  border-radius: 10px;
  display: grid;
  place-items: center;
  overflow: hidden;
  margin-bottom: 12px;
}

.lightbox-img-wrap img {
  max-width: 100%;
  max-height: 70vh;
  object-fit: contain;
  display: block;
}

.lightbox-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

/* Toast */
.toast-container {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 80;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 340px;
}

.toast {
  background: #111827;
  color: #ffffff;
  padding: 11px 14px;
  border-radius: 10px;
  font-size: 13px;
  box-shadow: 0 10px 24px rgba(17, 24, 39, 0.22);
  animation: fadeInUp 0.18s ease;
}

.toast-success { background: #065f46; }
.toast-error { background: #991b1b; }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Mobile Responsive */
@media (max-width: 720px) {
  .topbar-inner {
    padding: 10px 14px;
  }
  .brand {
    font-size: 15px;
  }
  .topbar-actions .btn {
    height: 34px;
    padding: 0 10px;
    font-size: 13px;
  }
  .container {
    padding: 14px;
    gap: 14px;
  }
  .upload-card, .toolbar-card {
    padding: 14px;
  }
  .dropzone {
    padding: 18px 12px;
  }
  .upload-controls {
    flex-direction: column;
    width: 100%;
  }
  .upload-controls .btn,
  .folder-input-wrap {
    width: 100%;
  }
  .folder-input-wrap input {
    flex: 1;
    width: 100%;
  }
  .toolbar-row {
    grid-template-columns: 1fr;
  }
  .gallery-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .card-body {
    padding: 10px;
    gap: 8px;
  }
  .card-actions {
    grid-template-columns: 1fr 1fr;
  }
  .card-actions .btn-delete-card {
    grid-column: 1 / -1;
  }
  .toast-container {
    left: 14px;
    right: 14px;
    bottom: 14px;
    max-width: none;
  }
}
`;
