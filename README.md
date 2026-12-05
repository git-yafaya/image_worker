# image-worker

中文 | [English](README_en.md)

Cloudflare Workers + R2 个人图床与图片管理后台，面向 Cloudflare 免费套餐设计。

## 功能特点

- 仅依赖 R2 私有桶绑定 `IMAGE`（单数名称）与 Worker Secret `ADMIN`，无需另开 KV、D1、Cloudflare Images 或其他付费服务。
- 访客访问 `https://你的域名/图片路径` 直出原图，保留桶内已有路径，支持中文、空格与多级目录；公开首页 `/` 不展示图库列表。
- 访问 `/admin` 进入中文管理后台（适配桌面与手机）：
  - 按文件夹浏览（面包屑导航，可切换为平铺全部图片），瀑布流展示，滚动自动加载，按文件名筛选。
  - 点选、拖拽或 Ctrl/⌘+V 粘贴上传，可直接拖到某个文件夹上传入该文件夹；同名文件可自动改名或覆盖，上传完成自动复制链接。
  - 多选（Shift 连选、⌘/Ctrl+A 全选）后批量复制链接、移动到文件夹或删除；也可把图片拖到文件夹上移动。
  - 链接格式可选 URL、Markdown、HTML、BBCode；大图预览支持重命名、删除与键盘翻页。
  - 5 套主题、在线更换管理密钥与退出登录。
- 管理页与私有接口均返回 `Cache-Control: private, no-store` 与 `CDN-Cache-Control: no-store`，避免进入公共缓存。

## 缩略图加速方案（免费套餐友好）

Cloudflare Workers 免费套餐单次请求仅有 10 ms CPU 时间上限，在 Worker 内解码几 MB 的大图容易触发超时。本项目采用「浏览器端生成 + R2 持久化缓存（`.image-worker/thumbs/`）」方案：

1. **新上传图片**：在后台选择图片时，浏览器先本地生成最长边 480px 的 WebP/JPEG 缩略图，与原图一同上传到 R2。Worker 接收文件并存入 R2，首次进入列表即可直接加载已生成的小缩略图。
2. **桶内已有旧大图（无需重新上传）**：
   - **首次访问**：卡片滚动进入可视区后请求 `/api/admin/thumb`；首次未命中缓存时，浏览器按需拉取一次原图并在本地生成小缩略图，同时自动回存到 `.image-worker/thumbs/`。
   - **后续访问（刷新或换设备）**：直接命中 R2 里的持久化缩略图，仅传输几十 KB，不再下载原图；点击卡片或「打开原图」时才加载完整原图。
3. **路径隔离**：`.image-worker/` 对访客一律返回 `404`，后台分页会跳过内部缩略图；旧版管理配置 `.image-host/admin-v1.json` 同样受保护。

## 一、本地预览与测试

前提：本机已安装 Node.js（至少 v22.12，已用 v24 验证）。

1. 安装依赖：
   ```bash
   npm ci
   ```
2. 复制本地环境变量示例并修改测试密钥（`.dev.vars` 已被 `.gitignore` 忽略，不会提交到 Git）：
   ```bash
   cp .dev.vars.example .dev.vars
   ```
3. 启动本地 Workers 与 R2 模拟环境：
   ```bash
   npm run dev
   ```
   - 公开首页：`http://localhost:8787/`
   - 管理后台：`http://localhost:8787/admin`
4. 运行本地集成测试：
   ```bash
   npm test
   ```

## 二、首次部署到 Cloudflare（GitHub 自动同步）

本项目采用 Cloudflare 官方 **Workers Builds（GitHub 集成）**。首次连接并配好后，之后向生产分支推送代码会自动构建并更新 Worker，无需每次回后台复制代码。

### 第 1 步：核对 `wrangler.jsonc` 中的 R2 桶名

