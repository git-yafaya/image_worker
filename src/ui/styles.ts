import { THEME_CSS } from './theme';

export const ADMIN_STYLES = `
/* ==================== Themes ==================== */
${THEME_CSS}

/* 主题性格: 标题字体和底纹; 颜色只在这里做少量例外 */
:root {
  --font-display: "Songti SC", "Noto Serif SC", "Source Han Serif SC", "STSong", Georgia, serif;
  --title-weight: 700;
  --title-shadow: none;
  --texture: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  --texture-size: 180px;
  --texture-opacity: .09;
  --texture-blend: multiply;
}
/* 素笺: 界面尽量退后, 不要光晕和底纹, 让照片当主角 */
[data-theme="plain"] {
  --bg-accent: none;
  --font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  --title-weight: 650;
  --texture-opacity: 0;
}
[data-theme="frost"] { --title-weight: 400; --texture-opacity: .05; }
[data-theme="citrus"] {
  --font-display: ui-rounded, "SF Pro Rounded", "PingFang SC", "Hiragino Sans GB", sans-serif;
  --title-weight: 800;
  --texture-opacity: .06;
}
[data-theme="fir"] { --texture-opacity: .06; }
/* 赛博: 霓虹边框, 洋红第二光源, 荧光状态色 */
[data-theme="cyber"] {
  --bg-accent:
    radial-gradient(760px 380px at 12% -10%, color-mix(in oklab, var(--accent) 13%, transparent), transparent 60%),
    radial-gradient(680px 380px at 88% -8%, rgba(255, 46, 147, 0.12), transparent 60%);
  --border: color-mix(in oklab, var(--accent) 16%, transparent);
  --border-strong: color-mix(in oklab, var(--accent) 30%, transparent);
  --danger: #ff3b7f;
  --card-shadow: 0 4px 16px -4px rgb(0 0 0 / .45);
  --card-hover-shadow: 0 14px 32px -10px rgba(0, 229, 255, 0.18), 0 0 0 1px rgba(255, 46, 147, 0.25);
  --font-display: ui-monospace, "SF Mono", Menlo, "PingFang SC", monospace;
  --title-shadow: 0 0 22px rgba(0, 229, 255, 0.45), 2px 0 rgba(255, 46, 147, 0.35);
  --texture: linear-gradient(rgba(0, 229, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.05) 1px, transparent 1px);
  --texture-size: 36px 36px;
  --texture-opacity: 1;
  --texture-blend: normal;
}

/* ==================== Layout ==================== */
:root {
  /* 内容区到窗口左, 右, 下边的距离; 左边含侧栏, 所有浮层都靠它们避开侧栏和手机安全区 */
  --side: calc(268px + env(safe-area-inset-left));
  --edge: calc(16px + env(safe-area-inset-right));
  --foot: calc(16px + env(safe-area-inset-bottom));
  --mid: calc(50% + (var(--side) - var(--edge)) / 2);
  --below-bar: 84px;
  /* 悬浮材质; raised 只提明度, 所以浅色和深色主题里都比 glass 亮一层 */
  --glass: color-mix(in oklab, var(--surface-subtle) 80%, transparent);
  --raised: oklch(from var(--surface) min(l + .05, .99) c h);
  --veil: color-mix(in oklab, var(--text) 5%, transparent);
  --float-shadow: 0 1px 2px rgb(0 0 0 / .05), 0 12px 32px -14px rgb(0 0 0 / .16);
}
.sidebar, .topbar {
  z-index: 30; border: 1px solid var(--border); border-radius: 20px;
  background: var(--glass); box-shadow: var(--float-shadow);
  backdrop-filter: saturate(1.5) blur(20px); -webkit-backdrop-filter: saturate(1.5) blur(20px);
}

/* ==================== Base ==================== */
* { box-sizing: border-box; }
html, body { margin: 0; min-height: 100%; }
body {
  background: var(--bg-accent), var(--bg);
  background-attachment: fixed;
  color: var(--text);
  font: 14px/1.5 -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
}
/* 纸纹 / 网格底纹, 垫在所有内容下面, 不影响图片本身 */
body::before {
  content: ""; position: fixed; inset: 0; z-index: -1; pointer-events: none;
  background-image: var(--texture); background-size: var(--texture-size);
  opacity: var(--texture-opacity); mix-blend-mode: var(--texture-blend);
}
body.preload * { transition: none !important; }
button, input { font: inherit; color: inherit; }
button { cursor: pointer; }
a { color: inherit; text-decoration: none; }
::selection { background: var(--accent-soft); }
:focus { outline: none; }
:focus-visible { outline: 2px solid var(--text-muted); outline-offset: 2px; }
svg { flex-shrink: 0; }
.hidden { display: none !important; }

/* ==================== Buttons & Inputs ==================== */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  height: 34px; padding: 0 14px; border: 1px solid transparent; border-radius: 10px;
  background: none; font-size: 13px; font-weight: 500; white-space: nowrap;
  transition: background-color .15s, border-color .15s, color .15s, transform .1s;
}
.btn:active { transform: scale(.97); }
.btn:disabled { opacity: .5; pointer-events: none; }
.btn-primary { background: var(--accent); color: var(--accent-fg); }
.btn-primary:hover { background: var(--accent-hover); }
.btn-secondary { background: var(--surface); border-color: var(--border-strong); }
.btn-secondary:hover { background: var(--surface-hover); }
.btn-ghost { color: var(--text-secondary); }
.btn-ghost:hover { background: var(--surface-hover); color: var(--text); }
.btn-danger { background: var(--danger); color: #fff; }
.btn-danger:hover { background: var(--danger-hover); }
.btn-icon { width: 34px; padding: 0; }
.btn-sm { height: 28px; padding: 0 10px; border-radius: 8px; font-size: 12px; }
.btn-block { width: 100%; height: 40px; }
.btn-sm.btn-icon { width: 28px; padding: 0; }

.input {
  width: 100%; height: 38px; padding: 0 12px;
  border: 1px solid var(--border-strong); border-radius: 10px;
  background: var(--surface); font-size: 14px;
  transition: border-color .15s, background-color .15s;
}
.input::placeholder { color: var(--text-muted); }
.input:focus { border-color: var(--text-muted); outline: none; }
.field { display: grid; gap: 6px; margin-bottom: 14px; }
.field label { font-size: 12px; font-weight: 500; color: var(--text-secondary); }
.alert { margin-bottom: 14px; padding: 10px 12px; border-radius: 10px; background: var(--danger-soft); color: var(--danger); font-size: 13px; }

/* ==================== Auth ==================== */
.auth { min-height: 100vh; display: grid; place-items: center; padding: 24px; }
.auth-card {
  width: min(360px, 100%); padding: 32px 28px 28px;
  background: var(--surface); border: 1px solid var(--border); border-radius: 22px;
  box-shadow: var(--card-hover-shadow);
}
.mark {
  display: grid; place-items: center; width: 44px; height: 44px; margin-bottom: 18px; border-radius: 13px;
  background: var(--accent); color: var(--accent-fg);
}
.auth-card h1 { margin: 0 0 20px; font-family: var(--font-display); font-size: 24px; font-weight: var(--title-weight); letter-spacing: -.01em; text-shadow: var(--title-shadow); }
.pw-wrap { position: relative; }
.pw-wrap .input { padding-right: 40px; }
.pw-toggle {
  position: absolute; top: 4px; right: 4px; display: grid; place-items: center;
  width: 30px; height: 30px; border: 0; border-radius: 8px; background: none; color: var(--text-muted);
}
.pw-toggle:hover { color: var(--text); }

/* ==================== Sidebar ==================== */
.sidebar {
  position: fixed; top: 16px; left: calc(16px + env(safe-area-inset-left)); max-height: calc(100dvh - 16px - var(--foot));
  display: flex; flex-direction: column; gap: 8px; width: 236px; padding: 12px;
}
.brand { display: flex; align-items: center; gap: 10px; padding: 4px 6px 6px; font-size: 15px; font-weight: 600; }
.brand .mark { width: 26px; height: 26px; margin: 0; border-radius: 8px; }
/* 左右撑到卡片边缘: 滚动条贴边, 滑块投影不被裁掉 */
.nav {
  position: relative; isolation: isolate; flex: 1; min-height: 0; margin: 0 -12px; padding: 4px 12px;
  overflow: hidden auto; scrollbar-width: thin; scrollbar-color: transparent transparent;
}
.nav:hover { scrollbar-color: var(--border-strong) transparent; }
/* 用 z-index: -1 垫底, 导航项就不必设定位, 脚本量到的 offsetTop 才是相对 .nav 的 */
.nav-thumb {
  position: absolute; top: 0; left: 0; z-index: -1; width: var(--w); height: var(--h); border-radius: 10px;
  background: var(--raised); box-shadow: 0 0 0 1px var(--border), 0 3px 8px -3px rgb(0 0 0 / .18);
  transform: translate(var(--x), var(--y));
}
.nav.sliding .nav-thumb { transition: .25s cubic-bezier(.3, .7, .2, 1); transition-property: transform, width, height; }
.nav-item, .tree-item {
  display: flex; align-items: center; gap: 10px; width: 100%; height: 36px; padding: 0 10px;
  border: 0; border-radius: 10px; background: none; color: var(--text-secondary);
  font-size: 13px; font-weight: 500; text-align: left; transition: background-color .15s, color .15s;
}
.nav-item span, .tree-item span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.nav-item svg { color: var(--text-muted); transition: color .15s; }
/* 每一级一条竖线, 第一条对准「文件夹」图标的中线; 最多缩进 6 级, 再深名字就没地方放了 */
.tree-item {
  --indent: calc(min(var(--depth), 6) * 14px);
  height: 32px; padding-left: calc(36px + var(--indent));
  background: repeating-linear-gradient(90deg, var(--border-strong) 0 1px, transparent 1px 14px) 18px 0 / calc(var(--indent) + 1px) 100% no-repeat;
}
.nav-item:hover, .tree-item:hover { background-color: var(--veil); color: var(--text); }
/* "true" 表示当前目录的上级, 只加重文字; "page" 才是滑块所在的当前项 */
.nav-item[aria-current], .tree-item[aria-current] { color: var(--text); font-weight: 600; }
.nav-item[aria-current="page"], .tree-item[aria-current="page"] { background: none; }
.nav-item[aria-current="page"] svg { color: var(--accent-ink); }
.nav-item.drop-hover, .tree-item.drop-hover { background-color: var(--accent-soft); color: var(--text); }
.nav-new { flex-shrink: 0; }

/* ==================== Topbar ==================== */
.topbar {
  position: sticky; top: 16px; display: flex; align-items: center; gap: 12px;
  min-height: 56px; margin: 16px var(--edge) 0 var(--side); padding: 0 10px 0 8px;
}
.crumbs { display: flex; align-items: center; flex: 1 0 120px; min-width: 0; overflow-x: auto; scrollbar-width: none; }
.crumbs::-webkit-scrollbar { display: none; }
.crumb {
  padding: 4px 8px; border: 0; border-radius: 8px; background: none;
  color: var(--text-muted); font-size: 15px; font-weight: 600; white-space: nowrap;
  outline-offset: -2px; transition: background-color .15s, color .15s;
}
.crumb:hover { background: var(--veil); color: var(--text); }
.crumb.drop-hover { background: var(--accent-soft); color: var(--text); }
.crumb-sep { color: var(--text-muted); opacity: .5; }
/* 当前文件夹名就是页面标题 */
.crumb[aria-current="page"] {
  color: var(--text); pointer-events: none;
  font-family: var(--font-display); font-size: 20px; font-weight: var(--title-weight); text-shadow: var(--title-shadow);
}
/* 空间不够时只压缩筛选框 */
.tools { display: flex; align-items: center; gap: 4px; min-width: 0; }
.tools > * { flex-shrink: 0; }
.tools > .search { position: relative; flex: 0 1 200px; min-width: 72px; }
.search svg { position: absolute; top: 50%; left: 10px; transform: translateY(-50%); color: var(--text-muted); pointer-events: none; }
.search .input { height: 34px; padding: 0 8px 0 32px; border-color: transparent; background: var(--veil); font-size: 13px; }
.search .input:focus { border-color: var(--border-strong); background: var(--surface); }
.btn-icon.active { background: var(--accent-soft); color: var(--accent-ink); }
.themes, .swatches { display: flex; }
.themes { gap: 10px; margin: 0 9px; }
.swatch {
  position: relative; width: 18px; height: 18px; padding: 0; border: 0; border-radius: 50%;
  background: linear-gradient(135deg, var(--base) 50%, var(--dot) 50%);
  box-shadow: 0 0 0 1px var(--border-strong); transition: box-shadow .15s, transform .15s;
}
/* 色块小, 点击区域向外扩 */
.swatch::after { content: ""; position: absolute; inset: -5px; }
.swatch:hover { transform: scale(1.12); }
.swatch[aria-pressed="true"] { box-shadow: 0 0 0 2px var(--surface), 0 0 0 3.5px var(--text-muted); }

/* 同级切换: 选中背景滑过去 */
.seg { position: relative; display: inline-flex; padding: 3px; border: 1px solid var(--border); border-radius: 10px; background: var(--veil); }
.seg button {
  position: relative; z-index: 1; display: grid; place-items: center; width: 30px; height: 26px;
  border: 0; border-radius: 7px; background: none; color: var(--text-muted); transition: color .2s;
}
.seg button[aria-pressed="true"] { color: var(--text); }
.seg-thumb {
  position: absolute; top: 3px; left: 3px; width: 30px; height: 26px; border-radius: 7px;
  background: var(--raised); box-shadow: 0 1px 3px rgba(0, 0, 0, .14);
  transition: transform .25s cubic-bezier(.3, .7, .2, 1);
}
.seg[data-index="1"] .seg-thumb { transform: translateX(30px); }

/* ==================== Dropdown Menu ==================== */
.menu-wrap { position: relative; }
.menu {
  position: absolute; top: calc(100% + 6px); right: 0; z-index: 40; min-width: 232px; max-height: calc(100dvh - 84px); padding: 6px; overflow-y: auto; overscroll-behavior: contain;
  background: var(--surface); border: 1px solid var(--border); border-radius: 14px;
  box-shadow: 0 18px 44px -14px rgba(0, 0, 0, .28);
  transform-origin: top right; opacity: 0; visibility: hidden; transform: translateY(-4px) scale(.98);
  transition: opacity .15s, transform .15s, visibility 0s .15s;
}
.menu.open { opacity: 1; visibility: visible; transform: none; transition: opacity .15s, transform .15s; }
.menu-label { padding: 8px 10px 4px; color: var(--text-muted); font-size: 11px; font-weight: 600; }
.menu-item {
  display: flex; align-items: center; gap: 10px; width: 100%; padding: 7px 10px;
  border: 0; border-radius: 8px; background: none; font-size: 13px; text-align: left;
}
.menu-item:hover { background: var(--surface-hover); }
.menu-item .tick { margin-left: auto; color: var(--accent-ink); visibility: hidden; }
.menu-item[aria-checked="true"] .tick { visibility: visible; }
.menu-item.danger { color: var(--danger); }
.menu-sep { height: 1px; margin: 6px 4px; background: var(--border); }
/* 宽屏的主题开关在顶栏 */
.menu-themes { display: none; }
.swatches { gap: 16px; padding: 8px 10px 12px; }
.swatches .swatch { width: 24px; height: 24px; }
.swatches .swatch::after { inset: -8px; }

/* ==================== Main ==================== */
/* 内边距 12px 是留给拖入描边的, 图片本身和顶栏左右对齐 */
.main {
  min-height: calc(100vh - 80px); margin: 8px calc(var(--edge) - 12px) 0 calc(var(--side) - 12px); padding: 16px 12px 140px;
  border-radius: 20px; transition: box-shadow .15s;
}
body.dropping .main { box-shadow: inset 0 0 0 2px var(--accent); }

.folders { display: grid; grid-template-columns: repeat(auto-fill, minmax(168px, 1fr)); gap: 28px 20px; margin-bottom: 40px; }
.folder {
  display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 0;
  border: 0; border-radius: 14px; background: none; text-align: center;
}
.folder-name { overflow: hidden; padding: 0 10%; color: var(--text-secondary); font-size: 13px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; transition: color .15s; }
.folder:hover .folder-name, .folder.drop-hover .folder-name { color: var(--text); }

/* 一叠相纸: 后两张错开角度, 悬停或拖入时摊开 */
.pile { position: relative; display: block; aspect-ratio: 4 / 3; }
.sheet {
  position: absolute; inset: 9% 13%; display: grid; place-items: center; overflow: hidden;
  border-radius: 10px; background: var(--surface); color: var(--text-muted);
  box-shadow: 0 0 0 1px var(--border), 0 10px 22px -12px rgba(0, 0, 0, .34);
  transition: transform .35s cubic-bezier(.3, .7, .2, 1), box-shadow .2s;
}
.sheet img {
  position: absolute; top: 5px; left: 5px; width: calc(100% - 10px); height: calc(100% - 10px);
  border-radius: 6px; object-fit: cover; opacity: 0; transition: opacity .3s;
}
.sheet img.loaded { opacity: 1; }
.sheet:nth-child(1) { transform: rotate(-6deg) translate(-8%, 1%); }
.sheet:nth-child(2) { transform: rotate(5deg) translate(8%, 1%); }
.sheet:nth-child(3) { transform: rotate(-1deg); }
.folder:hover .sheet:nth-child(1), .folder.drop-hover .sheet:nth-child(1) { transform: rotate(-10deg) translate(-16%, 0); }
.folder:hover .sheet:nth-child(2), .folder.drop-hover .sheet:nth-child(2) { transform: rotate(9deg) translate(16%, -1%); }
.folder:hover .sheet:nth-child(3), .folder.drop-hover .sheet:nth-child(3) { transform: translateY(-5%); }
.folder.drop-hover .sheet:nth-child(3) { box-shadow: 0 0 0 2px var(--accent), 0 18px 32px -14px rgba(0, 0, 0, .5); }

/* 瀑布流: 1px 行高 + 行跨度, 顺序仍按从左到右 */
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); grid-auto-rows: 1px; column-gap: 12px; }
/* 月份标题横跨整行, 行跨度即高度 */
.group-head {
  grid-column: 1 / -1; grid-row-end: span 60; display: flex; flex-wrap: wrap; align-content: flex-end; align-items: baseline;
  gap: 8px; margin: 0; padding-bottom: 14px;
  font-family: var(--font-display); font-size: 17px; font-weight: var(--title-weight); line-height: 1.3; text-shadow: var(--title-shadow);
}
.group-head:first-child { grid-row-end: span 38; }
.group-count { color: var(--text-muted); font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif; font-size: 12px; font-weight: 400; text-shadow: none; }
.card {
  position: relative; align-self: start; overflow: hidden; height: 220px;
  border-radius: 14px; background: var(--skeleton-a); box-shadow: 0 0 0 1px var(--border), var(--card-shadow);
  cursor: zoom-in; transition: transform .2s, box-shadow .2s;
}
.card:not(.loaded) {
  background: linear-gradient(100deg, var(--skeleton-a) 30%, var(--skeleton-b) 50%, var(--skeleton-a) 70%);
  background-size: 300% 100%; animation: shimmer 1.4s linear infinite;
}
.card img { display: block; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity .3s; }
.card.loaded img { opacity: 1; }
.card:hover { box-shadow: 0 0 0 1px var(--border-strong), var(--card-hover-shadow); transform: translateY(-2px); }
.card-info {
  position: absolute; right: 0; bottom: 0; left: 0; display: flex; justify-content: space-between; gap: 8px;
  padding: 28px 12px 10px; background: linear-gradient(transparent, rgba(0, 0, 0, .62));
  color: #fff; font-size: 12px; opacity: 0; transition: opacity .18s;
}
.card-name { overflow: hidden; font-weight: 500; text-overflow: ellipsis; white-space: nowrap; }
.card-size { flex-shrink: 0; opacity: .75; }
.card-check {
  position: absolute; top: 8px; left: 8px; display: grid; place-items: center; width: 24px; height: 24px; padding: 0;
  border: 1.5px solid rgba(255, 255, 255, .92); border-radius: 50%; background: rgba(0, 0, 0, .2);
  color: transparent; opacity: 0; transition: opacity .15s, background-color .15s;
}
.card-copy {
  position: absolute; top: 8px; right: 8px; display: flex; align-items: center; gap: 5px; height: 28px; padding: 0 10px;
  border: 0; border-radius: 8px; background: rgba(0, 0, 0, .45); color: #fff; font-size: 12px;
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); opacity: 0; transition: opacity .15s;
}
.card-copy:hover { background: rgba(0, 0, 0, .65); }
.card-error { position: absolute; inset: 0; display: grid; place-items: center; color: var(--text-muted); font-size: 12px; }
.card:hover .card-info, .card:focus-visible .card-info, .card:hover .card-copy, .card:focus-visible .card-copy,
.card:hover .card-check, .card:focus-visible .card-check { opacity: 1; }
body.selecting .card { cursor: pointer; }
body.selecting .card-check { opacity: 1; }
body.selecting .card-copy { display: none; }
.card.selected { transform: scale(.93); box-shadow: 0 0 0 3px var(--accent); }
.card.selected .card-check { border-color: var(--accent); background: var(--accent); color: var(--accent-fg); }

.empty { display: grid; place-items: center; align-content: center; min-height: 60vh; padding: 20px; color: var(--text-muted); text-align: center; }
.empty .pile { width: 180px; }
.empty h3 { margin: 10px 0 4px; color: var(--text); font-family: var(--font-display); font-size: 20px; font-weight: var(--title-weight); }
.empty p { margin: 0 0 18px; font-size: 13px; }
.alert.gallery { margin-bottom: 20px; }
.more { display: flex; justify-content: center; padding: 28px 0; }
.spinner { width: 20px; height: 20px; border: 2px solid var(--border-strong); border-top-color: var(--accent); border-radius: 50%; animation: spin .8s linear infinite; }

/* 居中的浮层: 宽度按内容算, 上限是内容区 (默认只能用到 left 右边剩下的宽度) */
.drop-pill, .selbar, .toasts { width: max-content; max-width: calc(100vw - var(--side) - var(--edge)); }

/* ==================== Drop Hint ==================== */
.drop-pill {
  position: fixed; top: var(--below-bar); left: var(--mid); z-index: 50; padding: 10px 18px; border-radius: 999px;
  background: var(--accent); color: var(--accent-fg); font-size: 13px; font-weight: 600;
  box-shadow: 0 12px 30px -10px rgba(0, 0, 0, .35); pointer-events: none;
  opacity: 0; transform: translate(-50%, -8px); transition: opacity .15s, transform .15s;
}
body.dropping .drop-pill, body.moving .drop-pill { opacity: 1; transform: translate(-50%, 0); }

/* ==================== Selection Bar ==================== */
.selbar {
  position: fixed; bottom: var(--foot); left: var(--mid); z-index: 35; display: flex; align-items: center; gap: 2px;
  padding: 6px 6px 6px 16px; border-radius: 16px; background: var(--text); color: var(--bg);
  box-shadow: 0 18px 40px -12px rgba(0, 0, 0, .45);
  visibility: hidden; transform: translate(-50%, 160%);
  transition: transform .28s cubic-bezier(.3, .7, .2, 1), visibility 0s .28s;
}
.selbar.open { visibility: visible; transform: translate(-50%, 0); transition: transform .28s cubic-bezier(.3, .7, .2, 1); }
.selbar-count { overflow: hidden; margin-right: 8px; text-overflow: ellipsis; font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.selbar .btn { flex-shrink: 0; color: inherit; }
.selbar .btn:hover { background: rgba(127, 127, 127, .24); }

/* ==================== Upload Tray ==================== */
.tray {
  position: fixed; right: var(--edge); bottom: var(--foot); z-index: 36; display: flex; flex-direction: column;
  width: 340px; max-height: min(60vh, 520px); overflow: hidden;
  background: var(--surface); border: 1px solid var(--border); border-radius: 16px;
  box-shadow: 0 22px 50px -16px rgba(0, 0, 0, .32);
}
.tray-head { display: flex; align-items: center; gap: 4px; padding: 8px 8px 8px 16px; border-bottom: 1px solid var(--border); }
.tray-title { flex: 1; font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; }
/* 多选时让出底部给操作条 */
body.selecting .tray { visibility: hidden; }
.tray.collapsed .tray-head { border-bottom: 0; }
.tray.collapsed .tray-list { display: none; }
.tray.collapsed .tray-toggle svg { transform: rotate(180deg); }
.tray-toggle svg { transition: transform .2s; }
.tray-list { overflow-y: auto; padding: 6px; }
.task { display: grid; grid-template-columns: 40px 1fr auto; align-items: center; gap: 10px; padding: 6px; border-radius: 10px; }
.task:hover { background: var(--surface-subtle); }
.task img { width: 40px; height: 40px; border-radius: 8px; background: var(--skeleton-a); object-fit: cover; }
.task-main { min-width: 0; }
.task-name { overflow: hidden; font-size: 13px; font-weight: 500; text-overflow: ellipsis; white-space: nowrap; }
.task-meta { overflow: hidden; color: var(--text-muted); font-size: 11px; text-overflow: ellipsis; white-space: nowrap; }
.task-meta.error { color: var(--danger); }
.task-bar { height: 3px; margin-top: 5px; overflow: hidden; border-radius: 2px; background: var(--border); }
.task-bar i { display: block; height: 100%; background: var(--accent); transition: width .2s; }

/* ==================== Modal ==================== */
.modal {
  position: fixed; inset: 0; z-index: 70; display: grid; place-items: center; padding: 20px;
  background: rgba(0, 0, 0, .38); opacity: 0; visibility: hidden; transition: opacity .18s, visibility 0s .18s;
}
.modal.open { opacity: 1; visibility: visible; transition: opacity .18s; }
.dialog {
  width: min(420px, 100%); padding: 24px; border-radius: 18px; background: var(--surface);
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, .45); transform: scale(.96); transition: transform .18s;
}
.modal.open .dialog { transform: none; }
.dialog h2 { margin: 0 0 8px; font-size: 17px; }
.dialog p { margin: 0 0 16px; color: var(--text-secondary); font-size: 13px; }
.dialog-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 20px; }
.name-list {
  white-space: pre-line; max-height: 140px; overflow: auto; padding: 10px 12px; border-radius: 10px;
  background: var(--surface-subtle); color: var(--text-secondary); font-size: 12px; word-break: break-all;
}

/* ==================== Lightbox ==================== */
.lightbox {
  position: fixed; inset: 0; z-index: 80; display: flex; flex-direction: column; overflow: hidden;
  padding: 0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  background: #0b0b0d; color: #f5f5f7; opacity: 0; visibility: hidden; transition: opacity .2s, visibility 0s .2s;
}
.lightbox.open { opacity: 1; visibility: visible; transition: opacity .2s; }
.lb-bg {
  position: absolute; inset: -60px; background-position: center; background-size: cover;
  filter: blur(48px) saturate(1.4) brightness(.42); transform: scale(1.1);
}
/* 用 flex 而不是 grid 居中: grid 的 auto 行会让 max-height: 100% 失效, 竖长图被裁掉一半 */
.lb-stage { position: relative; flex: 1; display: flex; align-items: center; justify-content: center; min-height: 0; padding: 60px 76px 8px; }
.lb-stage img {
  min-width: 0; min-height: 0; max-width: 100%; max-height: 100%; border-radius: 6px; object-fit: contain;
  box-shadow: 0 30px 80px -20px rgba(0, 0, 0, .7); transform: scale(.98); transition: transform .2s;
}
.lightbox.open .lb-stage img { transform: none; }
/* 原图还在下载: 顶部一个小圈, 缩略图先顶着 */
.lightbox.loading .lb-stage::after {
  content: ""; position: absolute; top: 24px; left: 50%; width: 16px; height: 16px; margin-left: -8px;
  border: 2px solid rgba(255, 255, 255, .25); border-top-color: #fff; border-radius: 50%; animation: spin .8s linear infinite;
}
.lb-full {
  position: absolute; bottom: 20px; left: 50%; display: flex; align-items: center; gap: 6px; height: 34px; padding: 0 14px;
  border: 0; border-radius: 999px; background: rgba(0, 0, 0, .5); color: #fff; font-size: 13px; font-weight: 500;
  transform: translateX(-50%); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); transition: background-color .15s;
}
.lb-full:hover { background: rgba(0, 0, 0, .72); }
.lb-full span { opacity: .7; font-variant-numeric: tabular-nums; }
.lb-round {
  position: absolute; display: grid; place-items: center; width: 44px; height: 44px; border: 0; border-radius: 50%;
  background: rgba(255, 255, 255, .1); color: #fff; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  transition: background-color .15s;
}
.lb-round:hover { background: rgba(255, 255, 255, .2); }
.lb-round:disabled { opacity: .25; pointer-events: none; }
.lb-prev { top: 50%; left: 16px; transform: translateY(-50%); }
.lb-next { top: 50%; right: 16px; transform: translateY(-50%); }
.lb-close { top: 12px; right: 12px; width: 40px; height: 40px; }
.lb-bar { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; padding: 14px 24px 20px; }
.lb-title { flex: 1; min-width: 200px; }
.lb-name { overflow: hidden; font-size: 14px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; }
.lb-meta { color: rgba(255, 255, 255, .6); font-size: 12px; font-variant-numeric: tabular-nums; }
.lb-actions { display: flex; flex-wrap: wrap; gap: 6px; }
.lb-actions .btn { background: rgba(255, 255, 255, .1); color: #fff; }
.lb-actions .btn:hover { background: rgba(255, 255, 255, .2); }
.lb-actions .btn-primary { background: #fff; color: #111; }
.lb-actions .btn-primary:hover { background: #e9e9ec; }

/* ==================== Toast ==================== */
.toasts { position: fixed; top: var(--below-bar); left: var(--mid); z-index: 90; display: grid; justify-items: center; gap: 8px; transform: translateX(-50%); pointer-events: none; }
.toast {
  display: flex; align-items: center; gap: 12px; padding: 9px 14px; border-radius: 12px;
  background: var(--text); color: var(--bg); font-size: 13px; box-shadow: 0 12px 30px -10px rgba(0, 0, 0, .35);
  pointer-events: auto; animation: toast-in .2s ease-out;
}
.toast.error { background: var(--danger); color: #fff; }
.toast button { margin-right: -6px; padding: 4px 10px; border: 0; border-radius: 8px; background: rgba(127, 127, 127, .28); font-size: 12px; font-weight: 600; }

@keyframes shimmer { from { background-position: 100% 0; } to { background-position: -100% 0; } }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes toast-in { from { opacity: 0; transform: translateY(-6px); } }

/* ==================== Mobile ==================== */
@media (hover: none) {
  .card-copy { display: none; }
}
@media (max-width: 960px) {
  .btn-label { display: none; }
  #btn-upload { width: 34px; padding: 0; }
}
/* 侧栏变成底部悬浮 tab 栏 */
@media (max-width: 860px) {
  :root {
    --side: calc(12px + env(safe-area-inset-left));
    --edge: calc(12px + env(safe-area-inset-right));
    --foot: calc(12px + env(safe-area-inset-bottom));
  }
  .brand, .tree, .themes, .nav-new span { display: none; }
  .menu-themes { display: block; }
  .sidebar {
    top: auto; right: 0; bottom: var(--foot); left: 0; flex-direction: row; gap: 2px; width: max-content; margin: 0 auto; padding: 5px;
    transition: transform .28s cubic-bezier(.3, .7, .2, 1);
  }
  body.selecting .sidebar {
    visibility: hidden; transform: translateY(160%);
    transition: transform .28s cubic-bezier(.3, .7, .2, 1), visibility 0s .28s;
  }
  .nav { display: flex; gap: 2px; margin: 0; padding: 0; overflow: visible; }
  .nav-item { width: auto; height: 44px; padding: 0 14px; border-radius: 14px; }
  .nav-thumb { border-radius: 14px; }
  /* 树不显示时, 滑块落在上级「文件夹」上, 所以上级也按当前项画 */
  .nav-item[aria-current] { background: none; }
  .nav-item[aria-current] svg { color: var(--accent-ink); }
  .topbar { top: 12px; margin-top: 12px; padding: 0 8px; }
  /* 触控目标不小于 40px */
  .topbar .btn, .btn-sm { min-width: 40px; height: 40px; }
  .search .input { height: 40px; }
  .topbar .btn, .search .input, .seg { border-radius: 12px; }
  .seg-thumb { border-radius: 9px; }
  .crumb, .menu-item { min-height: 40px; }
  .seg { padding: 0; }
  .seg button { width: 40px; height: 40px; }
  .seg-thumb { width: 34px; height: 34px; }
  .seg[data-index="1"] .seg-thumb { transform: translateX(40px); }
  .tray { bottom: calc(var(--foot) + 66px); }
}
@media (max-width: 600px) {
  :root { --below-bar: 126px; }
  /* 拆开 .tools: 第一行放标题和按钮, 第二行放筛选框和浏览方式 */
  .topbar { flex-wrap: wrap; gap: 4px; padding: 8px; }
  .tools { display: contents; }
  /* 路径太长会滚到末尾, 左边淡出, 不把字切掉一半; 没滚动时只盖住按钮的内边距 */
  .crumbs { flex-basis: calc(100% - 140px); mask-image: linear-gradient(90deg, transparent, #000 8px); -webkit-mask-image: linear-gradient(90deg, transparent, #000 8px); }
  .tools > .search { order: 1; flex: 1 0 50%; }
  .seg { order: 1; }
  .folders { grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 16px 8px; margin-bottom: 24px; }
  .folder-name { font-size: 12px; }
  .grid { grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); column-gap: 8px; }
  .tray { left: var(--side); width: auto; }
  .selbar { gap: 0; padding: 4px 4px 4px 14px; }
  .selbar-count { margin-right: 4px; }
  .selbar .btn-sm:not(.btn-icon) { padding: 0 6px; }
  .selbar .btn-sm:not(.btn-icon) svg { display: none; }
  .lb-stage { padding: 60px 8px 8px; }
  .lb-prev, .lb-next { top: auto; bottom: 12px; transform: none; width: 40px; height: 40px; }
  .lb-bar { padding: 12px 14px 60px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
`;
