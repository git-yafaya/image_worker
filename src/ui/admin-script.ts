// 管理后台的浏览器端逻辑: 路由, 侧栏文件夹树, 瀑布流, 多选批量操作, 上传队列, 缩略图回填, 大图预览。
// 用 String.raw 原样输出, 浏览器代码里不能出现反引号和美元符加花括号。
import { icon } from './icons';

const CLIENT_ICONS = {
  check: icon('check', 14),
  link: icon('link', 13),
  retry: icon('retry', 14),
};

export const ADMIN_SCRIPT = String.raw`
(function () {
  'use strict';

  const ICONS = ${JSON.stringify(CLIENT_ICONS)};
  const PAGE_SIZE = 40;
  const FULL_PAGE = 500; // 与后端 MAX_LIST_LIMIT 一致: 按时间浏览要拉全部图片才能排序
  const THUMB_MAX_DIM = 560;
  const THUMB_QUALITY = 0.8;
  const SMALL_IMAGE_BYTES = 48 * 1024; // 与后端一致: 更小的图直接当缩略图用
  const DELETE_BATCH = 20; // 与后端 MAX_BATCH_DELETE 一致
  const MOVE_BATCH = 10; // 与后端 MAX_BATCH_MOVE 一致
  const UPLOAD_CONCURRENCY = 3;
  const BACKFILL_CONCURRENCY = 2;
  const MIN_RATIO = 0.45; // 卡片宽高比夹在这个范围, 避免超长图霸屏
  const MAX_RATIO = 2.4;
  const ROOT_LABEL = '图库';
  const LINK_LABELS = { url: '链接', markdown: 'Markdown', html: 'HTML', bbcode: 'BBCode' };

  const $ = (id) => document.getElementById(id);
  const authView = $('auth-view');
  const appView = $('app-view');
  const loginForm = $('login-form');
  const loginKey = $('login-key');
  const loginSubmit = $('login-submit');
  const authError = $('auth-error');
  const navEl = $('nav');
  const navThumb = $('nav-thumb');
  const treeEl = $('tree');
  const crumbsEl = $('crumbs');
  const filterInput = $('filter-input');
  const viewSeg = $('view-seg');
  const btnSelect = $('btn-select');
  const btnMenu = $('btn-menu');
  const menu = $('menu');
  const galleryError = $('gallery-error');
  const foldersEl = $('folders');
  const gridEl = $('grid');
  const emptyEl = $('empty');
  const moreEl = $('more');
  const fileInput = $('file-input');
  const dropPill = $('drop-pill');
  const selbar = $('selbar');
  const selCount = $('sel-count');
  const tray = $('tray');
  const trayList = $('tray-list');
  const trayTitle = $('tray-title');
  const trayCopy = $('tray-copy');
  const trayClose = $('tray-close');
  const confirmModal = $('confirm-modal');
  const promptModal = $('prompt-modal');
  const promptForm = $('prompt-form');
  const promptInput = $('prompt-input');
  const promptOk = $('prompt-ok');
  const promptError = $('prompt-error');
  const keyModal = $('key-modal');
  const lightbox = $('lightbox');
  const lbImg = $('lb-img');
  const lbFull = $('lb-full');

  function readPrefs() {
    try {
      return JSON.parse(localStorage.getItem('iw_prefs') || '{}') || {};
    } catch (e) {
      return {};
    }
  }
  const prefs = Object.assign({ link: 'url', conflict: 'rename', naming: 'original', view: 'flat' }, readPrefs());
  function savePrefs() {
    try {
      localStorage.setItem('iw_prefs', JSON.stringify(prefs));
    } catch (e) {
      toast('浏览器禁止保存设置，仅本次有效', 'error');
    }
  }

  const state = {
    prefix: '',
    items: [],
    folders: [],
    cursor: null,
    hasMore: false,
    loading: false,
    loadSeq: 0,
    filter: '',
    selected: new Set(),
    anchorKey: null,
    selecting: false,
    lbKey: null,
    lbIndex: 0,
  };
  const cards = new Map(); // key -> 卡片元素, 列表刷新时复用, 不闪
  const ratios = new Map(); // key -> 宽高比, 缩略图加载后记录

  // ---------- 小工具 ----------
  function pad(n) {
    return String(n).padStart(2, '0');
  }
  function fmtBytes(n) {
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1048576).toFixed(1) + ' MB';
  }
  function fmtDate(iso) {
    const d = new Date(iso);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function normFolder(raw) {
    const parts = String(raw || '').replace(/\\/g, '/').split('/').map((s) => s.trim()).filter(Boolean);
    return parts.length ? parts.join('/') + '/' : '';
  }
  function folderLabel(prefix) {
    return prefix ? prefix.slice(0, -1) : ROOT_LABEL;
  }
  // 文件或文件夹路径经过的每一级目录: a/b/x.png 和 a/b/ 都得到 [a/, a/b/]
  function levelsOf(path) {
    const parts = path.split('/').slice(0, -1);
    return parts.map((_, i) => parts.slice(0, i + 1).join('/') + '/');
  }
  function findItem(key) {
    return state.items.find((i) => i.key === key);
  }
  function fullUrl(item) {
    return location.origin + item.url;
  }
  function escapeAttr(s) {
    return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }
  function formatLink(item) {
    const url = fullUrl(item);
    if (prefs.link === 'markdown') return '![' + item.name + '](' + url + ')';
    if (prefs.link === 'html') return '<img src="' + url + '" alt="' + escapeAttr(item.name) + '">';
    if (prefs.link === 'bbcode') return '[img]' + url + '[/img]';
    return url;
  }
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function toast(message, type, action) {
    const node = el('div', 'toast' + (type === 'error' ? ' error' : ''));
    node.appendChild(el('span', '', message));
    if (action) {
      const b = el('button', '', action.label);
      b.type = 'button';
      b.addEventListener('click', () => {
        node.remove();
        action.run();
      });
      node.appendChild(b);
    }
    $('toasts').appendChild(node);
    setTimeout(() => node.remove(), action ? 6000 : 2600);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      // 非 HTTPS 或浏览器拒绝时退回旧接口
      const ta = el('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (err) {
        ok = false;
      }
      ta.remove();
      return ok;
    }
  }
  async function copyLinks(items) {
    if (!items.length) return;
    const ok = await copyText(items.map(formatLink).join('\n'));
    if (ok) toast(items.length > 1 ? '已复制 ' + items.length + ' 个链接' : '已复制链接');
    else toast('浏览器拦截了剪贴板', 'error', { label: '重试', run: () => copyLinks(items) });
  }

  async function api(url, options) {
    const res = await fetch(url, Object.assign({ credentials: 'same-origin' }, options));
    let data = {};
    try {
      data = await res.json();
    } catch (e) {
      data = {};
    }
    if (res.status === 401) {
      showAuth('登录已失效，请重新输入密钥。');
      throw new Error('UNAUTHORIZED');
    }
    if (!res.ok) throw new Error(data.error || '请求失败（HTTP ' + res.status + '）');
    return data;
  }
  function jsonBody(method, body) {
    return { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
  }
  function reportError(err, prefix) {
    if (err && err.message === 'UNAUTHORIZED') return;
    toast((prefix || '') + (err && err.message ? err.message : '操作失败'), 'error');
  }

  // ---------- 登录 ----------
  function showAuth(message) {
    appView.classList.add('hidden');
    authView.classList.remove('hidden');
    document.querySelectorAll('.modal.open').forEach((m) => m.classList.remove('open'));
    closeLightbox();
    clearSelection();
    treeCache.clear();
    treeReqs.clear();
    authError.textContent = message || '';
    authError.classList.toggle('hidden', !message);
    loginKey.focus();
  }
  function showApp() {
    authView.classList.add('hidden');
    appView.classList.remove('hidden');
    enterRoute();
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginSubmit.disabled = true;
    authError.classList.add('hidden');
    try {
      const res = await fetch('/api/admin/login', jsonBody('POST', { key: loginKey.value }));
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || '登录失败');
      loginKey.value = '';
      loginKey.type = 'password';
      showApp();
    } catch (err) {
      authError.textContent = err.message === 'Failed to fetch' ? '网络异常，请稍后重试' : err.message;
      authError.classList.remove('hidden');
    } finally {
      loginSubmit.disabled = false;
    }
  });
  $('btn-eye').addEventListener('click', () => {
    loginKey.type = loginKey.type === 'password' ? 'text' : 'password';
  });

  // ---------- 路由: #/a/b/ 按文件夹浏览, #/a/b/?time 按时间平铺, 空 hash 是根目录加上次的方式 ----------
  function parseRoute(hash) {
    const parts = hash.replace(/^#\/?/, '').split('?');
    const view = !hash ? prefs.view : parts[1] === 'time' ? 'flat' : 'folders';
    try {
      return { prefix: normFolder(parts[0].split('/').map(decodeURIComponent).join('/')), view };
    } catch (e) {
      return { prefix: '', view }; // 地址被截断或改坏时回到根目录
    }
  }
  function routeHash(prefix, view) {
    return '#/' + prefix.split('/').map(encodeURIComponent).join('/') + (view === 'flat' ? '?time' : '');
  }
  let slideNext = false; // 只有用户点导航时选中背景才滑动, 后退和首次显示直接就位
  function goTo(prefix, view = prefs.view) {
    const hash = routeHash(prefix, view);
    slideNext = true;
    if (location.hash === hash) {
      treeReqs.clear(); // 再点一次当前位置等于手动刷新, 树也重新取
      enterRoute();
    } else {
      location.hash = hash;
    }
  }
  window.addEventListener('hashchange', () => {
    if (!appView.classList.contains('hidden')) enterRoute();
  });

  function enterRoute() {
    const route = parseRoute(location.hash);
    // 空 hash 的含义会随 prefs.view 变, 先写成明确的地址, 后退时才能还原浏览方式
    if (!location.hash) history.replaceState(null, '', routeHash(route.prefix, route.view));
    if (prefs.view !== route.view) {
      prefs.view = route.view;
      savePrefs();
    }
    state.prefix = route.prefix;
    state.items = [];
    state.folders = [];
    state.cursor = null;
    state.hasMore = false;
    state.filter = '';
    filterInput.value = '';
    clearSelection();
    cards.forEach((card) => card.remove());
    cards.clear();
    groupHeads.forEach((head) => head.remove());
    groupHeads.clear();
    foldersEl.textContent = '';
    folderTiles.clear();
    emptyEl.classList.add('hidden');
    window.scrollTo(0, 0);
    renderCrumbs();
    renderViewSeg();
    renderNav();
    placeThumb(slideNext, true);
    slideNext = false;
    showSkeletons();
    load(true);
    loadTree();
  }

  async function load(reset) {
    if (state.loading && !reset) return;
    const seq = ++state.loadSeq;
    state.loading = true;
    let ok = false;
    if (!reset) moreEl.classList.remove('hidden');
    galleryError.classList.add('hidden');
    const byTime = prefs.view === 'flat';
    const params = new URLSearchParams({ limit: String(byTime ? FULL_PAGE : PAGE_SIZE) });
    if (state.prefix) params.set('prefix', state.prefix);
    if (prefs.view === 'folders') params.set('delimiter', '/');
    if (!reset && state.cursor) params.set('cursor', state.cursor);
    try {
      const data = await api('/api/admin/images?' + params.toString());
      if (seq !== state.loadSeq) return;
      const known = new Set(state.items.map((i) => i.key));
      state.items = reset ? data.items : state.items.concat(data.items.filter((i) => !known.has(i.key)));
      const folders = reset ? data.folders || [] : state.folders.concat(data.folders || []);
      state.folders = Array.from(new Set(folders));
      state.cursor = data.cursor;
      state.hasMore = data.hasMore;
      ok = true;
    } catch (err) {
      if (seq !== state.loadSeq || err.message === 'UNAUTHORIZED') return;
      galleryError.textContent = '加载失败：' + err.message;
      galleryError.classList.remove('hidden');
    } finally {
      if (seq === state.loadSeq) {
        state.loading = false;
        render();
        // 按时间浏览不能边滚边加载 (R2 只能按文件名分页), 一口气拉完
        if (ok && byTime && state.hasMore) load(false);
      }
    }
  }

  // 首屏或翻页后若底部仍在视野内, 继续加载下一页
  function maybeLoadMore() {
    if (!state.hasMore || state.loading) return;
    if (moreEl.getBoundingClientRect().top < window.innerHeight + 600) load(false);
  }
  new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) maybeLoadMore();
  }, { rootMargin: '600px 0px' }).observe(moreEl);

  // ---------- 渲染 ----------
  function visibleItems() {
    const q = state.filter.trim().toLowerCase();
    if (!q) return state.items;
    return state.items.filter((i) => i.key.slice(state.prefix.length).toLowerCase().includes(q));
  }
  function visibleFolders() {
    const q = state.filter.trim().toLowerCase();
    return state.folders.filter((f) => !q || f.slice(state.prefix.length).toLowerCase().includes(q));
  }

  function render() {
    if (prefs.view === 'flat') state.items.sort(byNewest);
    renderCrumbs();
    renderFolders();
    renderGrid();
    const nothing = !state.loading && !state.items.length && !state.folders.length;
    emptyEl.classList.toggle('hidden', !nothing || !galleryError.classList.contains('hidden'));
    $('empty-title').textContent = state.prefix ? '「' + folderLabel(state.prefix) + '」还是空的' : '图库里还没有图片';
    moreEl.classList.toggle('hidden', !state.hasMore);
    updateSelectionUI();
    syncLightbox();
    requestAnimationFrame(maybeLoadMore);
  }

  function renderCrumbs() {
    crumbsEl.textContent = '';
    const parts = state.prefix.split('/').filter(Boolean);
    const add = (label, prefix, current) => {
      const b = el('button', 'crumb', label);
      b.type = 'button';
      b.dataset.prefix = prefix;
      if (current) b.setAttribute('aria-current', 'page');
      crumbsEl.appendChild(b);
    };
    add(prefs.view === 'flat' ? '全部图片' : '文件夹', '', parts.length === 0);
    let acc = '';
    parts.forEach((part, i) => {
      acc += part + '/';
      crumbsEl.appendChild(el('span', 'crumb-sep', '/'));
      add(part, acc, i === parts.length - 1);
    });
    crumbsEl.scrollLeft = crumbsEl.scrollWidth;
  }

  // 让容器里的节点和 list 一致: 按 prefix 复用, 只增删有变化的, 刷新时不闪
  function syncNodes(container, nodes, list, build) {
    const keep = new Set(list);
    nodes.forEach((node, prefix) => {
      if (keep.has(prefix)) return;
      node.remove();
      nodes.delete(prefix);
    });
    let prev = null;
    for (const prefix of list) {
      let node = nodes.get(prefix);
      if (!node) {
        node = build(prefix);
        nodes.set(prefix, node);
      }
      const expected = prev ? prev.nextSibling : container.firstChild;
      if (expected !== node) container.insertBefore(node, expected);
      prev = node;
    }
  }

  // ---------- 侧栏: 导航项, 文件夹树, 选中背景 ----------
  const treeItems = new Map(); // prefix -> 树节点元素
  const treeCache = new Map(); // prefix -> 子目录列表, 刷新期间继续用旧的
  const treeReqs = new Map(); // prefix -> 请求标记, 进行中和已完成的都在; 清掉就会重取, 旧响应也随之作废

  // 只展开当前路径; 刚新建的目录不在列表里, 也要补上
  function treeRows() {
    const path = levelsOf(state.prefix);
    const rows = [];
    const walk = (parent, depth) => {
      const next = path[depth];
      const children = new Set((treeCache.get(parent) || []).concat(next || []));
      Array.from(children).sort().forEach((child) => {
        rows.push(child);
        if (child === next) walk(child, depth + 1);
      });
    };
    walk('', 0);
    return rows;
  }
  function buildTreeItem(prefix) {
    const parts = prefix.split('/');
    const b = el('button', 'tree-item');
    b.type = 'button';
    b.dataset.prefix = prefix;
    b.style.setProperty('--depth', String(parts.length - 2));
    b.appendChild(el('span', '', parts[parts.length - 2]));
    return b;
  }
  function renderNav() {
    syncNodes(treeEl, treeItems, treeRows(), buildTreeItem);
    const mark = (node, value) => {
      if (value) node.setAttribute('aria-current', value);
      else node.removeAttribute('aria-current');
    };
    // 在子目录里时「文件夹」标成 true (上级), 窄屏不显示树, 靠它保持选中
    navEl.querySelectorAll('[data-nav]').forEach((b) => {
      if (state.prefix) mark(b, b.dataset.nav === 'folders' && 'true');
      else mark(b, b.dataset.nav === prefs.view && 'page');
    });
    treeItems.forEach((node, prefix) => mark(node, prefix === state.prefix && 'page'));
  }

  // 位置没变就什么都不动, 免得数据回来时打断正在进行的滑动
  function placeThumb(slide, reveal) {
    const page = navEl.querySelector('[aria-current="page"]');
    const current = page && page.offsetWidth ? page : navEl.querySelector('[aria-current="true"]');
    const shown = !!current && current.offsetWidth > 0;
    navThumb.classList.toggle('hidden', !shown);
    if (!shown) return;
    const top = current.offsetTop;
    const height = current.offsetHeight;
    const box = { '--x': current.offsetLeft, '--y': top, '--w': current.offsetWidth, '--h': height };
    const moved = Object.keys(box).filter((k) => navThumb.style.getPropertyValue(k) !== box[k] + 'px');
    if (moved.length) navEl.classList.toggle('sliding', slide);
    moved.forEach((k) => navThumb.style.setProperty(k, box[k] + 'px'));
    if (!moved.length && !reveal) return;
    // 不用 scrollIntoView, 它会带着整个页面一起滚
    if (top < navEl.scrollTop) navEl.scrollTop = top;
    else if (top + height > navEl.scrollTop + navEl.clientHeight) navEl.scrollTop = top + height - navEl.clientHeight;
  }
  navThumb.addEventListener('transitionend', () => navEl.classList.remove('sliding'));
  new ResizeObserver(() => placeThumb(false, true)).observe(navEl);

  function loadTree() {
    if (appView.classList.contains('hidden')) return;
    [''].concat(levelsOf(state.prefix)).forEach(loadTreeLevel);
  }
  async function loadTreeLevel(parent) {
    if (treeReqs.has(parent)) return;
    const req = {};
    treeReqs.set(parent, req);
    const params = new URLSearchParams({ limit: String(FULL_PAGE), delimiter: '/' });
    if (parent) params.set('prefix', parent);
    const folders = [];
    try {
      let hasMore = true;
      while (hasMore) {
        const data = await api('/api/admin/images?' + params.toString());
        if (treeReqs.get(parent) !== req) return;
        folders.push(...(data.folders || []));
        hasMore = data.hasMore;
        if (hasMore) params.set('cursor', data.cursor);
      }
    } catch (err) {
      // 主列表会报同样的错, 这里保留旧的树, 去掉标记让下次进入时重试
      if (treeReqs.get(parent) === req) treeReqs.delete(parent);
      return;
    }
    treeCache.set(parent, folders);
    renderNav();
    placeThumb(false, false);
  }
  // 图片增减后调用 (state.items 已更新): 文件夹可能新增或变空时才重新取树
  function refreshTree(added, removed) {
    const isNew = added.some((key) => {
      const levels = levelsOf(key);
      return levels.some((dir, i) => !(treeCache.get(levels[i - 1] || '') || []).includes(dir));
    });
    const maybeEmpty = removed.some((key) => {
      const dir = key.slice(0, key.lastIndexOf('/') + 1);
      return dir && !state.items.some((i) => i.key.startsWith(dir));
    });
    if (!isNew && !maybeEmpty) return;
    treeReqs.clear();
    loadTree();
  }

  // 文件夹画成一叠照片: 按 key 复用节点, 进入视野后再取前三张做封面
  const folderTiles = new Map();
  const coverObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      coverObserver.unobserve(entry.target);
      loadCovers(entry.target);
    }
  }, { rootMargin: '300px 0px' });

  function renderFolders() {
    const list = visibleFolders();
    foldersEl.classList.toggle('hidden', list.length === 0);
    syncNodes(foldersEl, folderTiles, list, buildFolder);
  }
  function buildFolder(prefix) {
    const b = el('button', 'folder');
    b.type = 'button';
    b.dataset.prefix = prefix;
    const pile = el('span', 'pile');
    for (let i = 0; i < 3; i++) pile.appendChild(el('span', 'sheet'));
    b.append(pile, el('span', 'folder-name', prefix.slice(state.prefix.length, -1)));
    coverObserver.observe(b);
    return b;
  }
  async function loadCovers(tile) {
    let items;
    try {
      const data = await api('/api/admin/images?' + new URLSearchParams({ prefix: tile.dataset.prefix, limit: '3' }).toString());
      items = data.items.filter((i) => i.contentType.startsWith('image/'));
    } catch (err) {
      return; // 封面只是装饰, 取不到就保持空白相纸
    }
    if (!tile.isConnected) return;
    const sheets = tile.querySelectorAll('.sheet');
    items.slice(0, 3).forEach((item, i) => {
      const sheet = sheets[2 - i]; // 第一张放最上面
      let img = sheet.querySelector('img');
      if (img && img.dataset.key === item.key) return;
      if (!img) {
        img = el('img');
        img.alt = '';
        img.draggable = false;
        img.decoding = 'async';
        sheet.appendChild(img);
      }
      img.dataset.key = item.key;
      img.onload = () => img.classList.add('loaded');
      // shortcut: 没有缩略图时直接用原图当封面, 大图多的话可改为复用卡片的回填队列
      img.onerror = () => {
        img.onerror = () => img.remove();
        img.src = item.url;
      };
      img.src = item.thumbUrl;
    });
  }

  function showSkeletons() {
    gridEl.querySelectorAll('.skeleton').forEach((n) => n.remove());
    const m = gridMetrics();
    for (let i = 0; i < 8; i++) {
      const s = el('div', 'card skeleton');
      const h = Math.round(m.colW / [1.3, 0.8, 1, 0.75, 1.5, 0.9, 1.2, 0.7][i]);
      s.style.height = h + 'px';
      s.style.gridRowEnd = 'span ' + (h + m.gap);
      gridEl.appendChild(s);
    }
  }

  function byNewest(a, b) {
    return a.uploaded < b.uploaded ? 1 : a.uploaded > b.uploaded ? -1 : a.key < b.key ? -1 : 1;
  }
  function monthOf(item) {
    const d = new Date(item.uploaded);
    return d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月';
  }

  // 按时间浏览时每个月前面插一个标题, 标题和卡片一样按 key 复用
  const groupHeads = new Map();
  function renderGrid() {
    gridEl.querySelectorAll('.skeleton').forEach((n) => n.remove());
    const list = visibleItems();
    const keep = new Set(list.map((i) => i.key));
    cards.forEach((card, key) => {
      const item = keep.has(key) ? findItem(key) : null;
      if (!item || card.dataset.etag !== item.etag) {
        card.remove();
        cards.delete(key);
      }
    });
    const months = prefs.view === 'flat' ? list.map(monthOf) : null;
    const counts = new Map();
    if (months) months.forEach((mo) => counts.set(mo, (counts.get(mo) || 0) + 1));
    groupHeads.forEach((head, mo) => {
      if (counts.has(mo)) return;
      head.remove();
      groupHeads.delete(mo);
    });
    const m = gridMetrics();
    let prev = null;
    // 只移动顺序不对的节点, 已加载的缩略图保持不动
    const place = (node) => {
      const expected = prev ? prev.nextSibling : gridEl.firstChild;
      if (expected !== node) gridEl.insertBefore(node, expected);
      prev = node;
    };
    list.forEach((item, i) => {
      if (months && months[i] !== months[i - 1]) {
        let head = groupHeads.get(months[i]);
        if (!head) {
          head = el('h2', 'group-head');
          head.append(el('span', '', months[i]), el('span', 'group-count'));
          groupHeads.set(months[i], head);
        }
        head.lastChild.textContent = counts.get(months[i]) + ' 张';
        place(head);
      }
      let card = cards.get(item.key);
      if (!card) {
        card = buildCard(item);
        cards.set(item.key, card);
        sizeCard(card, m);
      }
      place(card);
    });
  }

  // 瀑布流: 网格行高 1px, 每张卡按宽高比跨对应行数
  function gridMetrics() {
    const cs = getComputedStyle(gridEl);
    const cols = cs.gridTemplateColumns.split(' ').filter(Boolean).length || 1;
    const gap = Math.round(parseFloat(cs.columnGap) || 0);
    const width = gridEl.clientWidth || 800;
    return { colW: (width - gap * (cols - 1)) / cols, gap };
  }
  function sizeCard(card, m) {
    const h = Math.round(m.colW / (ratios.get(card.dataset.key) || 1));
    card.style.height = h + 'px';
    card.style.gridRowEnd = 'span ' + (h + m.gap);
  }
  new ResizeObserver(() => {
    const m = gridMetrics();
    cards.forEach((card) => sizeCard(card, m));
  }).observe(gridEl);

  function buildCard(item) {
    const card = el('div', 'card');
    card.tabIndex = 0;
    card.draggable = true;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', item.name);
    card.dataset.key = item.key;
    card.dataset.etag = item.etag;
    const img = el('img');
    img.alt = '';
    img.draggable = false;
    img.decoding = 'async';
    const info = el('div', 'card-info');
    info.append(el('span', 'card-name', item.name), el('span', 'card-size', fmtBytes(item.size)));
    const check = el('button', 'card-check');
    check.type = 'button';
    check.dataset.action = 'select';
    check.setAttribute('aria-label', '选择 ' + item.name);
    check.innerHTML = ICONS.check;
    const copy = el('button', 'card-copy');
    copy.type = 'button';
    copy.dataset.action = 'copy';
    copy.setAttribute('aria-label', '复制链接');
    copy.innerHTML = ICONS.link + '<span>复制</span>';
    card.append(img, info, check, copy);
    thumbObserver.observe(card);
    return card;
  }

  // ---------- 缩略图: 先读 R2 缓存, 没有就在浏览器生成并回存 ----------
  const thumbObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      thumbObserver.unobserve(entry.target);
      loadThumb(entry.target);
    }
  }, { rootMargin: '400px 0px' });

  function loadThumb(card) {
    const item = findItem(card.dataset.key);
    if (!item) return;
    if (!item.contentType.startsWith('image/')) {
      showCardError(card, (item.name.split('.').pop() || '文件').toUpperCase());
      return;
    }
    const img = card.querySelector('img');
    img.onload = () => markLoaded(card, img);
    img.onerror = () => {
      img.onerror = null;
      enqueueBackfill(card, item);
    };
    img.src = item.thumbUrl;
  }
  function markLoaded(card, img) {
    card.classList.add('loaded');
    if (!img.naturalWidth || !img.naturalHeight) return;
    const ratio = Math.min(MAX_RATIO, Math.max(MIN_RATIO, img.naturalWidth / img.naturalHeight));
    if (ratios.get(card.dataset.key) === ratio) return;
    ratios.set(card.dataset.key, ratio);
    sizeCard(card, gridMetrics());
  }
  function showCardError(card, text) {
    card.classList.add('loaded');
    if (!card.querySelector('.card-error')) card.appendChild(el('div', 'card-error', text));
  }

  async function makeThumb(blob) {
    if (!blob || !blob.type.startsWith('image/') || blob.type === 'image/svg+xml' || blob.size <= SMALL_IMAGE_BYTES) return null;
    let source = null;
    try {
      source = await createImageBitmap(blob);
      const scale = Math.min(1, THUMB_MAX_DIM / Math.max(source.width, source.height));
      const canvas = el('canvas');
      canvas.width = Math.max(1, Math.round(source.width * scale));
      canvas.height = Math.max(1, Math.round(source.height * scale));
      canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height);
      const toBlob = (type) => new Promise((resolve) => canvas.toBlob(resolve, type, THUMB_QUALITY));
      let out = await toBlob('image/webp');
      if (!out || out.type !== 'image/webp') out = await toBlob('image/jpeg');
      return out;
    } catch (e) {
      return null; // 解码失败 (如 HEIC) 时不生成缩略图, 列表直接显示原图
    } finally {
      if (source) source.close();
    }
  }

  const backfillQueue = [];
  let backfillActive = 0;
  function enqueueBackfill(card, item) {
    backfillQueue.push({ card, item });
    pumpBackfill();
  }
  function pumpBackfill() {
    while (backfillActive < BACKFILL_CONCURRENCY && backfillQueue.length) {
      const job = backfillQueue.shift();
      backfillActive++;
      runBackfill(job).finally(() => {
        backfillActive--;
        pumpBackfill();
      });
    }
  }
  async function runBackfill(job) {
    const { card, item } = job;
    if (!card.isConnected) return;
    const img = card.querySelector('img');
    try {
      const res = await fetch(item.url, { credentials: 'same-origin' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const blob = await res.blob();
      const thumb = await makeThumb(blob);
      const useThumb = thumb && thumb.size < blob.size;
      const objectUrl = URL.createObjectURL(useThumb ? thumb : blob);
      img.onload = () => {
        markLoaded(card, img);
        URL.revokeObjectURL(objectUrl);
      };
      img.onerror = () => showCardError(card, '无法预览');
      img.src = objectUrl;
      if (useThumb) {
        fetch('/api/admin/thumb?key=' + encodeURIComponent(item.key), {
          method: 'PUT',
          credentials: 'same-origin',
          headers: { 'Content-Type': thumb.type },
          body: thumb,
        }).catch((err) => console.warn('缩略图回存失败', item.key, err));
      }
    } catch (err) {
      showCardError(card, '无法预览');
    }
  }

  // ---------- 卡片交互与多选 ----------
  gridEl.addEventListener('click', (e) => {
    const card = e.target.closest('.card:not(.skeleton)');
    if (!card) return;
    const key = card.dataset.key;
    const action = e.target.closest('[data-action]');
    if (action && action.dataset.action === 'copy') return copyLinks([findItem(key)]);
    if (action || state.selecting || state.selected.size || e.metaKey || e.ctrlKey || e.shiftKey) {
      return toggleSelect(key, e.shiftKey);
    }
    openLightbox(key);
  });
  gridEl.addEventListener('keydown', (e) => {
    const card = e.target.closest('.card');
    if (!card || e.target !== card) return;
    if (e.key === 'Enter') openLightbox(card.dataset.key);
    else if (e.key === ' ') {
      e.preventDefault();
      toggleSelect(card.dataset.key, e.shiftKey);
    }
  });

  function toggleSelect(key, range) {
    const list = visibleItems();
    const a = list.findIndex((i) => i.key === state.anchorKey);
    const b = list.findIndex((i) => i.key === key);
    if (range && a !== -1 && b !== -1) {
      for (let i = Math.min(a, b); i <= Math.max(a, b); i++) state.selected.add(list[i].key);
    } else if (state.selected.has(key)) {
      state.selected.delete(key);
    } else {
      state.selected.add(key);
    }
    state.anchorKey = key;
    updateSelectionUI();
  }
  function selectAll() {
    visibleItems().forEach((i) => state.selected.add(i.key));
    updateSelectionUI();
  }
  function clearSelection() {
    state.selected.clear();
    state.anchorKey = null;
    state.selecting = false;
    updateSelectionUI();
  }
  function selectedItems() {
    return visibleItems().filter((i) => state.selected.has(i.key));
  }
  function updateSelectionUI() {
    // 被筛选隐藏或已删除的图不参与批量操作
    state.selected.forEach((key) => {
      if (!cards.has(key)) state.selected.delete(key);
    });
    const n = state.selected.size;
    cards.forEach((card, key) => {
      const on = state.selected.has(key);
      card.classList.toggle('selected', on);
      card.querySelector('.card-check').setAttribute('aria-pressed', String(on));
    });
    const active = state.selecting || n > 0;
    document.body.classList.toggle('selecting', active);
    selbar.classList.toggle('open', active);
    selCount.textContent = n ? '已选 ' + n + ' 张' : '选择图片';
    ['sel-copy', 'sel-move', 'sel-delete'].forEach((id) => {
      $(id).disabled = n === 0;
    });
    btnSelect.classList.toggle('active', active);
    btnSelect.setAttribute('aria-pressed', String(active));
  }

  btnSelect.addEventListener('click', () => {
    if (state.selecting || state.selected.size) clearSelection();
    else {
      state.selecting = true;
      updateSelectionUI();
    }
  });
  $('sel-all').addEventListener('click', selectAll);
  $('sel-clear').addEventListener('click', clearSelection);
  $('sel-copy').addEventListener('click', () => copyLinks(selectedItems()));
  $('sel-move').addEventListener('click', () => askMove(selectedItems()));
  $('sel-delete').addEventListener('click', () => askDelete(selectedItems()));

  // ---------- 删除 ----------
  let pendingDelete = [];
  function askDelete(items) {
    if (!items.length) return;
    pendingDelete = items;
    $('confirm-title').textContent = items.length > 1 ? '删除 ' + items.length + ' 张图片？' : '删除这张图片？';
    const names = items.slice(0, 8).map((i) => i.key);
    if (items.length > 8) names.push('…等 ' + items.length + ' 张');
    $('confirm-list').textContent = names.join('\n');
    openModal(confirmModal);
  }
  $('confirm-ok').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const keys = pendingDelete.map((i) => i.key);
    const gone = [];
    btn.disabled = true;
    try {
      for (let i = 0; i < keys.length; i += DELETE_BATCH) {
        const data = await api('/api/admin/images', jsonBody('DELETE', { keys: keys.slice(i, i + DELETE_BATCH) }));
        gone.push(...data.deleted, ...data.missing);
      }
      toast('已删除 ' + keys.length + ' 张');
    } catch (err) {
      reportError(err, '删除失败：');
    } finally {
      btn.disabled = false;
      closeModal(confirmModal);
      removeItems(gone);
    }
  });
  function removeItems(keys) {
    if (!keys.length) return;
    const gone = new Set(keys);
    state.items = state.items.filter((i) => !gone.has(i.key));
    render();
    refreshTree([], keys);
  }

  // ---------- 移动 / 重命名 / 新建文件夹 (共用一个输入弹窗) ----------
  let promptSubmit = null;
  function openPrompt(opts) {
    $('prompt-title').textContent = opts.title;
    $('prompt-label').textContent = opts.label;
    promptOk.textContent = opts.okText;
    promptInput.value = opts.value || '';
    promptError.classList.add('hidden');
    promptSubmit = opts.submit;
    openModal(promptModal);
    promptInput.focus();
    if (opts.selectName) {
      const start = promptInput.value.lastIndexOf('/') + 1;
      const dot = promptInput.value.lastIndexOf('.');
      promptInput.setSelectionRange(start, dot > start ? dot : promptInput.value.length);
    } else {
      promptInput.select();
    }
  }
  promptForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    promptOk.disabled = true;
    try {
      await promptSubmit(promptInput.value);
      closeModal(promptModal);
    } catch (err) {
      if (err.message !== 'UNAUTHORIZED') {
        promptError.textContent = err.message;
        promptError.classList.remove('hidden');
      }
    } finally {
      promptOk.disabled = false;
    }
  });

  function askMove(items) {
    if (!items.length) return;
    openPrompt({
      title: '移动 ' + items.length + ' 张图片',
      label: '目标文件夹，留空表示移到图库根目录',
      value: state.prefix.slice(0, -1),
      okText: '移动',
      submit: (value) => moveItems(items, normFolder(value)),
    });
  }

  async function moveItems(items, folder) {
    const moves = items.map((i) => ({ from: i.key, to: folder + i.name })).filter((m) => m.from !== m.to);
    if (!moves.length) throw new Error('这些图片已经在「' + folderLabel(folder) + '」里了');
    const moved = [];
    const failed = [];
    try {
      for (let i = 0; i < moves.length; i += MOVE_BATCH) {
        const data = await api('/api/admin/move', jsonBody('POST', { moves: moves.slice(i, i + MOVE_BATCH) }));
        moved.push(...data.moved);
        failed.push(...data.failed);
      }
    } finally {
      applyMoves(moved);
    }
    if (!moved.length && failed.length) throw new Error(failed[0].error);
    if (failed.length) toast(failed.length + ' 张未移动：' + failed[0].error, 'error');
    else toast('已移动 ' + moved.length + ' 张到「' + folderLabel(folder) + '」');
    return moved;
  }
  function applyMoves(moved) {
    if (!moved.length) return;
    const from = new Set(moved.map((m) => m.from));
    state.items = state.items.filter((i) => !from.has(i.key));
    moved.forEach((m) => placeItem(m.item));
    render();
    refreshTree(moved.map((m) => m.item.key), Array.from(from));
  }
  // 新文件属于当前视图就插到最前; 落在子文件夹时补上文件夹入口
  function placeItem(item) {
    if (!item.key.startsWith(state.prefix)) return;
    const rest = item.key.slice(state.prefix.length);
    const slash = rest.indexOf('/');
    if (prefs.view === 'folders' && slash !== -1) {
      const folder = state.prefix + rest.slice(0, slash + 1);
      if (!state.folders.includes(folder)) state.folders = state.folders.concat(folder).sort();
      const tile = folderTiles.get(folder);
      if (tile) loadCovers(tile);
      return;
    }
    state.items = [item].concat(state.items.filter((i) => i.key !== item.key));
  }

  function askRename(item) {
    openPrompt({
      title: '重命名',
      label: '文件路径',
      value: item.key,
      okText: '保存',
      selectName: true,
      submit: async (value) => {
        const to = value.trim();
        if (!to || to === item.key) return;
        const data = await api('/api/admin/move', jsonBody('POST', { moves: [{ from: item.key, to }] }));
        if (data.failed.length) throw new Error(data.failed[0].error);
        state.lbKey = data.moved[0].item.key;
        applyMoves(data.moved);
        toast('已重命名');
      },
    });
  }

  $('btn-new-folder').addEventListener('click', () => {
    openPrompt({
      title: '新建文件夹',
      label: '名称',
      value: '',
      okText: '创建',
      submit: async (value) => {
        const folder = normFolder(value);
        if (!folder) throw new Error('请输入文件夹名称');
        if (folder.split('/').some((s) => s === '.' || s === '..')) throw new Error('名称不能是 . 或 ..');
        goTo(state.prefix + folder, 'folders');
        toast('上传图片后文件夹才会保存');
      },
    });
  });

  // ---------- 上传 ----------
  const uploads = [];
  let uploadActive = 0;
  let uploadSeq = 0;

  function uploadName(file) {
    const name = file.name || '';
    // 粘贴的截图在各浏览器里都叫 image.png, 统一改成时间名
    const pasted = !name || /^image\.(png|jpe?g|gif|webp)$/i.test(name);
    if (prefs.naming !== 'date' && !pasted) return name;
    const d = new Date();
    const m = /\.[a-z0-9]+$/i.exec(name);
    const ext = m ? m[0].toLowerCase() : '.' + ((file.type.split('/')[1] || 'bin').replace('jpeg', 'jpg').replace('svg+xml', 'svg'));
    const stamp = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds());
    return stamp + '-' + Math.random().toString(36).slice(2, 6) + ext;
  }

  function addFiles(fileList, folder) {
    const files = Array.from(fileList || []).filter((f) => f && f.size > 0);
    if (!files.length) return;
    const batch = { total: files.length, done: 0 };
    for (const file of files) {
      uploads.push({
        id: ++uploadSeq,
        file,
        batch,
        path: folder + uploadName(file),
        status: 'queued',
        progress: 0,
        note: '等待中',
        item: null,
        preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : '',
        row: null,
      });
    }
    tray.classList.remove('hidden', 'collapsed');
    renderTray();
    pumpUploads();
  }

  function pumpUploads() {
    while (uploadActive < UPLOAD_CONCURRENCY) {
      const task = uploads.find((t) => t.status === 'queued');
      if (!task) break;
      uploadActive++;
      task.status = 'uploading';
      runUpload(task).finally(() => {
        uploadActive--;
        finishTask(task);
        pumpUploads();
      });
    }
  }

  async function runUpload(task) {
    task.note = '准备中';
    renderTask(task);
    const thumb = await makeThumb(task.file);
    const form = new FormData();
    form.append('file', task.file, task.file.name || 'upload');
    form.append('path', task.path);
    form.append('conflict', prefs.conflict);
    if (thumb && thumb.size < task.file.size) {
      form.append('thumb', thumb, thumb.type === 'image/jpeg' ? 'thumb.jpg' : 'thumb.webp');
    }
    const res = await xhrUpload(form, (pct) => {
      task.progress = pct;
      task.note = '上传中 ' + pct + '%';
      renderTask(task);
    });
    if (res.status === 401) {
      task.status = 'error';
      task.note = '登录已失效';
      showAuth('登录已失效，请重新输入密钥。');
    } else if (res.status === 201 && res.data.item) {
      task.status = 'done';
      task.item = res.data.item;
      task.progress = 100;
      task.note = res.data.renamed ? '重名，已存为 ' + res.data.item.name : fmtBytes(res.data.item.size);
      placeItem(res.data.item);
      render();
    } else {
      task.status = 'error';
      task.note = res.data.error || (res.status ? '上传失败（HTTP ' + res.status + '）' : '网络中断');
    }
  }

  function xhrUpload(form, onProgress) {
    return new Promise((resolve) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', '/api/admin/upload');
      xhr.withCredentials = true;
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) onProgress(Math.min(99, Math.round((e.loaded / e.total) * 100)));
      };
      xhr.onload = () => {
        let data = {};
        try {
          data = JSON.parse(xhr.responseText || '{}');
        } catch (e) {
          data = {};
        }
        resolve({ status: xhr.status, data });
      };
      xhr.onerror = () => resolve({ status: 0, data: {} });
      xhr.send(form);
    });
  }

  function finishTask(task) {
    renderTask(task);
    renderTrayHead();
    const batch = task.batch;
    batch.done++;
    if (batch.done < batch.total) return;
    const items = uploads.filter((t) => t.batch === batch && t.item).map((t) => t.item);
    const failed = batch.total - items.length;
    refreshTree(items.map((i) => i.key), []);
    if (items.length) {
      copyText(items.map(formatLink).join('\n')).then((ok) => {
        const what = items.length > 1 ? items.length + ' 个链接' : '链接';
        if (ok) toast('上传完成，已复制' + what);
        else toast('上传完成', '', { label: '复制' + what, run: () => copyLinks(items) });
      });
    }
    if (failed) toast(failed + ' 个文件上传失败', 'error');
    else if (!uploads.some((t) => t.status === 'queued' || t.status === 'uploading')) {
      setTimeout(() => tray.classList.add('collapsed'), 1600);
    }
  }

  function renderTray() {
    for (const task of uploads) {
      if (task.row) continue;
      const row = el('div', 'task');
      const img = el('img');
      img.alt = '';
      if (task.preview) img.src = task.preview;
      const main = el('div', 'task-main');
      const bar = el('div', 'task-bar');
      bar.appendChild(el('i'));
      main.append(el('div', 'task-name', task.path.split('/').pop()), el('div', 'task-meta'), bar);
      const action = el('button', 'btn btn-ghost btn-sm btn-icon');
      action.type = 'button';
      action.addEventListener('click', () => {
        if (task.status === 'done') copyLinks([task.item]);
        else if (task.status === 'error') {
          task.status = 'queued';
          task.batch = { total: 1, done: 0 };
          renderTask(task);
          pumpUploads();
        }
      });
      row.append(img, main, action);
      task.row = row;
      trayList.appendChild(row);
      renderTask(task);
    }
    renderTrayHead();
  }

  function renderTask(task) {
    const row = task.row;
    if (!row) return;
    const meta = row.querySelector('.task-meta');
    meta.textContent = task.note;
    meta.classList.toggle('error', task.status === 'error');
    row.querySelector('.task-bar').classList.toggle('hidden', task.status !== 'uploading' && task.status !== 'queued');
    row.querySelector('.task-bar i').style.width = task.progress + '%';
    const action = row.querySelector('button');
    action.classList.toggle('hidden', task.status !== 'done' && task.status !== 'error');
    action.innerHTML = task.status === 'error' ? ICONS.retry : ICONS.link;
    action.setAttribute('aria-label', task.status === 'error' ? '重试' : '复制链接');
  }

  function renderTrayHead() {
    const pending = uploads.filter((t) => t.status === 'queued' || t.status === 'uploading').length;
    const done = uploads.filter((t) => t.status === 'done').length;
    const failed = uploads.filter((t) => t.status === 'error').length;
    trayTitle.textContent = pending
      ? '正在上传 ' + done + ' / ' + (done + pending + failed)
      : '已上传 ' + done + ' 个' + (failed ? '，失败 ' + failed + ' 个' : '');
    trayCopy.classList.toggle('hidden', done === 0);
    trayClose.classList.toggle('hidden', pending > 0);
  }

  trayCopy.addEventListener('click', () => copyLinks(uploads.filter((t) => t.item).map((t) => t.item)));
  $('tray-toggle').addEventListener('click', () => tray.classList.toggle('collapsed'));
  trayClose.addEventListener('click', () => {
    uploads.forEach((t) => t.preview && URL.revokeObjectURL(t.preview));
    uploads.length = 0;
    trayList.textContent = '';
    tray.classList.add('hidden');
  });

  $('btn-upload').addEventListener('click', () => fileInput.click());
  $('btn-empty-upload').addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    addFiles(fileInput.files, state.prefix);
    fileInput.value = '';
  });
  window.addEventListener('paste', (e) => {
    if (appView.classList.contains('hidden') || document.querySelector('.modal.open')) return;
    const files = e.clipboardData ? Array.from(e.clipboardData.files) : [];
    if (!files.length) return;
    e.preventDefault();
    addFiles(files, state.prefix);
  });

  // ---------- 拖拽: 拖入文件上传, 拖动卡片到文件夹, 侧栏或面包屑 (带 data-prefix 的元素) 上移动 ----------
  let dragDepth = 0;
  let draggingItems = null;
  let hoverTarget = null;

  function dragKind(e) {
    if (draggingItems) return 'move';
    const types = e.dataTransfer ? Array.from(e.dataTransfer.types || []) : [];
    return types.includes('Files') && !appView.classList.contains('hidden') ? 'files' : null;
  }
  function updateDrop(target, kind) {
    const t = target && target.closest ? target.closest('[data-prefix]') : null;
    if (hoverTarget !== t) {
      if (hoverTarget) hoverTarget.classList.remove('drop-hover');
      if (t) t.classList.add('drop-hover');
      hoverTarget = t;
    }
    const dest = t ? t.dataset.prefix : kind === 'files' ? state.prefix : null;
    if (kind === 'files') dropPill.textContent = '上传到「' + folderLabel(dest) + '」';
    else dropPill.textContent = dest === null ? '拖到文件夹上即可移动' : '移动 ' + draggingItems.length + ' 张到「' + folderLabel(dest) + '」';
    document.body.classList.toggle('dropping', kind === 'files');
    document.body.classList.toggle('moving', kind === 'move');
    return dest;
  }
  function endDrag() {
    dragDepth = 0;
    if (hoverTarget) hoverTarget.classList.remove('drop-hover');
    hoverTarget = null;
    document.body.classList.remove('dropping', 'moving');
  }

  window.addEventListener('dragenter', (e) => {
    const kind = dragKind(e);
    if (!kind) return;
    e.preventDefault();
    dragDepth++;
    updateDrop(e.target, kind);
  });
  window.addEventListener('dragover', (e) => {
    const kind = dragKind(e);
    if (!kind) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = kind === 'move' ? 'move' : 'copy';
    updateDrop(e.target, kind);
  });
  window.addEventListener('dragleave', (e) => {
    if (!dragKind(e)) return;
    dragDepth = Math.max(0, dragDepth - 1);
    if (!dragDepth) endDrag();
  });
  window.addEventListener('drop', (e) => {
    const kind = dragKind(e);
    if (!kind) return;
    e.preventDefault();
    const dest = updateDrop(e.target, kind);
    const items = draggingItems;
    endDrag();
    if (kind === 'files') addFiles(e.dataTransfer.files, dest);
    else if (dest !== null) moveItems(items, dest).catch((err) => reportError(err));
  });

  gridEl.addEventListener('dragstart', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;
    const item = findItem(card.dataset.key);
    draggingItems = state.selected.has(item.key) ? selectedItems() : [item];
    e.dataTransfer.effectAllowed = 'copyMove';
    // 拖到别的应用里时得到的是外链
    e.dataTransfer.setData('text/plain', draggingItems.map(formatLink).join('\n'));
  });
  gridEl.addEventListener('dragend', () => {
    draggingItems = null;
    endDrag();
  });

  // ---------- 侧栏, 文件夹与面包屑点击 ----------
  navEl.addEventListener('click', (e) => {
    const t = e.target.closest('[data-nav], [data-prefix]');
    if (t) goTo(t.dataset.prefix || '', t.dataset.nav || 'folders');
  });
  function onPrefixClick(e) {
    const t = e.target.closest('[data-prefix]');
    if (t) goTo(t.dataset.prefix);
  }
  crumbsEl.addEventListener('click', onPrefixClick);
  foldersEl.addEventListener('click', onPrefixClick);

  filterInput.addEventListener('input', () => {
    state.filter = filterInput.value;
    render();
  });

  // 根目录的浏览方式由侧栏两个 tab 切换, 开关只在子目录里显示
  function renderViewSeg() {
    viewSeg.classList.toggle('hidden', !state.prefix);
    viewSeg.dataset.index = prefs.view === 'flat' ? '1' : '0';
    viewSeg.querySelectorAll('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === prefs.view)));
  }
  viewSeg.addEventListener('click', (e) => {
    const b = e.target.closest('[data-view]');
    if (b && b.dataset.view !== prefs.view) goTo(state.prefix, b.dataset.view);
  });

  // ---------- 设置菜单与主题 ----------
  function setMenu(open) {
    menu.classList.toggle('open', open);
    btnMenu.setAttribute('aria-expanded', String(open));
  }
  function renderMenu() {
    menu.querySelectorAll('[data-pref]').forEach((group) => {
      group.querySelectorAll('[data-value]').forEach((b) => {
        b.setAttribute('aria-checked', String(prefs[group.dataset.pref] === b.dataset.value));
      });
    });
    $('lb-copy-label').textContent = '复制' + LINK_LABELS[prefs.link];
  }
  btnMenu.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.menu-wrap')) setMenu(false);
  });
  menu.addEventListener('click', (e) => {
    const opt = e.target.closest('[data-value]');
    if (!opt) return;
    prefs[opt.parentElement.dataset.pref] = opt.dataset.value;
    savePrefs();
    renderMenu();
  });

  // 色块在顶栏和菜单里各有一组, 统一处理才能保持同步
  function renderThemes() {
    const theme = document.documentElement.getAttribute('data-theme');
    document.querySelectorAll('[data-theme-id]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.themeId === theme)));
  }
  document.addEventListener('click', (e) => {
    const swatch = e.target.closest('[data-theme-id]');
    if (!swatch) return;
    document.documentElement.setAttribute('data-theme', swatch.dataset.themeId);
    renderThemes();
    try {
      localStorage.setItem('iw_theme', swatch.dataset.themeId);
    } catch (err) {
      toast('浏览器禁止保存设置，仅本次有效', 'error');
    }
  });

  $('btn-logout').addEventListener('click', async () => {
    setMenu(false);
    try {
      await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' });
    } finally {
      showAuth();
    }
  });

  $('btn-change-key').addEventListener('click', () => {
    setMenu(false);
    $('key-form').reset();
    $('key-error').classList.add('hidden');
    openModal(keyModal);
    $('key-current').focus();
  });
  $('key-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errorEl = $('key-error');
    const newKey = $('key-new').value;
    if (newKey !== $('key-confirm').value) {
      errorEl.textContent = '两次输入的新密钥不一致';
      errorEl.classList.remove('hidden');
      return;
    }
    $('key-ok').disabled = true;
    try {
      await api('/api/admin/change-key', jsonBody('POST', { currentKey: $('key-current').value, newKey }));
      closeModal(keyModal);
      showAuth('密钥已更新，请用新密钥登录。');
    } catch (err) {
      if (err.message !== 'UNAUTHORIZED') {
        errorEl.textContent = err.message;
        errorEl.classList.remove('hidden');
      }
    } finally {
      $('key-ok').disabled = false;
    }
  });

  // ---------- 弹窗 ----------
  function openModal(modal) {
    modal.returnFocus = document.activeElement;
    modal.classList.add('open');
  }
  function closeModal(modal) {
    modal.classList.remove('open');
    if (modal.returnFocus && modal.returnFocus.isConnected) modal.returnFocus.focus();
  }
  document.querySelectorAll('.modal').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-close]')) closeModal(modal);
    });
  });

  // ---------- 大图预览 ----------
  function openLightbox(key) {
    state.lbKey = key;
    lightbox.returnFocus = document.activeElement;
    lightbox.classList.add('open');
    syncLightbox();
  }
  function closeLightbox() {
    if (!lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lbImg.removeAttribute('src');
    lbImg.dataset.key = '';
    lbFit = null;
    lightbox.classList.remove('loading');
    if (lightbox.returnFocus && lightbox.returnFocus.isConnected) lightbox.returnFocus.focus();
  }
  function syncLightbox() {
    if (!lightbox.classList.contains('open')) return;
    const list = visibleItems();
    let idx = list.findIndex((i) => i.key === state.lbKey);
    if (idx === -1) idx = Math.min(state.lbIndex, list.length - 1);
    if (idx < 0) return closeLightbox();
    const item = list[idx];
    state.lbKey = item.key;
    state.lbIndex = idx;
    $('lb-name').textContent = item.name;
    const meta = [fmtBytes(item.size), fmtDate(item.uploaded), idx + 1 + ' / ' + list.length + (state.hasMore ? '+' : '')];
    if (fullDims.has(item.key)) meta.push(fullDims.get(item.key));
    $('lb-meta').textContent = meta.join(' · ');
    if (lbImg.dataset.key !== item.key) {
      lbImg.dataset.key = item.key;
      showLightboxImage(item);
      $('lb-bg').style.backgroundImage = 'url("' + item.thumbUrl + '")';
    }
    $('lb-open').href = item.url;
    $('lb-prev').disabled = idx === 0;
    $('lb-next').disabled = idx === list.length - 1 && !state.hasMore;
    if (idx >= list.length - 3) maybeLoadMore();
  }
  // 预览默认只看缩略图省流量, 点「查看原图」才下载原图; 本次打开过原图的直接显示原图
  let lbFit = null;
  const fullDims = new Map(); // key -> 原图尺寸文字, 也代表原图已在浏览器缓存里
  function showLightboxImage(item) {
    lbFit = null;
    lbImg.removeAttribute('style');
    lbImg.alt = item.name;
    lbFull.classList.add('hidden');
    lightbox.classList.remove('loading');
    // 小图和 SVG 的「缩略图」就是原图本身, 直接按原图显示
    if (fullDims.has(item.key) || item.size <= SMALL_IMAGE_BYTES || item.contentType === 'image/svg+xml') {
      lbImg.removeAttribute('src');
      return loadOriginal(item);
    }
    lbImg.onload = () => {
      if (lbImg.dataset.key !== item.key || !lbImg.naturalWidth) return;
      const longSide = Math.max(lbImg.naturalWidth, lbImg.naturalHeight);
      const shrunk = longSide === THUMB_MAX_DIM; // 没缩小过的缩略图和原图一样清楚, 不用再给入口
      setLightboxFit(lbImg.naturalWidth, lbImg.naturalHeight, shrunk ? Infinity : longSide);
      lbFull.classList.toggle('hidden', !shrunk);
    };
    lbImg.onerror = () => {
      if (lbImg.dataset.key === item.key) loadOriginal(item); // 还没生成缩略图, 只能看原图
    };
    $('lb-full-size').textContent = fmtBytes(item.size);
    lbImg.src = item.thumbUrl;
  }
  function loadOriginal(item) {
    lbFull.classList.add('hidden');
    lightbox.classList.add('loading');
    const loader = new Image();
    loader.src = item.url;
    loader.decode().catch(() => {}).then(() => {
      if (lbImg.dataset.key !== item.key) return;
      lightbox.classList.remove('loading');
      if (!loader.naturalWidth) {
        toast('原图加载失败', 'error');
        return;
      }
      const w = loader.naturalWidth;
      const h = loader.naturalHeight;
      fullDims.set(item.key, w + ' × ' + h);
      lbImg.onload = null;
      lbImg.onerror = null;
      setLightboxFit(w, h, Math.max(w, h));
      lbImg.src = item.url;
      syncLightbox();
    });
  }
  function setLightboxFit(w, h, cap) {
    lbFit = { ratio: w / h, cap };
    fitLightboxImage();
  }
  // 原图不放大超过自身尺寸; 缩略图阶段按同样的框先占好位置, 换原图时不跳
  function fitLightboxImage() {
    if (!lbFit) return;
    const stage = lbImg.parentElement;
    const cs = getComputedStyle(stage);
    const maxW = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const maxH = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    let w = Math.min(maxW, maxH * lbFit.ratio);
    const longSide = Math.max(w, w / lbFit.ratio);
    if (longSide > lbFit.cap) w *= lbFit.cap / longSide;
    lbImg.style.width = Math.round(w) + 'px';
    lbImg.style.height = Math.round(w / lbFit.ratio) + 'px';
  }
  window.addEventListener('resize', fitLightboxImage);
  lbFull.addEventListener('click', () => {
    const item = lbItem();
    if (item) loadOriginal(item);
  });
  function stepLightbox(delta) {
    const list = visibleItems();
    const idx = list.findIndex((i) => i.key === state.lbKey) + delta;
    if (idx < 0 || idx >= list.length) return;
    state.lbKey = list[idx].key;
    syncLightbox();
  }
  function lbItem() {
    return findItem(state.lbKey);
  }
  $('lb-prev').addEventListener('click', () => stepLightbox(-1));
  $('lb-next').addEventListener('click', () => stepLightbox(1));
  $('lb-close').addEventListener('click', closeLightbox);
  $('lb-copy').addEventListener('click', () => copyLinks([lbItem()]));
  $('lb-rename').addEventListener('click', () => askRename(lbItem()));
  $('lb-delete').addEventListener('click', () => askDelete([lbItem()]));
  lightbox.addEventListener('click', (e) => {
    if (e.target.classList.contains('lb-stage')) closeLightbox();
  });

  // ---------- 键盘 ----------
  document.addEventListener('keydown', (e) => {
    if (appView.classList.contains('hidden')) return;
    const modal = document.querySelector('.modal.open');
    if (e.key === 'Escape') {
      if (modal) return closeModal(modal);
      if (menu.classList.contains('open')) return setMenu(false);
      if (lightbox.classList.contains('open')) return closeLightbox();
      if (state.selecting || state.selected.size) return clearSelection();
      if (filterInput.value) {
        filterInput.value = '';
        state.filter = '';
        render();
      }
      return;
    }
    if (modal) return;
    if (lightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
      return;
    }
    if (e.target.closest && e.target.closest('input, textarea')) return;
    const mod = e.metaKey || e.ctrlKey;
    if (e.key === '/') {
      e.preventDefault();
      filterInput.focus();
    } else if (mod && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      selectAll();
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && state.selected.size) {
      e.preventDefault();
      askDelete(selectedItems());
    } else if (!mod && e.key.toLowerCase() === 'u') {
      fileInput.click();
    }
  });

  // ---------- 启动 ----------
  renderMenu();
  renderThemes();
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('preload')));
  (async function init() {
    try {
      const res = await fetch('/api/admin/session', { credentials: 'same-origin' });
      const data = await res.json();
      if (data.configured === false) showAuth('尚未配置 ADMIN Secret，请先在 Cloudflare Worker 后台设置。');
      else if (data.authenticated) showApp();
      else showAuth();
    } catch (err) {
      showAuth('无法连接后台服务，请刷新重试。');
    }
  })();
})();
`;
