// 管理后台页面骨架: 登录, 目录浏览, 多选, 上传队列, 弹窗和大图预览; 交互逻辑在 admin-script.ts。
import { ADMIN_SCRIPT } from './admin-script';
import { icon } from './icons';
import { ADMIN_STYLES } from './styles';
import { THEMES } from './theme';

const PREF_GROUPS = [
  {
    pref: 'link',
    label: '复制链接格式',
    options: [
      ['url', '直链 URL'],
      ['markdown', 'Markdown'],
      ['html', 'HTML'],
      ['bbcode', 'BBCode'],
    ],
  },
  {
    pref: 'conflict',
    label: '遇到同名文件',
    options: [
      ['rename', '自动改名'],
      ['overwrite', '覆盖原文件'],
    ],
  },
  {
    pref: 'naming',
    label: '上传文件名',
    options: [
      ['original', '保留原名'],
      ['date', '按时间重命名'],
    ],
  },
];

function renderSwatches(): string {
  return THEMES.map(
    (t) =>
      `<button class="swatch" type="button" data-theme-id="${t.id}" aria-pressed="false" title="${t.name}" aria-label="${t.name}" style="--dot:${t.accent};--base:${t.bg}"></button>`
  ).join('');
}

function renderMenu(): string {
  const groups = PREF_GROUPS.map(
    (group) => `
          <div class="menu-label">${group.label}</div>
          <div data-pref="${group.pref}">
            ${group.options
              .map(
                ([value, text]) =>
                  `<button class="menu-item" type="button" role="menuitemradio" data-value="${value}">${text}<span class="tick">${icon('check', 15)}</span></button>`
              )
              .join('')}
          </div>
          <div class="menu-sep"></div>`
  ).join('');
  return `${groups}
          <div class="menu-themes" role="group" aria-label="主题">
            <div class="menu-label">主题</div>
            <div class="swatches">${renderSwatches()}</div>
            <div class="menu-sep"></div>
          </div>
          <button id="btn-change-key" class="menu-item" type="button" role="menuitem">${icon('key')}修改密钥</button>
          <button id="btn-logout" class="menu-item danger" type="button" role="menuitem">${icon('logout')}退出登录</button>`;
}

