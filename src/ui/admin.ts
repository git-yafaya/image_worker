import { ADMIN_STYLES } from './styles';

export function renderAdminHtml(): string {
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>图床管理后台</title>
  <style>${ADMIN_STYLES}</style>
</head>
<body>
  <!-- Login View -->
  <section id="auth-view" class="auth-wrap hidden">
    <div class="auth-card">
      <div class="auth-logo" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      </div>
      <h1>图床管理登录</h1>
      <p class="subtitle">请输入管理密钥以浏览、上传和管理 R2 图库中的图片。</p>
      <div id="auth-error" class="alert alert-error hidden"></div>
      <form id="login-form">
        <div class="field">
          <label for="login-key">管理密钥</label>
          <input id="login-key" class="input" type="password" autocomplete="current-password" placeholder="请输入管理密钥" required />
        </div>
        <button id="login-submit" class="btn btn-primary btn-full" type="submit">登录后台</button>
      </form>
      <p class="auth-tip">提示：首次使用请填写 Cloudflare Worker 后台配置的 <code>ADMIN</code> Secret。如忘记已修改的密钥，在 Cloudflare 后台更新 <code>ADMIN</code> 即可立即恢复。</p>
    </div>
  </section>

  <!-- Admin App View -->
  <div id="app-view" class="hidden">
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand">
          <div class="brand-badge" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
          <span>图床管理</span>
        </div>
        <div class="topbar-actions">
          <button id="btn-open-key-modal" class="btn btn-secondary" type="button">修改密钥</button>
          <button id="btn-logout" class="btn btn-secondary" type="button">退出登录</button>
        </div>
      </div>
    </header>

    <main class="container">
      <!-- Upload Section -->
      <section class="upload-card" aria-label="上传图片">
        <div id="dropzone" class="dropzone" tabindex="0" role="button" aria-label="点击或拖拽图片到此上传">
          <p class="dropzone-title">拖拽图片到这里，或点击下方按钮上传</p>
          <p class="dropzone-desc">支持一次选择多张图片，默认保留原文件名；遇到同名文件会提示，绝不静默覆盖。</p>
          <div class="upload-controls">
            <button id="btn-pick-files" class="btn btn-primary" type="button">上传图片</button>
            <label class="folder-input-wrap" onclick="event.stopPropagation()">
              <span>存放目录</span>
              <input id="upload-folder" type="text" placeholder="留空放根目录，如 2026/旅行" />
            </label>
          </div>
          <input id="file-input" class="hidden" type="file" accept="image/*" multiple />
        </div>

        <div id="upload-queue" class="upload-queue hidden">
          <div class="upload-queue-header">
            <span id="upload-queue-summary">上传列表</span>
            <button id="btn-clear-finished" class="btn btn-secondary btn-sm" type="button">清空已完成</button>
          </div>
          <div id="upload-queue-list"></div>
        </div>
      </section>

      <!-- Search & Scope Toolbar -->
      <section class="toolbar-card" aria-label="搜索与筛选">
        <div class="toolbar-row">
          <form id="prefix-form" class="search-group">
            <input id="prefix-input" class="input" type="text" placeholder="按路径前缀查 R2（如：2026/ 或 风景）" />
            <button class="btn btn-secondary" type="submit">前缀查询</button>
            <button id="btn-clear-prefix" class="btn btn-secondary hidden" type="button">清除</button>
          </form>
          <div class="search-group">
            <input id="filter-input" class="input" type="search" placeholder="筛选当前已加载图片的文件名…" />
            <button id="btn-refresh" class="btn btn-secondary" type="button">刷新</button>
          </div>
        </div>
        <div class="scope-hint">
          <span id="scope-text">搜索范围：右侧筛选仅作用于当前已加载的图片；查深层目录请使用左侧 R2 前缀查询（游标分页，不会扫全桶）。</span>
          <span id="loaded-count-badge">已加载 0 张</span>
        </div>
      </section>

      <!-- Gallery -->
      <section aria-label="图片列表">
        <div id="gallery-error" class="alert alert-error hidden"></div>
        <div id="gallery-grid" class="gallery-grid"></div>
        <div id="empty-state" class="empty-state hidden">
          <h3 id="empty-title">图库里还没有图片</h3>
          <p id="empty-desc">点击上方的「上传图片」按钮，或者直接把图片拖进来即可开始使用。</p>
          <button id="btn-empty-upload" class="btn btn-primary" type="button">上传第一张图片</button>
        </div>
        <div class="pagination-bar">
          <button id="btn-load-more" class="btn btn-secondary hidden" type="button">加载更多</button>
          <span id="pagination-info" class="pagination-info"></span>
        </div>
      </section>
    </main>
  </div>

  <!-- Delete Confirmation Modal -->
  <div id="delete-modal" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
    <div class="modal-card">
      <h2 id="delete-modal-title">确认删除图片</h2>
      <p class="modal-desc">即将永久删除以下文件（同时清理其缩略图缓存），删除后无法恢复：</p>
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
      <p class="modal-desc">更换密钥后，所有旧登录会话会立即失效，需要重新登录。如果日后忘记密钥，可在 Cloudflare Worker 后台修改 <code>ADMIN</code> Secret 恢复访问。</p>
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
          <label for="confirm-key-input">再次输入新管理密钥</label>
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
      <div class="lightbox-img-wrap">
        <img id="lightbox-img" alt="" />
      </div>
      <div class="lightbox-footer">
        <div>
          <div id="lightbox-name" class="card-title"></div>
          <div id="lightbox-meta" class="upload-item-meta"></div>
        </div>
        <div class="upload-item-actions">
          <button id="lightbox-copy" class="btn btn-soft btn-sm" type="button">复制直链</button>
          <a id="lightbox-open" class="btn btn-secondary btn-sm" target="_blank" rel="noopener">打开原图</a>
          <button id="lightbox-close" class="btn btn-secondary btn-sm" type="button">关闭</button>
        </div>
      </div>
    </div>
  </div>

  <div id="toast-container" class="toast-container" aria-live="polite"></div>

  <script>
    (function () {
      const PAGE_SIZE = 24;
      const THUMB_MAX_DIM = 480;
      const THUMB_QUALITY = 0.78;

      const state = {
        items: [],
        cursor: null,
        hasMore: false,
        prefix: '',
        filterText: '',
        loading: false,
        deleteTarget: null,
        lightboxItem: null,
        uploads: [],
      };

      // DOM refs
      const authView = document.getElementById('auth-view');
      const appView = document.getElementById('app-view');
      const authError = document.getElementById('auth-error');
      const loginForm = document.getElementById('login-form');
      const loginKeyInput = document.getElementById('login-key');
      const loginSubmit = document.getElementById('login-submit');

      const dropzone = document.getElementById('dropzone');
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
      const scopeText = document.getElementById('scope-text');
      const loadedCountBadge = document.getElementById('loaded-count-badge');

      const galleryError = document.getElementById('gallery-error');
      const galleryGrid = document.getElementById('gallery-grid');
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
      const lightboxOpen = document.getElementById('lightbox-open');
      const lightboxClose = document.getElementById('lightbox-close');
      const toastContainer = document.getElementById('toast-container');

      function showToast(message, type) {
        const el = document.createElement('div');
        el.className = 'toast' + (type ? ' toast-' + type : '');
        el.textContent = message;
        toastContainer.appendChild(el);
        setTimeout(() => {
          el.remove();
        }, 2800);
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

      function toFullUrl(relativeUrl) {
        return new URL(relativeUrl, window.location.origin).href;
      }

      async function copyDirectUrl(relativeUrl) {
        const full = toFullUrl(relativeUrl);
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(full);
          } else {
            const ta = document.createElement('textarea');
            ta.value = full;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
          showToast('已复制直链', 'success');
        } catch {
          showToast('复制失败，请手动打开原图复制地址栏', 'error');
        }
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

      // Browser-side thumbnail generator (WebP with JPEG fallback)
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
          if (source && typeof source.close === 'function') {
            source.close();
          }
          if (objectUrl) {
            URL.revokeObjectURL(objectUrl);
          }
        }
      }

      // Lazy thumbnail loader + bounded backfill queue (max 2 concurrent)
      const backfillQueue = [];
      let activeBackfills = 0;
      const inFlightKeys = new Set();

      function enqueueBackfill(item, imgEl, skeletonEl, badgeEl) {
        if (inFlightKeys.has(item.key)) return;
        inFlightKeys.add(item.key);
        backfillQueue.push({ item, imgEl, skeletonEl, badgeEl });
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

      async function runBackfill({ item, imgEl, skeletonEl, badgeEl }) {
        try {
          badgeEl.textContent = '首次生成缩略图…';
          badgeEl.classList.remove('hidden');

          const origRes = await fetch(item.url, { credentials: 'same-origin' });
          if (!origRes.ok) throw new Error('FETCH_ORIG_FAILED');
          const origBlob = await origRes.blob();
          const thumbBlob = await generateThumbnailBlob(origBlob);

          if (thumbBlob && thumbBlob.size > 0 && thumbBlob.size < origBlob.size) {
            // Display locally immediately
            const localUrl = URL.createObjectURL(thumbBlob);
            imgEl.onload = () => {
              imgEl.classList.add('loaded');
              skeletonEl.classList.add('hidden');
              badgeEl.classList.add('hidden');
              URL.revokeObjectURL(localUrl);
            };
            imgEl.src = localUrl;

            // Persist tiny thumbnail to R2 for all future loads
            await apiFetch('/api/admin/thumb?key=' + encodeURIComponent(item.key), {
              method: 'PUT',
              headers: { 'Content-Type': thumbBlob.type || 'image/webp' },
              body: thumbBlob,
            });
          } else {
            // Fallback for non-decodable or already tiny image
            const fallbackUrl = URL.createObjectURL(origBlob);
            imgEl.onload = () => {
              imgEl.classList.add('loaded');
              skeletonEl.classList.add('hidden');
              badgeEl.classList.add('hidden');
              URL.revokeObjectURL(fallbackUrl);
            };
            imgEl.src = fallbackUrl;
          }
        } catch {
          skeletonEl.classList.add('hidden');
          badgeEl.textContent = '预览不可用';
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
              const imgEl = box.querySelector('img');
              const skeletonEl = box.querySelector('.thumb-skeleton');
              const badgeEl = box.querySelector('.thumb-badge');
              loadCardThumb(item, imgEl, skeletonEl, badgeEl);
            }
          },
          { rootMargin: '160px 0px' }
        );
        return thumbObserver;
      }

      function loadCardThumb(item, imgEl, skeletonEl, badgeEl) {
        imgEl.onload = () => {
          imgEl.classList.add('loaded');
          skeletonEl.classList.add('hidden');
          badgeEl.classList.add('hidden');
        };
        imgEl.onerror = () => {
          // 404 means no cached thumbnail yet (existing R2 image first view) -> generate & cache
          imgEl.onerror = null;
          enqueueBackfill(item, imgEl, skeletonEl, badgeEl);
        };
        imgEl.src = item.thumbUrl;
      }

      function updateScopeHint(filteredCount) {
        const total = state.items.length;
        loadedCountBadge.textContent =
          state.filterText.trim()
            ? '筛选命中 ' + filteredCount + ' / 已加载 ' + total + ' 张'
            : '已加载 ' + total + ' 张';

        if (state.prefix) {
          scopeText.textContent =
            '当前 R2 前缀：「' + state.prefix + '」· 右侧筛选仅作用于当前已加载的 ' + total + ' 张图片。';
          btnClearPrefix.classList.remove('hidden');
        } else {
          scopeText.textContent =
            '搜索范围：右侧筛选仅作用于当前已加载的 ' + total + ' 张图片；查深层目录请使用左侧 R2 前缀查询（游标分页，不会扫全桶）。';
          btnClearPrefix.classList.add('hidden');
        }
      }

      function renderSkeletons(count) {
        galleryGrid.innerHTML = '';
        for (let i = 0; i < count; i++) {
          const card = document.createElement('div');
          card.className = 'img-card';
          card.innerHTML =
            '<div class="thumb-box"><div class="thumb-skeleton"></div></div>' +
            '<div class="card-body"><div class="card-title" style="color:transparent;background:#eef1f5;border-radius:6px">loading</div></div>';
          galleryGrid.appendChild(card);
        }
      }

      function renderGallery() {
        const q = state.filterText.trim().toLowerCase();
        const visible = q
          ? state.items.filter((item) => item.key.toLowerCase().includes(q))
          : state.items;

        updateScopeHint(visible.length);
        galleryGrid.innerHTML = '';

        if (visible.length === 0) {
          emptyState.classList.remove('hidden');
          if (state.items.length === 0 && !state.prefix) {
            emptyTitle.textContent = '图库里还没有图片';
            emptyDesc.textContent = '点击上方的「上传图片」按钮，或者直接把图片拖进来即可开始使用。';
            btnEmptyUpload.classList.remove('hidden');
          } else {
            emptyTitle.textContent = '没有找到匹配的图片';
            emptyDesc.textContent = '可以清空筛选词或更换路径前缀，也可以点击下方加载更多。';
            btnEmptyUpload.classList.add('hidden');
          }
        } else {
          emptyState.classList.add('hidden');
          const observer = getThumbObserver();

          for (const item of visible) {
            const card = document.createElement('article');
            card.className = 'img-card';
            card.dataset.key = item.key;

            const thumbBox = document.createElement('div');
            thumbBox.className = 'thumb-box';
            thumbBox.dataset.key = item.key;
            thumbBox.title = '点击查看原图预览';
            thumbBox.addEventListener('click', () => openLightbox(item));

            const skeleton = document.createElement('div');
            skeleton.className = 'thumb-skeleton';
            const img = document.createElement('img');
            img.alt = item.key;
            img.decoding = 'async';
            const badge = document.createElement('span');
            badge.className = 'thumb-badge hidden';

            thumbBox.append(skeleton, img, badge);
            observer.observe(thumbBox);

            const body = document.createElement('div');
            body.className = 'card-body';

            const title = document.createElement('div');
            title.className = 'card-title';
            title.textContent = item.key;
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
            copyBtn.className = 'btn btn-soft btn-sm';
            copyBtn.textContent = '复制直链';
            copyBtn.addEventListener('click', () => copyDirectUrl(item.url));

            const openBtn = document.createElement('a');
            openBtn.className = 'btn btn-secondary btn-sm';
            openBtn.textContent = '打开原图';
            openBtn.href = item.url;
            openBtn.target = '_blank';
            openBtn.rel = 'noopener';

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'btn btn-danger-ghost btn-sm btn-delete-card';
            delBtn.textContent = '删除';
            delBtn.addEventListener('click', () => openDeleteModal(item));

            actions.append(copyBtn, openBtn, delBtn);
            body.append(title, meta, actions);
            card.append(thumbBox, body);
            galleryGrid.appendChild(card);
          }
        }

        if (state.hasMore) {
          btnLoadMore.classList.remove('hidden');
          paginationInfo.textContent = '使用 R2 游标分页，点击可继续加载下一页';
        } else {
          btnLoadMore.classList.add('hidden');
          paginationInfo.textContent = state.items.length > 0 ? '已全部加载完毕' : '';
        }
      }

      async function loadImages(reset) {
        if (state.loading) return;
        state.loading = true;
        galleryError.classList.add('hidden');

        if (reset) {
          state.items = [];
          state.cursor = null;
          state.hasMore = false;
          renderSkeletons(6);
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
            if (reset) galleryGrid.innerHTML = '';
          }
        } finally {
          state.loading = false;
          btnLoadMore.disabled = false;
          btnLoadMore.textContent = '加载更多';
        }
      }

      // Upload Queue Handling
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
        uploadQueueSummary.textContent =
          '上传任务（已完成 ' + doneCount + ' / ' + state.uploads.length + '）';
        uploadQueueList.innerHTML = '';

        for (const task of state.uploads) {
          const el = document.createElement('div');
          el.className = 'upload-item';

          const top = document.createElement('div');
          top.className = 'upload-item-top';

          const nameWrap = document.createElement('div');
          const nameEl = document.createElement('div');
          nameEl.className = 'upload-item-name';
          nameEl.textContent = task.targetPath;
          const metaEl = document.createElement('div');
          metaEl.className = 'upload-item-meta';
          metaEl.textContent = formatBytes(task.file.size) + (task.note ? ' · ' + task.note : '');
          nameWrap.append(nameEl, metaEl);

          const statusEl = document.createElement('span');
          statusEl.className = 'upload-status status-' + task.status;
          if (task.status === 'uploading') statusEl.textContent = task.stage || '上传中 ' + task.progress + '%';
          else if (task.status === 'success') statusEl.textContent = '上传成功';
          else if (task.status === 'conflict') statusEl.textContent = '同名冲突（未覆盖）';
          else statusEl.textContent = '上传失败';

          top.append(nameWrap, statusEl);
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
            copyBtn.textContent = '复制直链';
            copyBtn.addEventListener('click', () => copyDirectUrl(task.item.url));

            const openBtn = document.createElement('a');
            openBtn.className = 'btn btn-secondary btn-sm';
            openBtn.textContent = '打开原图';
            openBtn.href = task.item.url;
            openBtn.target = '_blank';
            openBtn.rel = 'noopener';

            actions.append(copyBtn, openBtn);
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
            try {
              data = JSON.parse(xhr.responseText || '{}');
            } catch {}

            if (xhr.status === 401) {
              showAuth('登录状态已失效，请重新输入管理密钥。');
              resolve();
              return;
            }

            if (xhr.status === 201 && data.item) {
              task.status = 'success';
              task.progress = 100;
              task.item = data.item;
              task.note = data.thumbReady ? '已同时生成缩略图' : '已上传';
              // Prepend to gallery if matches current prefix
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
        const files = Array.from(fileList || []);
        if (files.length === 0) return;

        const folder = uploadFolderInput.value
          .trim()
          .replace(/\\\\/g, '/')
          .replace(/^\\/+|\\/+$/g, '');

        const newTasks = files.map((file) => ({
          id: Math.random().toString(36).slice(2),
          file,
          targetPath: folder ? folder + '/' + file.name : file.name,
          status: 'uploading',
          progress: 0,
          stage: '等待上传…',
          note: '',
          item: null,
        }));

        state.uploads = newTasks.concat(state.uploads);
        renderUploadQueue();

        // Upload sequentially or 2 at a time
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

      function openLightbox(item) {
        state.lightboxItem = item;
        lightboxImg.src = item.url;
        lightboxImg.alt = item.key;
        lightboxName.textContent = item.key;
        lightboxMeta.textContent = formatBytes(item.size) + ' · ' + formatDate(item.uploaded);
        lightboxOpen.href = item.url;
        lightboxModal.classList.remove('hidden');
      }

      function closeLightbox() {
        state.lightboxItem = null;
        lightboxImg.src = '';
        lightboxModal.classList.add('hidden');
      }

      // Event bindings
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
          showApp();
          loadImages(true);
        } catch {
          authError.textContent = '网络请求失败，请稍后重试';
          authError.classList.remove('hidden');
        } finally {
          loginSubmit.disabled = false;
          loginSubmit.textContent = '登录后台';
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

      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      });
      dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer && e.dataTransfer.files) {
          handleFilesSelected(e.dataTransfer.files);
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
        state.prefix = prefixInput.value.trim().replace(/^\\/+/, '');
        loadImages(true);
      });

      btnClearPrefix.addEventListener('click', () => {
        prefixInput.value = '';
        state.prefix = '';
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
        if (state.lightboxItem) copyDirectUrl(state.lightboxItem.url);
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
        }
      });

      // Boot: check server-side session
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
