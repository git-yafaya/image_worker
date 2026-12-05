export function renderHomeHtml(): string {
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>图床服务</title>
  <style>
    :root {
      color-scheme: light;
      --bg: #f5f6f8;
      --surface: rgba(255, 255, 255, 0.88);
      --text: #0f172a;
      --muted: #64748b;
      --border: rgba(15, 23, 42, 0.08);
      --ink: #0f172a;
      --ink-hover: #1e293b;
      --accent: #4f46e5;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 24px;
      color: var(--text);
      background:
        radial-gradient(900px 420px at 50% -10%, rgba(79, 70, 229, 0.10), transparent 60%),
        radial-gradient(600px 360px at 85% 90%, rgba(14, 165, 233, 0.08), transparent 60%),
        var(--bg);
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .card {
      width: 100%;
      max-width: 400px;
      background: var(--surface);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--border);
      border-radius: 22px;
      padding: 36px 30px 32px;
      text-align: center;
      box-shadow: 0 20px 50px -16px rgba(15, 23, 42, 0.12);
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 11px;
      border-radius: 999px;
      background: rgba(16, 185, 129, 0.10);
      color: #047857;
      font-size: 12px;
      font-weight: 500;
      margin-bottom: 18px;
    }
    .dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: #10b981;
      box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.22);
    }
    .icon {
      width: 54px;
      height: 54px;
      margin: 0 auto 18px;
      border-radius: 16px;
      background: linear-gradient(135deg, #111827 0%, #312e81 100%);
      color: #ffffff;
      display: grid;
      place-items: center;
      box-shadow: 0 10px 24px -8px rgba(49, 46, 129, 0.45);
    }
    h1 {
      margin: 0 0 8px;
      font-size: 20px;
      font-weight: 650;
      letter-spacing: -0.02em;
    }
    p {
      margin: 0 0 26px;
      font-size: 14px;
      line-height: 1.65;
      color: var(--muted);
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      height: 42px;
      padding: 0 20px;
      border-radius: 12px;
      background: var(--ink);
      color: #ffffff;
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
      transition: transform 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
      box-shadow: 0 6px 16px -6px rgba(15, 23, 42, 0.35);
    }
    .btn:hover {
      background: var(--ink-hover);
      transform: translateY(-1px);
    }
  </style>
</head>
<body>
  <main class="card">
    <div class="icon" aria-hidden="true">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M21 15l-4.5-4.5a2 2 0 0 0-2.83 0L6 18.2" />
      </svg>
    </div>
    <div class="badge"><span class="dot"></span>服务运行中</div>
    <h1>私有图床</h1>
    <p>通过图片直链即可直接访问原图；公开首页不展示图库内容。</p>
    <a class="btn" href="/admin">
      <span>进入管理后台</span>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M5 12h14" /><path d="M13 5l7 7-7 7" />
      </svg>
    </a>
  </main>
</body>
</html>`;
}