export function renderAdminHtml(): string {
  return `<!doctype html>
<html lang="zh-CN" data-theme="${THEMES[0].id}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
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
<body class="preload">
  <section id="auth-view" class="auth hidden">
    <form id="login-form" class="auth-card">
      <div class="mark">${icon('image', 22)}</div>
      <h1>登录图床</h1>
      <div id="auth-error" class="alert hidden" role="alert"></div>
      <div class="field">
        <label for="login-key">管理密钥</label>
        <div class="pw-wrap">
          <input id="login-key" class="input" type="password" autocomplete="current-password" required />
          <button id="btn-eye" class="pw-toggle" type="button" aria-label="显示或隐藏密钥">${icon('eye')}</button>
        </div>
      </div>
      <button id="login-submit" class="btn btn-primary btn-block" type="submit">进入图库</button>
    </form>
  </section>

  <div id="app-view" class="hidden">
    <aside id="sidebar" class="sidebar">
      <div class="brand"><span class="mark">${icon('image', 15)}</span>图库</div>
      <nav id="nav" class="nav" aria-label="图库导航">
        <span id="nav-thumb" class="nav-thumb" aria-hidden="true"></span>
        <button class="nav-item" type="button" data-nav="flat">${icon('grid')}<span>全部图片</span></button>
        <button class="nav-item" type="button" data-nav="folders" data-prefix="">${icon('folder')}<span>文件夹</span></button>
        <div id="tree" class="tree"></div>
      </nav>
      <button id="btn-new-folder" class="nav-item nav-new" type="button" aria-label="新建文件夹">${icon('folderPlus')}<span>新建文件夹</span></button>
    </aside>

    <header class="topbar">
      <nav id="crumbs" class="crumbs" aria-label="当前位置"></nav>
      <div class="tools">
        <label class="search">${icon('search', 15)}<input id="filter-input" class="input" type="search" placeholder="筛选" aria-label="按文件名筛选已加载的图片" /></label>
        <div id="view-seg" class="seg hidden" role="group" aria-label="浏览方式">
          <span class="seg-thumb"></span>
          <button type="button" data-view="folders" title="按文件夹浏览" aria-label="按文件夹浏览">${icon('folder', 15)}</button>
          <button type="button" data-view="flat" title="按时间浏览全部图片" aria-label="按时间浏览全部图片">${icon('grid', 15)}</button>
        </div>
        <button id="btn-select" class="btn btn-ghost btn-icon" type="button" title="多选" aria-label="多选" aria-pressed="false">${icon('select')}</button>
        <div class="themes" role="group" aria-label="主题">${renderSwatches()}</div>
        <div class="menu-wrap">
          <button id="btn-menu" class="btn btn-ghost btn-icon" type="button" aria-haspopup="menu" aria-expanded="false" title="设置" aria-label="设置">${icon('settings')}</button>
          <div id="menu" class="menu" role="menu">${renderMenu()}
          </div>
        </div>
        <button id="btn-upload" class="btn btn-primary" type="button" aria-label="上传图片">${icon('upload')}<span class="btn-label">上传</span></button>
      </div>
    </header>

    <main id="main" class="main">
      <div id="gallery-error" class="alert gallery hidden" role="alert"></div>
      <div id="folders" class="folders"></div>
      <div id="grid" class="grid"></div>
      <div id="empty" class="empty hidden">
        <div class="pile" aria-hidden="true"><span class="sheet"></span><span class="sheet"></span><span class="sheet">${icon('image', 26)}</span></div>
        <h3 id="empty-title">这里还没有图片</h3>
        <p>拖入图片，或粘贴截图</p>
        <button id="btn-empty-upload" class="btn btn-primary" type="button">${icon('upload')}选择图片</button>
      </div>
      <div id="more" class="more hidden"><div class="spinner" role="status" aria-label="加载中"></div></div>
    </main>
  </div>

  <input id="file-input" class="hidden" type="file" accept="image/*" multiple />
  <div id="drop-pill" class="drop-pill" aria-hidden="true"></div>

  <div id="selbar" class="selbar" role="toolbar" aria-label="已选图片操作">
    <span id="sel-count" class="selbar-count"></span>
    <button id="sel-all" class="btn btn-sm" type="button">全选</button>
    <button id="sel-copy" class="btn btn-sm" type="button">${icon('link', 14)}复制链接</button>
    <button id="sel-move" class="btn btn-sm" type="button">${icon('move', 14)}移动</button>
    <button id="sel-delete" class="btn btn-sm" type="button">${icon('trash', 14)}删除</button>
    <button id="sel-clear" class="btn btn-sm btn-icon" type="button" aria-label="退出多选">${icon('x', 14)}</button>
  </div>

  <section id="tray" class="tray hidden" aria-label="上传队列">
    <div class="tray-head">
      <span id="tray-title" class="tray-title" aria-live="polite"></span>
      <button id="tray-copy" class="btn btn-ghost btn-sm" type="button">${icon('link', 14)}复制全部</button>
      <button id="tray-toggle" class="btn btn-ghost btn-sm btn-icon tray-toggle" type="button" aria-label="折叠或展开上传队列">${icon('chevDown', 15)}</button>
      <button id="tray-close" class="btn btn-ghost btn-sm btn-icon" type="button" aria-label="清空上传队列">${icon('x', 14)}</button>
    </div>
    <div id="tray-list" class="tray-list"></div>
  </section>

  <div id="confirm-modal" class="modal" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
    <div class="dialog">
      <h2 id="confirm-title"></h2>
      <p>删除后无法恢复，已发出的链接也会失效。</p>
      <div id="confirm-list" class="name-list"></div>
      <div class="dialog-actions">
        <button class="btn btn-secondary" type="button" data-close>取消</button>
        <button id="confirm-ok" class="btn btn-danger" type="button">删除</button>
      </div>
    </div>
  </div>

  <div id="prompt-modal" class="modal" role="dialog" aria-modal="true" aria-labelledby="prompt-title">
    <form id="prompt-form" class="dialog">
      <h2 id="prompt-title"></h2>
      <div id="prompt-error" class="alert hidden" role="alert"></div>
      <div class="field">
        <label id="prompt-label" for="prompt-input"></label>
        <input id="prompt-input" class="input" type="text" autocomplete="off" spellcheck="false" />
      </div>
      <div class="dialog-actions">
        <button class="btn btn-secondary" type="button" data-close>取消</button>
        <button id="prompt-ok" class="btn btn-primary" type="submit"></button>
      </div>
    </form>
  </div>

  <div id="key-modal" class="modal" role="dialog" aria-modal="true" aria-labelledby="key-title">
    <form id="key-form" class="dialog">
      <h2 id="key-title">修改管理密钥</h2>
      <p>修改后所有设备需要用新密钥重新登录。</p>
      <div id="key-error" class="alert hidden" role="alert"></div>
      <div class="field">
        <label for="key-current">当前密钥</label>
        <input id="key-current" class="input" type="password" autocomplete="current-password" required />
      </div>
      <div class="field">
        <label for="key-new">新密钥（至少 8 位）</label>
        <input id="key-new" class="input" type="password" autocomplete="new-password" minlength="8" required />
      </div>
      <div class="field">
        <label for="key-confirm">确认新密钥</label>
        <input id="key-confirm" class="input" type="password" autocomplete="new-password" minlength="8" required />
      </div>
      <div class="dialog-actions">
        <button class="btn btn-secondary" type="button" data-close>取消</button>
        <button id="key-ok" class="btn btn-primary" type="submit">保存</button>
      </div>
    </form>
  </div>

  <div id="lightbox" class="lightbox" role="dialog" aria-modal="true" aria-labelledby="lb-name">
    <div id="lb-bg" class="lb-bg"></div>
    <div class="lb-stage">
      <img id="lb-img" alt="" />
      <button id="lb-full" class="lb-full hidden" type="button">查看原图<span id="lb-full-size"></span></button>
      <button id="lb-prev" class="lb-round lb-prev" type="button" aria-label="上一张">${icon('chevLeft', 20)}</button>
      <button id="lb-next" class="lb-round lb-next" type="button" aria-label="下一张">${icon('chevRight', 20)}</button>
      <button id="lb-close" class="lb-round lb-close" type="button" aria-label="关闭预览">${icon('x', 18)}</button>
    </div>
    <div class="lb-bar">
      <div class="lb-title">
        <div id="lb-name" class="lb-name"></div>
        <div id="lb-meta" class="lb-meta"></div>
      </div>
      <div class="lb-actions">
        <button id="lb-copy" class="btn btn-primary btn-sm" type="button">${icon('link', 14)}<span id="lb-copy-label">复制链接</span></button>
        <a id="lb-open" class="btn btn-sm" target="_blank" rel="noopener">${icon('external', 14)}原图</a>
        <button id="lb-rename" class="btn btn-sm" type="button">${icon('edit', 14)}重命名</button>
        <button id="lb-delete" class="btn btn-sm" type="button">${icon('trash', 14)}删除</button>
      </div>
    </div>
  </div>

  <div id="toasts" class="toasts" aria-live="polite"></div>
  <script>${ADMIN_SCRIPT}</script>
</body>
</html>`;
}
