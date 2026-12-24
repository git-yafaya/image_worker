// 公开首页: 只显示服务状态和后台入口, 配色跟随后台选的主题。
import { THEME_CSS, THEMES } from './theme';

export function renderHomeHtml(): string {
  return `<!doctype html>
<html lang="zh-CN" data-theme="${THEMES[0].id}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>图床服务</title>
  <style>
    ${THEME_CSS}
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      color: var(--text);
      background: var(--bg);
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .card {
      width: 100%;
      max-width: 390px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 34px 30px;
      box-shadow: 0 14px 36px -16px rgba(0, 0, 0, 0.12);
    }
    .status {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 12px;
      font-weight: 500;
      color: var(--text-muted);
      margin-bottom: 14px;
    }
    .dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: var(--accent);
    }
    h1 {
      margin: 0 0 8px;
      font-size: 21px;
      font-weight: 660;
      letter-spacing: -0.02em;
    }
    p {
      margin: 0 0 26px;
      font-size: 14px;
      line-height: 1.65;
      color: var(--text-muted);
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 40px;
      padding: 0 20px;
      border-radius: 10px;
      background: var(--accent);
      color: var(--accent-fg);
      text-decoration: none;
      font-size: 13.5px;
      font-weight: 550;
      transition: background 0.15s ease, transform 0.12s ease;
    }
    .btn:hover {
      background: var(--accent-hover);
      transform: translateY(-1px);
    }
  </style>
  <script>
    try {
      var t = localStorage.getItem('iw_theme');
      if (t) document.documentElement.setAttribute('data-theme', t);
    } catch (e) {}
  </script>
</head>
<body>
  <main class="card">
    <div class="status"><span class="dot"></span>服务运行中</div>
    <h1>私有图床</h1>
    <p>访客可通过图片直链直接查看原图，公开首页不展示图库列表。</p>
    <a class="btn" href="/admin">进入管理后台</a>
  </main>
</body>
</html>`;
}
