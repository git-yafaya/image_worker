// 主题配色: 每套主题只定 3 个种子色 (底色 bg, 墨色 text, 强调色 accent), 其余颜色统一推导; 后台和首页共用。

export const THEMES = [
  { id: 'plain', name: '素笺芥黄', scheme: 'light', bg: '#f3f2f0', text: '#23221f', accent: '#d1a23d' },
  { id: 'paper', name: '纸本画册', scheme: 'light', bg: '#f5f0e6', text: '#26211d', accent: '#b85a40' },
  { id: 'frost', name: '雾凇雪下', scheme: 'light', bg: '#eef3f7', text: '#1c2a38', accent: '#4a7c9b' },
  { id: 'citrus', name: '橙橘半夏', scheme: 'light', bg: '#faf1e4', text: '#2e2018', accent: '#d2692d' },
  { id: 'fir', name: '冷杉海盐', scheme: 'light', bg: '#eef3f0', text: '#182924', accent: '#2d6a56' },
  { id: 'cyber', name: '赛博朋克', scheme: 'dark', bg: '#0b0d18', text: '#e3e9ff', accent: '#00e5ff' },
];

// 第一套同时挂在 :root 上, localStorage 里存了无效主题名时也有颜色可用
const SEEDS = THEMES.map(
  (t, i) =>
    `${i === 0 ? ':root, ' : ''}[data-theme="${t.id}"] { color-scheme: ${t.scheme}; --bg: ${t.bg}; --text: ${t.text}; --accent: ${t.accent}; }`
).join('\n');

// "朝墨色混" 在浅色主题里变深, 在深色主题里变浅, 所以同一套公式两种主题都适用
const DERIVED = `
:root {
  --bg-accent: radial-gradient(960px 440px at 20% -12%, color-mix(in oklab, var(--accent) 12%, transparent), transparent 64%);
  /* 明度封顶 .99: 浅色主题的卡片保留一点底色, 不变成纯白 */
  --surface: oklch(from var(--bg) min(l + .04, .99) calc(c * .8) h);
  --surface-subtle: color-mix(in oklab, var(--surface), var(--text) 2.5%);
  --surface-hover: color-mix(in oklab, var(--surface), var(--text) 7%);
  --text-secondary: color-mix(in oklab, var(--text) 72%, var(--bg));
  --text-muted: color-mix(in oklab, var(--text) 55%, var(--bg));
  --border: color-mix(in oklab, var(--text) 9%, transparent);
  --border-strong: color-mix(in oklab, var(--text) 17%, transparent);
  --accent-hover: color-mix(in oklab, var(--accent), var(--text) 18%);
  /* 强调色当小图标用时往墨色靠, 亮黄色也看得清 */
  --accent-ink: color-mix(in oklab, var(--accent), var(--text) 35%);
  --accent-soft: color-mix(in oklab, var(--accent) 12%, transparent);
  /* 强调色偏亮时用深字, 偏暗时用浅字, 分界是明度 .68 */
  --accent-fg: oklch(from var(--accent) clamp(.22, (.68 - l) * 1000, .985) .015 h);
  --skeleton-a: color-mix(in oklab, var(--bg), var(--text) 4%);
  --skeleton-b: color-mix(in oklab, var(--bg), var(--text) 9%);
  --danger: #c8333f;
  --danger-hover: color-mix(in oklab, var(--danger), var(--text) 18%);
  --danger-soft: color-mix(in oklab, var(--danger) 10%, transparent);
  --card-shadow: 0 2px 10px -3px rgb(0 0 0 / .07);
  --card-hover-shadow: 0 14px 30px -12px rgb(0 0 0 / .16);
}`;

export const THEME_CSS = `${SEEDS}\n${DERIVED}`;
