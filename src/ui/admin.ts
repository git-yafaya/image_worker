import { ADMIN_STYLES } from './styles';

export function renderAdminHtml(): string {
  return `<!doctype html>
<html lang="zh-CN" data-theme="paper">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>图床管理</title>
  <style>${ADMIN_STYLES}</style>
  <script>
    try {
      var savedTheme = localStorage.getItem('iw_theme');
      if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
    } catch (e) {}
  </script>
</head>
<body>
  <!-- Login View -->
  <section id="auth-view" class="auth-wrap hidden">
    <div class="auth-card">
      <h1>登录图床后台</h1>
      <p class="subtitle">输入管理密钥以管理 R2 私有桶中的图片。</p>
      <div id="auth-error" class="alert alert-error hidden"></div>
      <form id="login-form">
        <div class="field">
          <label for="login-key">管理密钥</label>
          <div class="input-password-wrap">
            <input id="login-key" class="input" type="password" autocomplete="current-password" placeholder="请输入管理密钥" required />
            <button id="btn-toggle-login-eye" class="eye-btn" type="button" aria-label="显示或隐藏密钥">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>
        </div>
        <button id="login-submit" class="btn btn-primary btn-full" type="submit">进入图库</button>
      </form>
      <p class="auth-tip">首次使用请填写 Cloudflare Worker 后台设置的 <code>ADMIN</code> Secret；若忘记自定义密钥，更新 <code>ADMIN</code> 即可立即恢复。</p>
    </div>
  </section>

  <!-- Global Drag Overlay -->
  <div id="global-drag-overlay" class="drag-overlay hidden">
    <div class="drag-overlay-box">
      <h3>松开鼠标即可上传图片</h3>
      <p>默认保留原文件名，遇到同名文件会自动提示而不覆盖。</p>
    </div>
  </div>

  <!-- Admin App View -->
  <div id="app-view" class="hidden">
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand">图床管理</div>
        <div class="topbar-right">
          <div id="theme-switcher" class="theme-switcher" role="group" aria-label="切换主题">
            <button class="theme-pill" type="button" data-theme-val="paper">
              <span class="theme-dot" style="background:#b85a40"></span><span>纸本画册</span>
            </button>
            <button class="theme-pill" type="button" data-theme-val="frost">
              <span class="theme-dot" style="background:#4a7c9b"></span><span>雾凇雪下</span>
            </button>
            <button class="theme-pill" type="button" data-theme-val="citrus">
              <span class="theme-dot" style="background:#e06d2b"></span><span>橙橘半夏</span>
            </button>
            <button class="theme-pill" type="button" data-theme-val="fir">
              <span class="theme-dot" style="background:#2d6a56"></span><span>冷杉海盐</span>
            </button>
            <button class="theme-pill" type="button" data-theme-val="cyber">
              <span class="theme-dot" style="background:#00e5ff"></span><span>赛博朋克</span>
            </button>
          </div>

          <div class="topbar-actions">
            <button id="btn-top-upload" class="btn btn-primary" type="button">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <span>上传图片</span>
            </button>
            <button id="btn-open-key-modal" class="btn btn-secondary" type="button" title="修改管理密钥">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="7.5" cy="15.5" r="4.5" />
                <path d="m21 2-9.6 9.6" />
                <path d="m15.5 7.5 3 3L22 7l-3-3" />
              </svg>
              <span class="btn-text-hide-sm">修改密钥</span>
            </button>
            <button id="btn-logout" class="btn btn-ghost" type="button" title="退出登录">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span class="btn-text-hide-sm">退出</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <main class="container">
      <!-- Compact Upload Strip -->
      <section id="upload-panel" class="upload-panel" aria-label="上传图片">
        <div id="dropzone" class="dropzone" tabindex="0" role="button" aria-label="点击或拖拽图片到此上传">
          <div>
            <p class="dropzone-title">拖拽、点选或直接粘贴（Ctrl/⌘+V）上传图片</p>
            <p class="dropzone-desc">支持多图批量上传，保留原文件名，遇到同名自动拦截不覆盖。</p>
          </div>
          <div class="upload-controls" onclick="event.stopPropagation()">
            <label class="folder-input-wrap" title="上传目标目录（可留空）">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              <input id="upload-folder" type="text" placeholder="存放目录（如 2026/旅行）" />
            </label>
            <button id="btn-pick-files" class="btn btn-primary" type="button">选择图片</button>
          </div>
          <input id="file-input" class="hidden" type="file" accept="image/*" multiple />
        </div>

        <div id="upload-queue" class="upload-queue hidden">
          <div class="upload-queue-header">
            <span id="upload-queue-summary">上传任务</span>
            <button id="btn-clear-finished" class="btn btn-ghost btn-sm" type="button">清空已完成</button>
          </div>
          <div id="upload-queue-list"></div>
        </div>
      </section>

      <!-- Search & Classification Panel -->
      <section class="filter-panel" aria-label="分类与搜索">
        <div class="filter-top">
          <div class="search-row">
            <div class="search-box">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input id="filter-input" class="input" type="search" placeholder="筛选当前已加载图片的文件名…" />
            </div>
            <form id="prefix-form" class="prefix-form">
              <div class="search-box" style="flex:1;min-width:0">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
                <input id="prefix-input" class="input" type="text" placeholder="按 R2 目录前缀查询（如 旅行/）" />
              </div>
              <button class="btn btn-secondary" type="submit">查询</button>
              <button id="btn-clear-prefix" class="btn btn-ghost hidden" type="button">重置</button>
            </form>
          </div>
          <button id="btn-refresh" class="btn btn-secondary" type="button" title="刷新列表">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
              <path d="M21 3v5h-5" />
            </svg>
            <span>刷新</span>
          </button>
        </div>

        <div class="category-rows">
          <div class="category-row">
            <span class="category-label">目录</span>
            <div id="folder-chips" class="chip-scroll"></div>
          </div>
          <div class="category-row">
            <span class="category-label">格式</span>
            <div id="format-chips" class="chip-scroll"></div>
          </div>
        </div>

        <div class="scope-row">
          <span id="scope-text">文件名与格式筛选作用于当前已加载项；查深层目录请用 R2 前缀查询（游标分页，不扫全桶）</span>
          <strong id="loaded-count-badge" style="color:var(--text-secondary)">0 张</strong>
        </div>
      </section>

      <!-- Waterfall Masonry Gallery -->
      <section aria-label="图片瀑布流">
        <div id="gallery-error" class="alert alert-error hidden"></div>
        <div id="masonry-grid" class="masonry-grid"></div>
        <div id="empty-state" class="empty-state hidden">
          <h3 id="empty-title">图库里还没有图片</h3>
          <p id="empty-desc">点击「上传图片」、拖入文件，或直接 Ctrl/⌘+V 粘贴截图即可上传。</p>
          <button id="btn-empty-upload" class="btn btn-primary" type="button">上传第一张图片</button>
        </div>
        <div class="pagination-bar">
          <button id="btn-load-more" class="btn btn-secondary hidden" type="button">加载更多图片</button>
          <span id="pagination-info" class="pagination-info"></span>
        </div>
      </section>
    </main>
  </div>

  <!-- Delete Confirmation Modal -->
  <div id="delete-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
    <div class="modal-card">
      <h2 id="delete-modal-title">确认删除图片？</h2>
      <p class="modal-desc">即将永久删除以下文件（同时移除其缩略图缓存），删除后无法恢复：</p>
      <div id="delete-target-key" class="filename-box"></div>
      <div class="modal-actions">
        <button id="btn-cancel-delete" class="btn btn-secondary" type="button">取消</button>
        <button id="btn-confirm-delete" class="btn btn-danger" type="button">确认删除</button>
      </div>
    </div>
  </div>

  <!-- Change Key Modal -->
  <div id="key-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="key-modal-title">
    <div class="modal-card">
      <h2 id="key-modal-title">修改管理密钥</h2>
      <p class="modal-desc">更换后所有已登录会话会立即失效，需使用新密钥重新登录。如忘记密钥，在 Cloudflare Worker 后台修改 <code>ADMIN</code> Secret 即可恢复。</p>
      <div id="key-modal-error" class="alert alert-error hidden"></div>
      <form id="change-key-form">
        <div class="field">
          <label for="current-key-input">当前管理密钥</label>
          <input id="current-key-input" class="input" type="password" required />
        </div>
        <div class="field">
          <label for="new-key-input">新管理密钥（至少 8 位）</label>
          <input id="new-key-input" class="input" type="password" minlength="8" required />
        </div>
        <div class="field">
          <label for="confirm-key-input">确认新管理密钥</label>
          <input id="confirm-key-input" class="input" type="password" minlength="8" required />
        </div>
        <div class="modal-actions">
          <button id="btn-cancel-key" class="btn btn-secondary" type="button">取消</button>
          <button id="btn-save-key" class="btn btn-primary" type="submit">保存新密钥</button>
        </div>
      </form>
    </div>
  </div>

  <!-- Lightbox Modal -->
  <div id="lightbox-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true">
    <div class="modal-card lightbox-card">
      <div class="lightbox-stage">
        <img id="lightbox-img" alt="" />
        <button id="lightbox-prev" class="lightbox-nav prev" type="button" aria-label="上一张">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button id="lightbox-next" class="lightbox-nav next" type="button" aria-label="下一张">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
      <div class="lightbox-footer">
        <div style="min-width:0;flex:1">
          <div id="lightbox-name" class="lightbox-title"></div>
          <div id="lightbox-meta" class="lightbox-meta"></div>
        </div>
        <div class="upload-item-actions">
          <button id="lightbox-copy" class="btn btn-primary btn-sm" type="button">复制直链</button>
          <button id="lightbox-copy-md" class="btn lightbox-btn btn-sm" type="button">复制 Markdown</button>
          <a id="lightbox-open" class="btn lightbox-btn btn-sm" target="_blank" rel="noopener">打开原图</a>
          <button id="lightbox-delete" class="btn lightbox-btn btn-sm" type="button" style="color:#fda4af">删除</button>
          <button id="lightbox-close" class="btn lightbox-btn btn-sm" type="button">关闭</button>
        </div>
      </div>
    </div>
  </div>

  <div id="toast-container" class="toast-container" aria-live="polite"></div>

  <script>
    (function () {
      const PAGE_SIZE = 24;
      const THUMB_MAX_DIM = 560;
      const THUMB_QUALITY = 0.80;
      const SKELETON_HEIGHTS = [210, 270, 175, 245, 195, 290, 180, 230];
      const VALID_THEMES = ['paper', 'frost', 'citrus', 'fir', 'cyber'];

      const ICONS = {
        copy: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
        check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
        open: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
        trash: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
      };

      const state = {
        items: [],
        visibleItems: [],
        cursor: null,
        hasMore: false,
        prefix: '',
        rootOnly: false,
        formatFilter: 'all',
        filterText: '',
        loading: false,
        colCount: 4,
        deleteTarget: null,
        lightboxIndex: -1,
        uploads: [],
      };

      const authView = document.getElementById('auth-view');
      const appView = document.getElementById('app-view');
      const authError = document.getElementById('auth-error');
      const loginForm = document.getElementById('login-form');
      const loginKeyInput = document.getElementById('login-key');
      const loginSubmit = document.getElementById('login-submit');
      const btnToggleLoginEye = document.getElementById('btn-toggle-login-eye');

      const themeSwitcher = document.getElementById('theme-switcher');
      const globalDragOverlay = document.getElementById('global-drag-overlay');
      const uploadPanel = document.getElementById('upload-panel');
      const dropzone = document.getElementById('dropzone');
      const btnTopUpload = document.getElementById('btn-top-upload');
      const btnPickFiles = document.getElementById('btn-pick-files');
      const btnEmptyUpload = document.getElementById('btn-empty-upload');
      const fileInput = document.getElementById('file-input');
      const uploadFolderInput = document.getElementById('upload-folder');
      const uploadQueueWrap = document.getElementById('upload-queue');
      const uploadQueueList = document.getElementById('upload-queue-list');
      const uploadQueueSummary = document.getElementById('upload-queue-summary');
      const btnClearFinished = document.getElementById('btn-clear-finished');

      const prefixForm = document.getElementById('prefix-form');
      const prefixInput = document.getElementById('prefix-input');
      const btnClearPrefix = document.getElementById('btn-clear-prefix');
      const filterInput = document.getElementById('filter-input');
      const btnRefresh = document.getElementById('btn-refresh');
      const folderChipsEl = document.getElementById('folder-chips');
      const formatChipsEl = document.getElementById('format-chips');
      const scopeText = document.getElementById('scope-text');
      const loadedCountBadge = document.getElementById('loaded-count-badge');

      const galleryError = document.getElementById('gallery-error');
      const masonryGrid = document.getElementById('masonry-grid');
      const emptyState = document.getElementById('empty-state');
      const emptyTitle = document.getElementById('empty-title');
      const emptyDesc = document.getElementById('empty-desc');
      const btnLoadMore = document.getElementById('btn-load-more');
      const paginationInfo = document.getElementById('pagination-info');

      const deleteModal = document.getElementById('delete-modal');
      const deleteTargetKeyEl = document.getElementById('delete-target-key');
      const btnCancelDelete = document.getElementById('btn-cancel-delete');
      const btnConfirmDelete = document.getElementById('btn-confirm-delete');

      const keyModal = document.getElementById('key-modal');
      const btnOpenKeyModal = document.getElementById('btn-open-key-modal');
      const btnCancelKey = document.getElementById('btn-cancel-key');
      const changeKeyForm = document.getElementById('change-key-form');
      const keyModalError = document.getElementById('key-modal-error');
      const currentKeyInput = document.getElementById('current-key-input');
      const newKeyInput = document.getElementById('new-key-input');
      const confirmKeyInput = document.getElementById('confirm-key-input');
      const btnSaveKey = document.getElementById('btn-save-key');
      const btnLogout = document.getElementById('btn-logout');

      const lightboxModal = document.getElementById('lightbox-modal');
      const lightboxImg = document.getElementById('lightbox-img');
      const lightboxName = document.getElementById('lightbox-name');
      const lightboxMeta = document.getElementById('lightbox-meta');
      const lightboxCopy = document.getElementById('lightbox-copy');
      const lightboxCopyMd = document.getElementById('lightbox-copy-md');
      const lightboxOpen = document.getElementById('lightbox-open');
      const lightboxDelete = document.getElementById('lightbox-delete');
      const lightboxClose = document.getElementById('lightbox-close');
      const lightboxPrev = document.getElementById('lightbox-prev');
      const lightboxNext = document.getElementById('lightbox-next');
      const toastContainer = document.getElementById('toast-container');

      // Theme Management
      function applyTheme(theme) {
        const next = VALID_THEMES.includes(theme) ? theme : 'paper';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('iw_theme', next); } catch {}
        themeSwitcher.querySelectorAll('.theme-pill').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.themeVal === next);
        });
      }

      themeSwitcher.addEventListener('click', (e) => {
        const btn = e.target.closest('.theme-pill');
        if (!btn) return;
        applyTheme(btn.dataset.themeVal);
      });

      applyTheme(document.documentElement.getAttribute('data-theme') || 'paper');

      function computeColumnCount() {
        const w = window.innerWidth;
        if (w < 640) return 2;
        if (w < 980) return 3;
        if (w < 1320) return 4;
        return 5;
      }

      function showToast(message, type) {
        const el = document.createElement('div');
        el.className = 'toast' + (type ? ' toast-' + type : '');
        el.textContent = message;
        toastContainer.appendChild(el);
        setTimeout(() => el.remove(), 2600);
      }

      function formatBytes(bytes) {
        if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
      }

      function formatDate(iso) {
        try {
          const d = new Date(iso);
          return d.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' });
        } catch {
          return '';
        }
      }

      function splitFolderAndName(key) {
        const idx = key.lastIndexOf('/');
        if (idx === -1) return { folder: '', name: key };
        return { folder: key.slice(0, idx), name: key.slice(idx + 1) };
      }

      function getFormatTag(item) {
        const dot = item.name.lastIndexOf('.');
        const ext = dot !== -1 ? item.name.slice(dot + 1).toLowerCase() : '';
        if (ext === 'jpeg' || ext === 'jpg' || ext === 'jfif') return 'JPG';
        if (ext === 'png' || ext === 'apng') return 'PNG';
        if (ext === 'webp') return 'WebP';
        if (ext === 'gif') return 'GIF';
        if (ext === 'svg') return 'SVG';
        if (ext === 'avif') return 'AVIF';
        return ext ? ext.toUpperCase() : '其他';
      }

      function toFullUrl(relativeUrl) {
        return new URL(relativeUrl, window.location.origin).href;
      }

      async function copyText(text, successMsg, triggerBtn) {
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
          } else {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
          showToast(successMsg || '已复制', 'success');
          if (triggerBtn) {
            const prevHtml = triggerBtn.innerHTML;
            const prevClass = triggerBtn.className;
            triggerBtn.className = prevClass.replace('btn-soft', 'btn-success-soft');
            triggerBtn.innerHTML = ICONS.check + '<span>已复制</span>';
            setTimeout(() => {
              triggerBtn.innerHTML = prevHtml;
              triggerBtn.className = prevClass;
            }, 1300);
          }
        } catch {
          showToast('复制失败，请手动打开原图复制地址栏', 'error');
        }
      }

      function copyDirectUrl(item, triggerBtn) {
        return copyText(toFullUrl(item.url), '已复制直链', triggerBtn);
      }

      function copyMarkdown(item) {
        const full = toFullUrl(item.url);
        const alt = item.name.replace(/[\\[\\]]/g, '');
        return copyText('![' + alt + '](' + full + ')', '已复制 Markdown 链接');
      }

      function showAuth(errorMsg) {
        appView.classList.add('hidden');
        authView.classList.remove('hidden');
        if (errorMsg) {
          authError.textContent = errorMsg;
          authError.classList.remove('hidden');
        } else {
          authError.classList.add('hidden');
        }
        setTimeout(() => loginKeyInput.focus(), 50);
      }

      function showApp() {
        authView.classList.add('hidden');
        appView.classList.remove('hidden');
      }

      async function apiFetch(url, options) {
        const res = await fetch(url, Object.assign({ credentials: 'same-origin' }, options));
        if (res.status === 401 && url !== '/api/admin/login') {
          showAuth('登录状态已失效，请重新输入管理密钥。');
          throw new Error('UNAUTHORIZED');
        }
        return res;
      }

      // Browser-side thumbnail generator
      async function generateThumbnailBlob(blob) {
        if (!blob || blob.type === 'image/svg+xml' || blob.size <= 48 * 1024) {
          return null;
        }
        let width = 0;
        let height = 0;
        let source = null;
        let objectUrl = null;
        try {
          if (typeof createImageBitmap === 'function') {
            source = await createImageBitmap(blob);
            width = source.width;
            height = source.height;
          } else {
            objectUrl = URL.createObjectURL(blob);
            source = await new Promise((resolve, reject) => {
              const img = new Image();
              img.onload = () => resolve(img);
              img.onerror = reject;
              img.src = objectUrl;
            });
            width = source.naturalWidth;
            height = source.naturalHeight;
          }
          if (!width || !height) return null;

          const scale = Math.min(1, THUMB_MAX_DIM / Math.max(width, height));
          const targetW = Math.max(1, Math.round(width * scale));
          const targetH = Math.max(1, Math.round(height * scale));

          const canvas = document.createElement('canvas');
          canvas.width = targetW;
          canvas.height = targetH;
          const ctx = canvas.getContext('2d');
          if (!ctx) return null;
          ctx.drawImage(source, 0, 0, targetW, targetH);

          let thumbBlob = await new Promise((resolve) =>
            canvas.toBlob(resolve, 'image/webp', THUMB_QUALITY)
          );
          if (!thumbBlob || thumbBlob.type !== 'image/webp') {
            thumbBlob = await new Promise((resolve) =>
              canvas.toBlob(resolve, 'image/jpeg', THUMB_QUALITY)
            );
          }
          return thumbBlob;
        } catch {
          return null;
        } finally {
          if (source && typeof source.close === 'function') source.close();
          if (objectUrl) URL.revokeObjectURL(objectUrl);
        }
      }

      // Lazy thumbnail loader + bounded backfill queue
      const backfillQueue = [];
      let activeBackfills = 0;
      const inFlightKeys = new Set();

      function enqueueBackfill(item, boxEl, imgEl, skeletonEl, badgeEl) {
        if (inFlightKeys.has(item.key)) return;
        inFlightKeys.add(item.key);
        backfillQueue.push({ item, boxEl, imgEl, skeletonEl, badgeEl });
        pumpBackfillQueue();
      }

      function pumpBackfillQueue() {
        while (activeBackfills < 2 && backfillQueue.length > 0) {
          const job = backfillQueue.shift();
          activeBackfills++;
          runBackfill(job).finally(() => {
            activeBackfills--;
            inFlightKeys.delete(job.item.key);
            pumpBackfillQueue();
          });
        }
      }

      async function runBackfill({ item, boxEl, imgEl, skeletonEl, badgeEl }) {
        try {
          badgeEl.textContent = '生成缩略图…';
          badgeEl.classList.remove('hidden');

          const origRes = await fetch(item.url, { credentials: 'same-origin' });
          if (!origRes.ok) throw new Error('FETCH_ORIG_FAILED');
          const origBlob = await origRes.blob();
          const thumbBlob = await generateThumbnailBlob(origBlob);

          if (thumbBlob && thumbBlob.size > 0 && thumbBlob.size < origBlob.size) {
            const localUrl = URL.createObjectURL(thumbBlob);
            imgEl.onload = () => {
              boxEl.classList.add('is-loaded');
              imgEl.classList.add('loaded');
              skeletonEl.classList.add('hidden');
              badgeEl.classList.add('hidden');
              URL.revokeObjectURL(localUrl);
            };
            imgEl.src = localUrl;

            await apiFetch('/api/admin/thumb?key=' + encodeURIComponent(item.key), {
              method: 'PUT',
              headers: { 'Content-Type': thumbBlob.type || 'image/webp' },
              body: thumbBlob,
            });
          } else {
            const fallbackUrl = URL.createObjectURL(origBlob);
            imgEl.onload = () => {
              boxEl.classList.add('is-loaded');
              imgEl.classList.add('loaded');
              skeletonEl.classList.add('hidden');
              badgeEl.classList.add('hidden');
              URL.revokeObjectURL(fallbackUrl);
            };
            imgEl.src = fallbackUrl;
          }
        } catch {
          skeletonEl.classList.add('hidden');
          badgeEl.textContent = '预览失败';
          badgeEl.classList.remove('hidden');
        }
      }

      let thumbObserver = null;
      function getThumbObserver() {
        if (thumbObserver) return thumbObserver;
        thumbObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              const box = entry.target;
              thumbObserver.unobserve(box);
              const key = box.dataset.key;
              const item = state.items.find((x) => x.key === key);
              if (!item) continue;
              loadCardThumb(
                item,
                box,
                box.querySelector('img'),
                box.querySelector('.thumb-skeleton'),
                box.querySelector('.thumb-badge')
              );
            }
          },
          { rootMargin: '220px 0px' }
        );
        return thumbObserver;
      }

      function loadCardThumb(item, boxEl, imgEl, skeletonEl, badgeEl) {
        imgEl.onload = () => {
          boxEl.classList.add('is-loaded');
          imgEl.classList.add('loaded');
          skeletonEl.classList.add('hidden');
          badgeEl.classList.add('hidden');
        };
        imgEl.onerror = () => {
          imgEl.onerror = null;
          enqueueBackfill(item, boxEl, imgEl, skeletonEl, badgeEl);
        };
        imgEl.src = item.thumbUrl;
      }

      // Classification Chips (Directory + Format)
      function renderCategoryChips() {
        const dirCounts = new Map();
        let rootCount = 0;
        const fmtCounts = new Map();

        for (const item of state.items) {
          const slashIdx = item.key.indexOf('/');
          if (slashIdx > 0) {
            const dir = item.key.slice(0, slashIdx) + '/';
            dirCounts.set(dir, (dirCounts.get(dir) || 0) + 1);
          } else {
            rootCount++;
          }
          const fmt = getFormatTag(item);
          fmtCounts.set(fmt, (fmtCounts.get(fmt) || 0) + 1);
        }

        if (state.prefix && state.prefix.endsWith('/') && !dirCounts.has(state.prefix)) {
          dirCounts.set(state.prefix, 0);
        }

        // Directory chips
        folderChipsEl.innerHTML = '';
        const makeChip = (label, count, active, onClick) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'chip' + (active ? ' active' : '');
          btn.innerHTML =
            '<span>' + label + '</span>' +
            (typeof count === 'number' ? '<span class="chip-count">' + count + '</span>' : '');
          btn.addEventListener('click', onClick);
          return btn;
        };

        folderChipsEl.appendChild(
          makeChip('全部', state.items.length, !state.prefix && !state.rootOnly, () => {
            state.rootOnly = false;
            if (state.prefix) {
              state.prefix = '';
              prefixInput.value = '';
              loadImages(true);
            } else {
              renderGallery();
            }
          })
        );

        if (rootCount > 0 && !state.prefix) {
          folderChipsEl.appendChild(
            makeChip('根目录', rootCount, state.rootOnly, () => {
              state.rootOnly = true;
              renderGallery();
            })
          );
        }

        for (const [dir, count] of Array.from(dirCounts.entries()).sort((a, b) => a[0].localeCompare(b[0]))) {
          folderChipsEl.appendChild(
            makeChip(dir.replace(/\\/+$/, ''), count, state.prefix === dir, () => {
              state.rootOnly = false;
              state.prefix = dir;
              prefixInput.value = dir;
              loadImages(true);
            })
          );
        }

        // Format chips
        formatChipsEl.innerHTML = '';
        formatChipsEl.appendChild(
          makeChip('全部格式', state.items.length, state.formatFilter === 'all', () => {
            state.formatFilter = 'all';
            renderGallery();
          })
        );

        const formatOrder = ['JPG', 'PNG', 'WebP', 'GIF', 'SVG', 'AVIF'];
        const formats = Array.from(fmtCounts.keys()).sort((a, b) => {
          const ia = formatOrder.indexOf(a);
          const ib = formatOrder.indexOf(b);
          if (ia !== -1 && ib !== -1) return ia - ib;
          if (ia !== -1) return -1;
          if (ib !== -1) return 1;
          return a.localeCompare(b);
        });

        for (const fmt of formats) {
          formatChipsEl.appendChild(
            makeChip(fmt, fmtCounts.get(fmt), state.formatFilter === fmt, () => {
              state.formatFilter = fmt;
              renderGallery();
            })
          );
        }
      }

      function updateScopeHint(filteredCount) {
        const total = state.items.length;
        const isFiltering =
          Boolean(state.filterText.trim()) || state.formatFilter !== 'all' || state.rootOnly;

        loadedCountBadge.textContent = isFiltering
          ? '命中 ' + filteredCount + ' / 已加载 ' + total + ' 张'
          : '已加载 ' + total + ' 张';

        if (state.prefix) {
          scopeText.textContent = 'R2 前缀「' + state.prefix + '」· 文件名与格式筛选作用于当前已加载项';
          btnClearPrefix.classList.remove('hidden');
        } else {
          scopeText.textContent = '文件名与格式筛选作用于当前已加载项；查深层目录请用 R2 前缀查询（游标分页，不扫全桶）';
          btnClearPrefix.classList.add('hidden');
        }
      }

      // Waterfall Skeleton Flow
      function renderWaterfallSkeletons(count) {
        const colsCount = computeColumnCount();
        state.colCount = colsCount;
        masonryGrid.innerHTML = '';
        const cols = [];
        for (let c = 0; c < colsCount; c++) {
          const col = document.createElement('div');
          col.className = 'masonry-col';
          masonryGrid.appendChild(col);
          cols.push(col);
        }

        for (let i = 0; i < count; i++) {
          const h = SKELETON_HEIGHTS[i % SKELETON_HEIGHTS.length];
          const card = document.createElement('div');
          card.className = 'img-card';
          card.innerHTML =
            '<div class="thumb-box" style="height:' + h + 'px"><div class="thumb-skeleton"></div></div>' +
            '<div class="card-body">' +
              '<div class="skeleton-line" style="width:74%"></div>' +
              '<div class="skeleton-line" style="width:46%;height:10px"></div>' +
            '</div>';
          cols[i % colsCount].appendChild(card);
        }
      }

      function buildImageCard(item, index) {
        const { folder, name } = splitFolderAndName(item.key);
        const fmt = getFormatTag(item);
        const card = document.createElement('article');
        card.className = 'img-card';
        card.dataset.key = item.key;

        const thumbBox = document.createElement('div');
        thumbBox.className = 'thumb-box';
        thumbBox.style.height = SKELETON_HEIGHTS[index % SKELETON_HEIGHTS.length] + 'px';
        thumbBox.dataset.key = item.key;
        thumbBox.title = '点击预览原图';
        thumbBox.addEventListener('click', () => openLightbox(index));

        const skeleton = document.createElement('div');
        skeleton.className = 'thumb-skeleton';
        const img = document.createElement('img');
        img.alt = item.key;
        img.decoding = 'async';
        const badge = document.createElement('span');
        badge.className = 'thumb-badge hidden';

        const topTags = document.createElement('div');
        topTags.className = 'thumb-top-tags';
        if (folder) {
          const folderPill = document.createElement('span');
          folderPill.className = 'thumb-pill';
          folderPill.textContent = folder;
          topTags.appendChild(folderPill);
        } else {
          topTags.appendChild(document.createElement('span'));
        }
        const fmtPill = document.createElement('span');
        fmtPill.className = 'thumb-pill';
        fmtPill.textContent = fmt;
        topTags.appendChild(fmtPill);

        thumbBox.append(skeleton, img, topTags, badge);

        const body = document.createElement('div');
        body.className = 'card-body';

        const title = document.createElement('div');
        title.className = 'card-title';
        title.textContent = name;
        title.title = item.key;

        const meta = document.createElement('div');
        meta.className = 'card-meta';
        meta.innerHTML =
          '<span>' + formatBytes(item.size) + '</span>' +
          '<span>' + formatDate(item.uploaded) + '</span>';

        const actions = document.createElement('div');
        actions.className = 'card-actions';

        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'btn btn-soft btn-copy-main';
        copyBtn.innerHTML = ICONS.copy + '<span>复制直链</span>';
        copyBtn.addEventListener('click', () => copyDirectUrl(item, copyBtn));

        const mdBtn = document.createElement('button');
        mdBtn.type = 'button';
        mdBtn.className = 'icon-action md-btn';
        mdBtn.textContent = 'MD';
        mdBtn.title = '复制 Markdown 图片语法';
        mdBtn.addEventListener('click', () => copyMarkdown(item));

        const openBtn = document.createElement('a');
        openBtn.className = 'icon-action';
        openBtn.innerHTML = ICONS.open;
        openBtn.title = '新标签打开原图';
        openBtn.setAttribute('aria-label', '打开原图');
        openBtn.href = item.url;
        openBtn.target = '_blank';
        openBtn.rel = 'noopener';

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'icon-action danger';
        delBtn.innerHTML = ICONS.trash;
        delBtn.title = '删除图片';
        delBtn.setAttribute('aria-label', '删除图片');
        delBtn.addEventListener('click', () => openDeleteModal(item));

        actions.append(copyBtn, mdBtn, openBtn, delBtn);
        body.append(title, meta, actions);
        card.append(thumbBox, body);
        return { card, thumbBox };
      }

      function renderGallery() {
        const q = state.filterText.trim().toLowerCase();
        const visible = state.items.filter((item) => {
          if (state.rootOnly && item.key.includes('/')) return false;
          if (state.formatFilter !== 'all' && getFormatTag(item) !== state.formatFilter) return false;
          if (q && !item.key.toLowerCase().includes(q)) return false;
          return true;
        });

        state.visibleItems = visible;
        renderCategoryChips();
        updateScopeHint(visible.length);
        masonryGrid.innerHTML = '';

        if (visible.length === 0) {
          emptyState.classList.remove('hidden');
          if (state.items.length === 0 && !state.prefix) {
            emptyTitle.textContent = '图库里还没有图片';
            emptyDesc.textContent = '点击「上传图片」、拖入文件，或直接 Ctrl/⌘+V 粘贴截图即可开始使用。';
            btnEmptyUpload.classList.remove('hidden');
          } else {
            emptyTitle.textContent = '没有找到匹配的图片';
            emptyDesc.textContent = '可以清空筛选词、切换目录或格式分类，也可以点击下方加载更多。';
            btnEmptyUpload.classList.add('hidden');
          }
        } else {
          emptyState.classList.add('hidden');
          const colsCount = computeColumnCount();
          state.colCount = colsCount;
          const cols = [];
          for (let c = 0; c < colsCount; c++) {
            const col = document.createElement('div');
            col.className = 'masonry-col';
            masonryGrid.appendChild(col);
            cols.push(col);
          }

          const observer = getThumbObserver();
          visible.forEach((item, index) => {
            const { card, thumbBox } = buildImageCard(item, index);
            cols[index % colsCount].appendChild(card);
            observer.observe(thumbBox);
          });
        }

        if (state.hasMore) {
          btnLoadMore.classList.remove('hidden');
          paginationInfo.textContent = '使用 R2 游标分页，点击可继续加载下一页';
        } else {
          btnLoadMore.classList.add('hidden');
          paginationInfo.textContent = state.items.length > 0 ? '已全部加载完毕' : '';
        }
      }

      let resizeTimer = null;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          const nextCols = computeColumnCount();
          if (nextCols !== state.colCount && !appView.classList.contains('hidden') && !state.loading) {
            renderGallery();
          }
        }, 160);
      });

      async function loadImages(reset) {
        if (state.loading) return;
        state.loading = true;
        galleryError.classList.add('hidden');

        if (reset) {
          state.items = [];
          state.cursor = null;
          state.hasMore = false;
          renderWaterfallSkeletons(10);
          emptyState.classList.add('hidden');
          btnLoadMore.classList.add('hidden');
        } else {
          btnLoadMore.disabled = true;
          btnLoadMore.textContent = '加载中…';
        }

        try {
          const params = new URLSearchParams({ limit: String(PAGE_SIZE) });
          if (state.prefix) params.set('prefix', state.prefix);
          if (!reset && state.cursor) params.set('cursor', state.cursor);

          const res = await apiFetch('/api/admin/images?' + params.toString());
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || '加载列表失败');

          state.items = reset ? data.items : state.items.concat(data.items);
          state.cursor = data.cursor || null;
          state.hasMore = Boolean(data.hasMore);
          renderGallery();
        } catch (err) {
          if (err && err.message !== 'UNAUTHORIZED') {
            galleryError.textContent = err.message || '加载图片列表失败，请重试';
            galleryError.classList.remove('hidden');
            if (reset) masonryGrid.innerHTML = '';
          }
        } finally {
          state.loading = false;
          btnLoadMore.disabled = false;
          btnLoadMore.textContent = '加载更多图片';
        }
      }

      // Upload Queue
      function suggestRenamedPath(path) {
        const dotIdx = path.lastIndexOf('.');
        const slashIdx = path.lastIndexOf('/');
        const stamp = String(Date.now()).slice(-4);
        if (dotIdx > slashIdx && dotIdx !== -1) {
          return path.slice(0, dotIdx) + '-' + stamp + path.slice(dotIdx);
        }
        return path + '-' + stamp;
      }

      function renderUploadQueue() {
        if (state.uploads.length === 0) {
          uploadQueueWrap.classList.add('hidden');
          return;
        }
        uploadQueueWrap.classList.remove('hidden');
        const doneCount = state.uploads.filter((u) => u.status === 'success').length;
        uploadQueueSummary.textContent = '上传任务（已完成 ' + doneCount + ' / ' + state.uploads.length + '）';
        uploadQueueList.innerHTML = '';

        for (const task of state.uploads) {
          const el = document.createElement('div');
          el.className = 'upload-item';

          const top = document.createElement('div');
          top.className = 'upload-item-top';

          const textWrap = document.createElement('div');
          const nameEl = document.createElement('div');
          nameEl.className = 'upload-item-name';
          nameEl.textContent = task.targetPath;
          const metaEl = document.createElement('div');
          metaEl.className = 'upload-item-meta';
          metaEl.textContent = formatBytes(task.file.size) + (task.note ? ' · ' + task.note : '');
          textWrap.append(nameEl, metaEl);

          const statusEl = document.createElement('span');
          statusEl.className = 'upload-status status-' + task.status;
          if (task.status === 'uploading') statusEl.textContent = task.stage || '上传中 ' + task.progress + '%';
          else if (task.status === 'success') statusEl.textContent = '上传成功';
          else if (task.status === 'conflict') statusEl.textContent = '同名冲突（未覆盖）';
          else statusEl.textContent = '上传失败';

          top.append(textWrap, statusEl);
          el.appendChild(top);

          if (task.status === 'uploading') {
            const track = document.createElement('div');
            track.className = 'progress-track';
            const bar = document.createElement('div');
            bar.className = 'progress-bar';
            bar.style.width = task.progress + '%';
            track.appendChild(bar);
            el.appendChild(track);
          }

          if (task.status === 'success' && task.item) {
            const actions = document.createElement('div');
            actions.className = 'upload-item-actions';

            const copyBtn = document.createElement('button');
            copyBtn.type = 'button';
            copyBtn.className = 'btn btn-soft btn-sm';
            copyBtn.innerHTML = ICONS.copy + '<span>复制直链</span>';
            copyBtn.addEventListener('click', () => copyDirectUrl(task.item, copyBtn));

            const mdBtn = document.createElement('button');
            mdBtn.type = 'button';
            mdBtn.className = 'btn btn-secondary btn-sm';
            mdBtn.textContent = '复制 Markdown';
            mdBtn.addEventListener('click', () => copyMarkdown(task.item));

            const openBtn = document.createElement('a');
            openBtn.className = 'btn btn-ghost btn-sm';
            openBtn.textContent = '打开原图';
            openBtn.href = task.item.url;
            openBtn.target = '_blank';
            openBtn.rel = 'noopener';

            actions.append(copyBtn, mdBtn, openBtn);
            el.appendChild(actions);
          }

          if (task.status === 'conflict') {
            const renameWrap = document.createElement('div');
            renameWrap.className = 'rename-inline';

            const input = document.createElement('input');
            input.className = 'input';
            input.type = 'text';
            input.value = suggestRenamedPath(task.targetPath);

            const retryRenameBtn = document.createElement('button');
            retryRenameBtn.type = 'button';
            retryRenameBtn.className = 'btn btn-primary btn-sm';
            retryRenameBtn.textContent = '按新文件名上传';
            retryRenameBtn.addEventListener('click', () => {
              const nextPath = input.value.trim();
              if (!nextPath) return;
              task.targetPath = nextPath;
              startSingleUpload(task);
            });

            renameWrap.append(input, retryRenameBtn);
            el.appendChild(renameWrap);
          }

          if (task.status === 'error') {
            const actions = document.createElement('div');
            actions.className = 'upload-item-actions';
            const retryBtn = document.createElement('button');
            retryBtn.type = 'button';
            retryBtn.className = 'btn btn-secondary btn-sm';
            retryBtn.textContent = '重新上传';
            retryBtn.addEventListener('click', () => startSingleUpload(task));
            actions.appendChild(retryBtn);
            el.appendChild(actions);
          }

          uploadQueueList.appendChild(el);
        }
      }

      async function startSingleUpload(task) {
        task.status = 'uploading';
        task.progress = 8;
        task.stage = '生成缩略图…';
        task.note = '';
        renderUploadQueue();

        let thumbBlob = null;
        try {
          thumbBlob = await generateThumbnailBlob(task.file);
        } catch {
          thumbBlob = null;
        }

        const formData = new FormData();
        formData.append('file', task.file, task.file.name);
        formData.append('path', task.targetPath);
        if (thumbBlob && thumbBlob.size > 0 && thumbBlob.size < task.file.size) {
          const ext = thumbBlob.type === 'image/jpeg' ? 'jpg' : 'webp';
          formData.append('thumb', thumbBlob, 'thumb.' + ext);
        }

        task.stage = '上传中 15%';
        task.progress = 15;
        renderUploadQueue();

        await new Promise((resolve) => {
          const xhr = new XMLHttpRequest();
          xhr.open('POST', '/api/admin/upload', true);
          xhr.withCredentials = true;

          xhr.upload.onprogress = (ev) => {
            if (ev.lengthComputable) {
              const pct = Math.min(95, Math.max(15, Math.round((ev.loaded / ev.total) * 100)));
              task.progress = pct;
              task.stage = '上传中 ' + pct + '%';
              renderUploadQueue();
            }
          };

          xhr.onload = () => {
            let data = {};
            try { data = JSON.parse(xhr.responseText || '{}'); } catch {}

            if (xhr.status === 401) {
              showAuth('登录状态已失效，请重新输入管理密钥。');
              resolve();
              return;
            }

            if (xhr.status === 201 && data.item) {
              task.status = 'success';
              task.progress = 100;
              task.item = data.item;
              task.note = data.thumbReady ? '已生成缩略图' : '已上传';
              if (!state.prefix || data.item.key.startsWith(state.prefix)) {
                state.items = [data.item].concat(state.items.filter((x) => x.key !== data.item.key));
                renderGallery();
              }
              showToast('上传成功：' + data.item.name, 'success');
            } else if (xhr.status === 409) {
              task.status = 'conflict';
              task.note = data.error || '同名文件已存在，未覆盖原文件';
              showToast('存在同名文件，已阻止覆盖', 'error');
            } else {
              task.status = 'error';
              task.note = data.error || '上传失败（HTTP ' + xhr.status + '）';
              showToast(task.note, 'error');
            }
            renderUploadQueue();
            resolve();
          };

          xhr.onerror = () => {
            task.status = 'error';
            task.note = '网络异常，上传中断';
            renderUploadQueue();
            resolve();
          };

          xhr.send(formData);
        });
      }

      function handleFilesSelected(fileList) {
        const files = Array.from(fileList || []).filter((f) => f && f.size > 0);
        if (files.length === 0) return;

        const folder = uploadFolderInput.value
          .trim()
          .replace(/\\\\/g, '/')
          .replace(/^\\/+|\\/+$/g, '');

        const newTasks = files.map((file) => {
          const safeName = file.name || ('clipboard-' + Date.now() + '.png');
          return {
            id: Math.random().toString(36).slice(2),
            file,
            targetPath: folder ? folder + '/' + safeName : safeName,
            status: 'uploading',
            progress: 0,
            stage: '等待上传…',
            note: '',
            item: null,
          };
        });

        state.uploads = newTasks.concat(state.uploads);
        renderUploadQueue();

        (async () => {
          for (const task of newTasks) {
            await startSingleUpload(task);
          }
        })();
      }

      // Modals
      function openDeleteModal(item) {
        state.deleteTarget = item;
        deleteTargetKeyEl.textContent = item.key;
        deleteModal.classList.remove('hidden');
      }

      function closeDeleteModal() {
        state.deleteTarget = null;
        deleteModal.classList.add('hidden');
      }

      function renderLightbox() {
        const item = state.visibleItems[state.lightboxIndex];
        if (!item) {
          closeLightbox();
          return;
        }
        lightboxImg.src = item.url;
        lightboxImg.alt = item.key;
        lightboxName.textContent = item.key;
        lightboxMeta.textContent =
          formatBytes(item.size) +
          ' · ' +
          formatDate(item.uploaded) +
          ' · ' +
          (state.lightboxIndex + 1) +
          ' / ' +
          state.visibleItems.length;
        lightboxOpen.href = item.url;
        lightboxPrev.classList.toggle('hidden', state.lightboxIndex <= 0);
        lightboxNext.classList.toggle('hidden', state.lightboxIndex >= state.visibleItems.length - 1);
      }

      function openLightbox(index) {
        state.lightboxIndex = index;
        renderLightbox();
        lightboxModal.classList.remove('hidden');
      }

      function closeLightbox() {
        state.lightboxIndex = -1;
        lightboxImg.src = '';
        lightboxModal.classList.add('hidden');
      }

      // Events
      btnToggleLoginEye.addEventListener('click', () => {
        loginKeyInput.type = loginKeyInput.type === 'password' ? 'text' : 'password';
      });

      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        authError.classList.add('hidden');
        loginSubmit.disabled = true;
        loginSubmit.textContent = '验证中…';
        try {
          const res = await fetch('/api/admin/login', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ key: loginKeyInput.value }),
          });
          const data = await res.json();
          if (!res.ok) {
            authError.textContent = data.error || '登录失败';
            authError.classList.remove('hidden');
            return;
          }
          loginKeyInput.value = '';
          loginKeyInput.type = 'password';
          showApp();
          loadImages(true);
        } catch {
          authError.textContent = '网络请求失败，请稍后重试';
          authError.classList.remove('hidden');
        } finally {
          loginSubmit.disabled = false;
          loginSubmit.textContent = '进入图库';
        }
      });

      btnLogout.addEventListener('click', async () => {
        await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' });
        state.items = [];
        state.uploads = [];
        renderUploadQueue();
        showAuth();
        showToast('已退出登录');
      });

      btnTopUpload.addEventListener('click', () => fileInput.click());
      btnPickFiles.addEventListener('click', (e) => {
        e.stopPropagation();
        fileInput.click();
      });
      btnEmptyUpload.addEventListener('click', () => fileInput.click());

      dropzone.addEventListener('click', () => fileInput.click());
      dropzone.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          fileInput.click();
        }
      });

      let dragDepth = 0;
      window.addEventListener('dragenter', (e) => {
        if (appView.classList.contains('hidden')) return;
        if (!e.dataTransfer || !Array.from(e.dataTransfer.types || []).includes('Files')) return;
        dragDepth++;
        globalDragOverlay.classList.remove('hidden');
        uploadPanel.classList.add('dragover');
      });
      window.addEventListener('dragover', (e) => {
        if (appView.classList.contains('hidden')) return;
        if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) {
          e.preventDefault();
        }
      });
      window.addEventListener('dragleave', () => {
        if (dragDepth > 0) dragDepth--;
        if (dragDepth === 0) {
          globalDragOverlay.classList.add('hidden');
          uploadPanel.classList.remove('dragover');
        }
      });
      window.addEventListener('drop', (e) => {
        if (appView.classList.contains('hidden')) return;
        e.preventDefault();
        dragDepth = 0;
        globalDragOverlay.classList.add('hidden');
        uploadPanel.classList.remove('dragover');
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          handleFilesSelected(e.dataTransfer.files);
        }
      });

      window.addEventListener('paste', (e) => {
        if (appView.classList.contains('hidden')) return;
        const activeTag = document.activeElement && document.activeElement.tagName;
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
        const items = e.clipboardData && e.clipboardData.items;
        if (!items) return;
        const pastedFiles = [];
        for (const item of items) {
          if (item.kind === 'file' && item.type.startsWith('image/')) {
            const f = item.getAsFile();
            if (f) {
              const ext = (f.type.split('/')[1] || 'png').replace('jpeg', 'jpg');
              const named = new File([f], 'paste-' + Date.now() + '.' + ext, { type: f.type });
              pastedFiles.push(named);
            }
          }
        }
        if (pastedFiles.length > 0) {
          handleFilesSelected(pastedFiles);
        }
      });

      fileInput.addEventListener('change', () => {
        if (fileInput.files && fileInput.files.length > 0) {
          handleFilesSelected(fileInput.files);
          fileInput.value = '';
        }
      });

      btnClearFinished.addEventListener('click', () => {
        state.uploads = state.uploads.filter((u) => u.status !== 'success');
        renderUploadQueue();
      });

      prefixForm.addEventListener('submit', (e) => {
        e.preventDefault();
        state.rootOnly = false;
        state.prefix = prefixInput.value.trim().replace(/^\\/+/, '');
        loadImages(true);
      });

      btnClearPrefix.addEventListener('click', () => {
        prefixInput.value = '';
        state.prefix = '';
        state.rootOnly = false;
        loadImages(true);
      });

      filterInput.addEventListener('input', () => {
        state.filterText = filterInput.value;
        renderGallery();
      });

      btnRefresh.addEventListener('click', () => loadImages(true));
      btnLoadMore.addEventListener('click', () => loadImages(false));

      btnCancelDelete.addEventListener('click', closeDeleteModal);
      deleteModal.addEventListener('click', (e) => {
        if (e.target === deleteModal) closeDeleteModal();
      });

      btnConfirmDelete.addEventListener('click', async () => {
        if (!state.deleteTarget) return;
        const target = state.deleteTarget;
        btnConfirmDelete.disabled = true;
        btnConfirmDelete.textContent = '删除中…';
        try {
          const res = await apiFetch(
            '/api/admin/images?key=' + encodeURIComponent(target.key),
            { method: 'DELETE' }
          );
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || '删除失败');
          state.items = state.items.filter((x) => x.key !== target.key);
          closeDeleteModal();
          if (state.lightboxIndex !== -1) closeLightbox();
          renderGallery();
          showToast('已删除：' + target.key, 'success');
        } catch (err) {
          if (err && err.message !== 'UNAUTHORIZED') {
            showToast(err.message || '删除失败', 'error');
          }
        } finally {
          btnConfirmDelete.disabled = false;
          btnConfirmDelete.textContent = '确认删除';
        }
      });

      btnOpenKeyModal.addEventListener('click', () => {
        keyModalError.classList.add('hidden');
        changeKeyForm.reset();
        keyModal.classList.remove('hidden');
        setTimeout(() => currentKeyInput.focus(), 50);
      });

      btnCancelKey.addEventListener('click', () => keyModal.classList.add('hidden'));
      keyModal.addEventListener('click', (e) => {
        if (e.target === keyModal) keyModal.classList.add('hidden');
      });

      changeKeyForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        keyModalError.classList.add('hidden');
        if (newKeyInput.value !== confirmKeyInput.value) {
          keyModalError.textContent = '两次输入的新密钥不一致';
          keyModalError.classList.remove('hidden');
          return;
        }
        btnSaveKey.disabled = true;
        btnSaveKey.textContent = '保存中…';
        try {
          const res = await apiFetch('/api/admin/change-key', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              currentKey: currentKeyInput.value,
              newKey: newKeyInput.value,
            }),
          });
          const data = await res.json();
          if (!res.ok) {
            keyModalError.textContent = data.error || '修改密钥失败';
            keyModalError.classList.remove('hidden');
            return;
          }
          keyModal.classList.add('hidden');
          state.items = [];
          showAuth('管理密钥已更换，旧会话已全部失效，请使用新密钥重新登录。');
          showToast('管理密钥已更新', 'success');
        } catch (err) {
          if (err && err.message !== 'UNAUTHORIZED') {
            keyModalError.textContent = '网络请求失败，请稍后重试';
            keyModalError.classList.remove('hidden');
          }
        } finally {
          btnSaveKey.disabled = false;
          btnSaveKey.textContent = '保存新密钥';
        }
      });

      lightboxCopy.addEventListener('click', () => {
        const item = state.visibleItems[state.lightboxIndex];
        if (item) copyDirectUrl(item, lightboxCopy);
      });
      lightboxCopyMd.addEventListener('click', () => {
        const item = state.visibleItems[state.lightboxIndex];
        if (item) copyMarkdown(item);
      });
      lightboxDelete.addEventListener('click', () => {
        const item = state.visibleItems[state.lightboxIndex];
        if (item) openDeleteModal(item);
      });
      lightboxPrev.addEventListener('click', () => {
        if (state.lightboxIndex > 0) {
          state.lightboxIndex--;
          renderLightbox();
        }
      });
      lightboxNext.addEventListener('click', () => {
        if (state.lightboxIndex < state.visibleItems.length - 1) {
          state.lightboxIndex++;
          renderLightbox();
        }
      });
      lightboxClose.addEventListener('click', closeLightbox);
      lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) closeLightbox();
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeDeleteModal();
          keyModal.classList.add('hidden');
          closeLightbox();
        } else if (state.lightboxIndex !== -1) {
          if (e.key === 'ArrowLeft' && state.lightboxIndex > 0) {
            state.lightboxIndex--;
            renderLightbox();
          } else if (e.key === 'ArrowRight' && state.lightboxIndex < state.visibleItems.length - 1) {
            state.lightboxIndex++;
            renderLightbox();
          }
        }
      });

      (async function init() {
        try {
          const res = await fetch('/api/admin/session', { credentials: 'same-origin' });
          const data = await res.json();
          if (data.configured === false) {
            showAuth('尚未配置 ADMIN Secret，请先在 Cloudflare Worker 后台设置后再登录。');
            return;
          }
          if (data.authenticated) {
            showApp();
            loadImages(true);
          } else {
            showAuth();
          }
        } catch {
          showAuth('无法连接后台服务，请刷新重试。');
        }
      })();
    })();
  </script>
</body>
</html>`;
}
