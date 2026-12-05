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
      --bg: #f7f7f5;
      --surface: #ffffff;
      --text: #18181b;
      --muted: #71717a;
      --border: rgba(24, 24, 27, 0.09);
      --ink: #18181b;
      --ink-hover: #27272a;
    }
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
      max-width: 380px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 32px 28px;
      box-shadow: 0 8px 28px -12px rgba(24, 24, 27, 0.08);
    }
    .status {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 12px;
      font-weight: 500;
      color: #52525b;
      margin-bottom: 14px;
    }
    .dot {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      background: #16a34a;
    }
    h1 {
      margin: 0 0 8px;
      font-size: 20px;
      font-weight: 650;
      letter-spacing: -0.02em;
    }
    p {
      margin: 0 0 24px;
      font-size: 14px;
      line-height: 1.65;
      color: var(--muted);
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 40px;
      padding: 0 18px;
      border-radius: 10px;
      background: var(--ink);
      color: #ffffff;
      text-decoration: none;
      font-size: 13.5px;
      font-weight: 500;
      transition: background 0.15s ease;
    }
    .btn:hover {
      background: var(--ink-hover);
    }
  </style>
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
