export const ADMIN_STYLES = `
/* ==================== Themes ==================== */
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
  --font-display: "Songti SC", "Noto Serif SC", "Source Han Serif SC", "STSong", Georgia, serif;
  --title-weight: 700;
  --title-shadow: none;
  --texture: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  --texture-size: 180px;
  --texture-opacity: .26;
  --texture-blend: multiply;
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
  --title-weight: 400;
  --texture-opacity: .12;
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
  --font-display: ui-rounded, "SF Pro Rounded", "PingFang SC", "Hiragino Sans GB", sans-serif;
  --title-weight: 800;
  --texture-opacity: .15;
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
  --texture-opacity: .16;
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
  --font-display: ui-monospace, "SF Mono", Menlo, "PingFang SC", monospace;
  --title-weight: 700;
  --title-shadow: 0 0 22px rgba(0, 229, 255, 0.45), 2px 0 rgba(255, 46, 147, 0.35);
  --texture: linear-gradient(rgba(0, 229, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.05) 1px, transparent 1px);
  --texture-size: 36px 36px;
  --texture-opacity: 1;
  --texture-blend: normal;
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
.input:focus { border-color: var(--text-muted); }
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

/* ==================== Topbar ==================== */
.topbar {
  position: sticky; top: 0; z-index: 30;
  display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 0 20px;
  border-bottom: 1px solid transparent; transition: background-color .2s, border-color .2s;
}
body.raised .topbar {
  background: var(--surface-topbar); border-bottom-color: var(--border);
  backdrop-filter: saturate(1.6) blur(16px); -webkit-backdrop-filter: saturate(1.6) blur(16px);
}
.crumbs { display: flex; align-items: center; flex: 1; min-width: 0; margin-left: -8px; overflow-x: auto; scrollbar-width: none; }
.crumbs::-webkit-scrollbar { display: none; }
.crumb {
  padding: 4px 8px; border: 0; border-radius: 8px; background: none;
  color: var(--text-muted); font-size: 15px; font-weight: 600; white-space: nowrap;
  transition: background-color .15s, color .15s;
}
.crumb:hover, .crumb.drop-hover { background: var(--surface-hover); color: var(--text); }
.crumb-sep { color: var(--text-muted); opacity: .5; transition: opacity .2s; }
/* 当前文件夹名由大标题展示, 滚出视野后才出现在面包屑末尾 */
.crumb[aria-current="page"] { color: var(--text); opacity: 0; pointer-events: none; transition: opacity .2s, background-color .15s, color .15s; }
.crumb-sep:has(+ .crumb[aria-current="page"]) { opacity: 0; }
body.titled .crumb[aria-current="page"] { opacity: 1; pointer-events: auto; }
body.titled .crumb-sep:has(+ .crumb[aria-current="page"]) { opacity: .5; }
.tools { display: flex; align-items: center; gap: 6px; }
.search { position: relative; width: 200px; }
.search svg { position: absolute; top: 50%; left: 10px; transform: translateY(-50%); color: var(--text-muted); pointer-events: none; }
.search .input { height: 34px; padding-left: 32px; border-color: transparent; background: var(--surface-subtle); font-size: 13px; }
.search .input:focus { border-color: var(--border-strong); background: var(--surface); }
.btn-icon.active { background: var(--accent-soft); color: var(--accent); }

/* 同级切换: 选中背景滑过去 */
.seg { position: relative; display: inline-flex; padding: 3px; border: 1px solid var(--border); border-radius: 10px; background: var(--surface-subtle); }
.seg button {
  position: relative; z-index: 1; display: grid; place-items: center; width: 30px; height: 26px;
  border: 0; border-radius: 7px; background: none; color: var(--text-muted); transition: color .2s;
}
.seg button[aria-pressed="true"] { color: var(--text); }
.seg-thumb {
  position: absolute; top: 3px; left: 3px; width: 30px; height: 26px; border-radius: 7px;
  background: var(--surface); box-shadow: 0 1px 3px rgba(0, 0, 0, .14);
  transition: transform .25s cubic-bezier(.3, .7, .2, 1);
}
.seg[data-index="1"] .seg-thumb { transform: translateX(30px); }

/* ==================== Dropdown Menu ==================== */
.menu-wrap { position: relative; }
.menu {
  position: absolute; top: calc(100% + 6px); right: 0; z-index: 40; min-width: 232px; padding: 6px;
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
.menu-item .tick { margin-left: auto; color: var(--accent); visibility: hidden; }
.menu-item[aria-checked="true"] .tick { visibility: visible; }
.menu-item.danger { color: var(--danger); }
.menu-sep { height: 1px; margin: 6px 4px; background: var(--border); }
.swatches { display: flex; gap: 10px; padding: 6px 10px 8px; }
.swatch {
  width: 24px; height: 24px; padding: 0; border: 2px solid var(--surface); border-radius: 50%;
  box-shadow: 0 0 0 1px var(--border-strong); transition: box-shadow .15s, transform .15s;
}
.swatch:hover { transform: scale(1.1); }
.swatch[aria-checked="true"] { box-shadow: 0 0 0 2px var(--accent); }

/* ==================== Main ==================== */
.main { max-width: 1680px; margin: 0 auto; padding: 0 20px 140px; min-height: calc(100vh - 60px); border-radius: 20px; transition: box-shadow .15s; }
body.dropping .main { box-shadow: inset 0 0 0 2px var(--accent); }

.hero { padding: 20px 0 28px; }
.hero-title {
  margin: 0; font-family: var(--font-display); font-size: clamp(32px, 4.2vw, 52px); font-weight: var(--title-weight);
  line-height: 1.12; letter-spacing: -.02em; text-shadow: var(--title-shadow); overflow-wrap: anywhere;
}
.hero-meta { min-height: 20px; margin: 10px 0 0; color: var(--text-muted); font-size: 13px; font-variant-numeric: tabular-nums; }

.folders { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 26px 18px; margin-bottom: 36px; }
.folder {
  display: flex; flex-direction: column; gap: 10px; min-width: 0; padding: 0;
  border: 0; border-radius: 12px; background: none; text-align: center;
}
.folder-name { overflow: hidden; padding: 0 10%; color: var(--text-secondary); font-size: 13px; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; transition: color .15s; }
.folder:hover .folder-name, .folder.drop-hover .folder-name { color: var(--text); }

/* 一叠相纸: 后两张错开角度, 悬停或拖入时摊开 */
.pile { position: relative; display: block; aspect-ratio: 4 / 3; }
.sheet {
  position: absolute; inset: 9% 13%; display: grid; place-items: center; overflow: hidden;
  border-radius: 7px; background: var(--surface); color: var(--text-muted);
  box-shadow: 0 0 0 1px var(--border), 0 12px 24px -14px rgba(0, 0, 0, .45);
  transition: transform .35s cubic-bezier(.3, .7, .2, 1), box-shadow .2s;
}
.sheet img {
  position: absolute; top: 5px; left: 5px; width: calc(100% - 10px); height: calc(100% - 10px);
  border-radius: 4px; object-fit: cover; opacity: 0; transition: opacity .3s;
}
.sheet img.loaded { opacity: 1; }
.sheet:nth-child(1) { transform: rotate(-8deg) translate(-9%, 2%); }
.sheet:nth-child(2) { transform: rotate(6deg) translate(8%, 1%); }
.sheet:nth-child(3) { transform: rotate(-1.5deg); }
.folder:hover .sheet:nth-child(1), .folder.drop-hover .sheet:nth-child(1) { transform: rotate(-13deg) translate(-19%, 0); }
.folder:hover .sheet:nth-child(2), .folder.drop-hover .sheet:nth-child(2) { transform: rotate(11deg) translate(18%, -1%); }
.folder:hover .sheet:nth-child(3), .folder.drop-hover .sheet:nth-child(3) { transform: translateY(-6%); }
.folder.drop-hover .sheet:nth-child(3) { box-shadow: 0 0 0 2px var(--accent), 0 18px 32px -14px rgba(0, 0, 0, .5); }

/* 瀑布流: 1px 行高 + 行跨度, 顺序仍按从左到右 */
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); grid-auto-rows: 1px; column-gap: 12px; }
/* 月份标题横跨整行, 行跨度即高度 */
.group-head {
  grid-column: 1 / -1; grid-row-end: span 64; display: flex; flex-wrap: wrap; align-content: flex-end; align-items: baseline;
  gap: 10px; margin: 0; padding-bottom: 14px;
  font-family: var(--font-display); font-size: 20px; font-weight: var(--title-weight); text-shadow: var(--title-shadow);
}
.group-head:first-child { grid-row-end: span 44; }
.group-count { color: var(--text-muted); font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif; font-size: 12px; font-weight: 400; text-shadow: none; }
.card {
  position: relative; align-self: start; overflow: hidden; height: 220px;
  border-radius: 14px; background: var(--skeleton-a); box-shadow: var(--card-shadow);
  cursor: zoom-in; transition: transform .18s, box-shadow .18s;
}
.card:not(.loaded) {
  background: linear-gradient(100deg, var(--skeleton-a) 30%, var(--skeleton-b) 50%, var(--skeleton-a) 70%);
  background-size: 300% 100%; animation: shimmer 1.4s linear infinite;
}
.card img { display: block; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity .3s; }
.card.loaded img { opacity: 1; }
.card:hover { box-shadow: var(--card-hover-shadow); transform: translateY(-3px); }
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

.empty { display: grid; place-items: center; padding: 48px 20px 72px; color: var(--text-muted); text-align: center; }
.empty .pile { width: 180px; }
.empty h3 { margin: 10px 0 4px; color: var(--text); font-family: var(--font-display); font-size: 20px; font-weight: var(--title-weight); }
.empty p { margin: 0 0 18px; font-size: 13px; }
.alert.gallery { margin-bottom: 20px; }
.more { display: flex; justify-content: center; padding: 28px 0; }
.spinner { width: 20px; height: 20px; border: 2px solid var(--border-strong); border-top-color: var(--accent); border-radius: 50%; animation: spin .8s linear infinite; }

/* ==================== Drop Hint ==================== */
.drop-pill {
  position: fixed; top: 76px; left: 50%; z-index: 50; padding: 10px 18px; border-radius: 999px;
  background: var(--accent); color: var(--accent-fg); font-size: 13px; font-weight: 600;
  box-shadow: 0 12px 30px -10px rgba(0, 0, 0, .35); pointer-events: none;
  opacity: 0; transform: translate(-50%, -8px); transition: opacity .15s, transform .15s;
}
body.dropping .drop-pill, body.moving .drop-pill { opacity: 1; transform: translate(-50%, 0); }

/* ==================== Selection Bar ==================== */
.selbar {
  position: fixed; bottom: 24px; left: 50%; z-index: 35; display: flex; align-items: center; gap: 2px;
  padding: 6px 6px 6px 16px; border-radius: 16px; background: var(--text); color: var(--bg);
  box-shadow: 0 18px 40px -12px rgba(0, 0, 0, .45);
  visibility: hidden; transform: translate(-50%, 160%);
  transition: transform .28s cubic-bezier(.3, .7, .2, 1), visibility 0s .28s;
}
.selbar.open { visibility: visible; transform: translate(-50%, 0); transition: transform .28s cubic-bezier(.3, .7, .2, 1); }
.selbar-count { margin-right: 8px; font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.selbar .btn { color: inherit; }
.selbar .btn:hover { background: rgba(127, 127, 127, .24); }

/* ==================== Upload Tray ==================== */
.tray {
  position: fixed; right: 20px; bottom: 20px; z-index: 36; display: flex; flex-direction: column;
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
.task-done { color: var(--success); }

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
.toasts { position: fixed; top: 72px; left: 50%; z-index: 90; display: grid; justify-items: center; gap: 8px; transform: translateX(-50%); pointer-events: none; }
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
@media (max-width: 760px) {
  .topbar { flex-wrap: wrap; gap: 8px; padding: 10px 12px; }
  .tools { flex-basis: 100%; order: -1; }
  .search { flex: 1; width: auto; }
  .btn-label { display: none; }
  #btn-upload { width: 34px; padding: 0; }
  .main { padding: 0 12px 140px; }
  .hero { padding: 6px 0 20px; }
  .folders { grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 16px 8px; margin-bottom: 24px; }
  .folder-name { font-size: 12px; }
  .grid { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); column-gap: 8px; }
  .tray { right: 10px; bottom: 10px; left: 10px; width: auto; }
  .selbar { bottom: 16px; max-width: calc(100vw - 20px); }
  .selbar .btn-sm:not(.btn-icon) svg { display: none; }
  .lb-stage { padding: 60px 8px 8px; }
  .lb-prev, .lb-next { top: auto; bottom: 12px; transform: none; width: 38px; height: 38px; }
  .lb-bar { padding: 12px 14px 60px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
`;
