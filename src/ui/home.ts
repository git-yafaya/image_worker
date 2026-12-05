export function renderHomeHtml(): string {
  return `<!doctype html>
<html lang="zh-CN" data-theme="paper">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>图床服务</title>
  <style>
    :root, [data-theme="paper"] {
      --bg: #f5f0e6;
      --surface: #fffdf9;
      --text: #26211d;
      --muted: #786f66;
      --border: rgba(38, 33, 29, 0.10);
      --accent: #b85a40;
      --accent-hover: #9d4831;
      --accent-fg: #ffffff;
    }
    [data-theme="frost"] {
      --bg: #eef3f7;
      --surface: #fafcfe;
      --text: #1d2b3a;
      --muted: #64778c;
      --border: rgba(29, 43, 58, 0.10);
      --accent: #4a7c9b;
      --accent-hover: #3b6682;
      --accent-fg: #ffffff;
    }
    [data-theme="citrus"] {
      --bg: #fdf8f2;
      --surface: #ffffff;
      --text: #2e2018;
      --muted: #846c5c;
      --border: rgba(46, 32, 24, 0.10);
      --accent: #e06d2b;
      --accent-hover: #c55b1e;
      --accent-fg: #ffffff;
    }
    [data-theme="fir"] {
      --bg: #eef3f0;
      --surface: #fafdfb;
      --text: #182924;
      --muted: #5d736b;
      --border: rgba(24, 41, 36, 0.10);
      --accent: #2d6a56;
      --accent-hover: #225343;
      --accent-fg: #ffffff;
    }
    [data-theme="cyber"] {
      --bg: #0a0b10;
      --surface: #131520;
      --text: #e8edf7;
      --muted: #8b95b0;
      --border: rgba(0, 229, 255, 0.22);
      --accent: #00e5ff;
      --accent-hover: #38efff;
      --accent-fg: #081018;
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
      color: var(--muted);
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
      color: var(--muted);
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
