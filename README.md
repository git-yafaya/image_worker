<div align="center">

# image-worker

中文 | [English](README_en.md) | [更新公告](NOTICE.md)

[![Release](https://img.shields.io/github/v/release/git-yafaya/image_worker)](https://github.com/git-yafaya/image_worker/releases) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers%20%2B%20R2-F38020?logo=cloudflare&logoColor=white)

</div>

基于 Cloudflare Workers + R2 的个人图床和图片管理后台。只需要一个 R2 桶和一个 Secret，免费套餐即可运行，不依赖 KV、D1 或 Cloudflare Images。

## 功能

- **图片直链**：`https://你的域名/图片路径` 直接返回原图，保留桶内原有路径（支持中文、空格和多级目录）。公开首页不展示图库。
- **文件夹浏览**：后台 `/admin` 用左侧悬浮导航切换「全部图片」（按上传月份分组，不用手动分类）和「文件夹」，导航中列出文件夹树（手机上导航位于屏幕底部，不显示文件夹树）；瀑布流展示，滚动自动加载，可按文件名筛选。
- **上传**：点选、拖拽或 Ctrl/⌘+V 粘贴上传；拖到文件夹（包括左侧导航中的文件夹）上即传入该文件夹。同名文件可自动改名或覆盖，上传完成自动复制链接。
- **批量操作**：多选后批量复制链接、移动或删除；也可以把图片直接拖到文件夹（包括左侧导航中的文件夹）上移动。
- **链接格式**：URL、Markdown、HTML、BBCode 任选。
- **大图预览**：显示尺寸和大小，可重命名、删除，用方向键翻页。
- **其他**：5 套主题（顶栏可直接切换），在线修改管理密钥，适配手机。

## 本地运行

需要 Node.js 22.12 或更高版本。

```bash
npm ci
cp .dev.vars.example .dev.vars
npm run dev
```

打开 `http://localhost:8787/admin`，用 `.dev.vars` 里 `ADMIN` 的值登录。

运行集成测试：

```bash
npm test
```

## 部署到 Cloudflare

推荐用 Workers Builds 连接 GitHub 仓库，之后每次推送 `main` 都会自动部署。

1. **创建 R2 桶**：在 Cloudflare R2 中创建一个私有桶，把 `wrangler.jsonc` 里的 `bucket_name` 改成这个桶名。`binding` 保持 `IMAGE` 不变。
2. **连接仓库**：进入 **Workers & Pages → Create → Workers → Import a repository**，选择本仓库。
   - Worker name 与 `wrangler.jsonc` 的 `name` 一致（默认 `image-worker`）
   - Production branch 选 `main`
   - Build command 留空，Deploy command 保持默认 `npx wrangler deploy`
3. **设置管理密钥**：进入 Worker 的 **Settings → Variables and Secrets**，添加类型为 **Secret** 的 `ADMIN`，值填一个强随机密钥（建议 16 位以上）。
4. **绑定域名**：在 **Settings → Domains & Routes** 添加自定义域名，等待证书签发后访问 `https://你的域名/admin` 登录。`wrangler.jsonc` 默认关闭了 `workers.dev` 和预览地址，只能通过自定义域名访问；需要时把 `workers_dev`、`preview_urls` 改成 `true`。

部署状态和构建日志在 Worker 的 **Builds** 页查看；运行日志在 **Observability**，或在本地执行 `npx wrangler tail`。

## 配置

| 名称 | 类型 | 说明 |
| --- | --- | --- |
| `IMAGE` | R2 绑定 | 存放图片的私有桶，在 `wrangler.jsonc` 中配置，名称不能改 |
| `ADMIN` | Secret | 初始管理密钥，只在 Cloudflare 后台配置；本地开发写在 `.dev.vars` |

## 常见问题

**忘记管理密钥怎么办？**
在 Cloudflare 后台把 `ADMIN` Secret 改成新值。Worker 检测到变化后，旧密钥和所有已登录会话立即失效，用新值登录即可。

**每次推送部署后 `ADMIN` 都不见了？**
`ADMIN` 被添加成了「文本」类型的变量。到 Worker 的 **Settings → Variables and Secrets** 删掉它，重新添加并把类型选成 **Secret**。Secret 不受部署影响；本项目的 `wrangler.jsonc` 也设置了 `keep_vars`，部署时会保留后台添加的变量。

**为什么第一次浏览旧图会比较慢？**
免费套餐单次请求只有 10 ms CPU 时间，无法在 Worker 里压缩大图。缩略图改由浏览器生成：新上传的图片随原图一起上传缩略图；桶里已有的图片在第一次浏览时下载一次原图，生成缩略图后存回 R2，之后在任何设备上都直接读取缩略图。

**缩略图存在哪里，会被访客看到吗？**
存在桶内的 `.image-worker/thumbs/`。访客访问 `.image-worker/` 下的路径一律返回 404，后台列表也会跳过这个目录。后台页面和接口都带 `Cache-Control: private, no-store`，不会进入公共缓存。

## 许可证

[MIT](LICENSE)