仓库根目录的 `wrangler.jsonc` 配置如下：

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "image-worker",
  "main": "src/index.ts",
  "compatibility_date": "2026-12-05",
  "observability": {
    "enabled": true
  },
  "r2_buckets": [
    {
      "binding": "IMAGE",
      "bucket_name": "image"
    }
  ]
}
```

- `"binding"` 必须保持为 `"IMAGE"`（单数，与源码中的 `env.IMAGE` 一致）。
- `"bucket_name"` 请改为你在 Cloudflare R2 中实际创建的桶名称（如果桶名就是 `image` 则无需修改）。
- `"name"` 需与 Cloudflare 控制台创建的 Worker 名称一致（默认 `image-worker`）。

说明：Cloudflare Workers Builds 每次推送都会运行 `npx wrangler deploy` 并以 `wrangler.jsonc` 同步绑定配置；把 `IMAGE` 写在 `wrangler.jsonc` 中可确保每次自动部署不会丢失 R2 绑定。Secret（`ADMIN`）不会被部署覆盖，只需在 Cloudflare 后台配置。

### 第 2 步：在 Cloudflare 连接 GitHub 仓库

1. 登录 Cloudflare 控制台，左侧进入 **Compute (Workers) → Workers & Pages**。
2. 点击 **Create → Workers → Import a repository**（若是已有 Worker，进入该 Worker → **Settings → Build → Connect**）。
3. 授权安装 **Cloudflare Workers & Pages GitHub App**，选择你的 `image_worker` 仓库。
4. 核对构建配置：
   - **Worker name**：与 `wrangler.jsonc` 的 `"name"` 一致（默认 `image-worker`）。
   - **Production branch**：选择 `main`。
   - **Build command**：留空（Wrangler 会直接打包 TypeScript）。
   - **Deploy command**：保持默认 `npx wrangler deploy`。
5. 点击 **Save and Deploy** 完成首次构建。

### 第 3 步：确认 `IMAGE` 绑定并配置 `ADMIN` Secret

进入该 Worker 的 **Settings**：

1. **Bindings**：确认已绑定类型为 **R2 Bucket**、变量名为 **`IMAGE`**、指向你的私有桶。
2. **Variables and Secrets**：点击 **Add**，类型选 **Secret**（加密，不要选明文 Text），变量名填 **`ADMIN`**，值填强随机初始管理密钥（建议 16 位以上），点击 **Deploy / Save** 保存。

> 安全提示：`ADMIN` 仅在 Cloudflare 后台配置，不会出现在代码、前端、日志、URL 或 Git 仓库中。

### 第 4 步：绑定自定义域名

1. 进入该 Worker 的 **Settings → Domains & Routes**，点击 **Add → Custom Domain**。
2. 输入托管在当前 Cloudflare 账号下的域名（如 `img.example.com`，确保 DNS 中无同名冲突的 CNAME 记录），点击 **Add Custom Domain** 并等待 HTTPS 证书自动签发。
3. 打开 `https://你的域名/已有图片路径` 检查原图直出，打开 `https://你的域名/admin` 使用 `ADMIN` 登录。

## 三、验证自动部署与查看日志

- **验证自动部署成功**：向 `main` 分支推送提交后，进入 Worker 的 **Builds**（或 **Deployments**）页，看到最新提交变为 **Success / Active**，且 GitHub 提交旁出现绿色检查标记即可。
- **构建或更新失败看哪里**：进入 Worker → **Builds** → 点击失败记录 → **View build log**（重点排查 `wrangler.jsonc` 的 `bucket_name` 与 Worker 名称是否一致）。
- **线上运行报错看哪里**：进入 Worker → **Observability / Logs** 查看调用日志（`wrangler.jsonc` 已开启 `observability.enabled = true`），或在本地执行 `npx wrangler tail` 实时查看。

## 四、忘记管理密钥如何恢复

进入 Cloudflare 控制台 → 你的 Worker → **Settings → Variables and Secrets**，将 **`ADMIN`** Secret 更新为一个新的密钥并保存。Worker 检测到 `ADMIN` 变化后会自动使旧密钥与所有旧会话失效，直接用新 `ADMIN` 登录 `/admin` 即可恢复。
