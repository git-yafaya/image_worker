# image-worker

[中文](README.md) | English

A personal image host and image management console built on Cloudflare Workers + R2, designed for the Cloudflare free plan.

## Features

- Only needs a private R2 bucket binding `IMAGE` (singular) and a Worker Secret `ADMIN`. No KV, D1, Cloudflare Images or other paid services.
- Visitors open `https://your-domain/path/to/image` to get the original image. Existing bucket paths are kept as-is, including Chinese characters, spaces and nested folders. The public homepage `/` does not list the gallery.
- `/admin` opens the management console (Chinese UI, works on desktop and mobile):
  - Browse by folder with breadcrumb navigation, or switch to a flat view of all images. Masonry layout, infinite scrolling, filter by file name.
  - Upload by picking files, drag and drop, or Ctrl/⌘+V paste. Drop files onto a folder to upload into it. Duplicate names are renamed automatically or overwritten, and links are copied to the clipboard when an upload finishes.
  - Multi-select (Shift for ranges, ⌘/Ctrl+A for all), then copy links, move to a folder or delete in bulk. You can also drag images onto a folder to move them.
  - Link format: URL, Markdown, HTML or BBCode. The image viewer supports rename, delete and keyboard navigation.
  - 5 themes, change the admin key online, and sign out.
- The console and private APIs return `Cache-Control: private, no-store` and `CDN-Cache-Control: no-store`, so they never enter a public cache.

## Thumbnails on the free plan

The Workers free plan allows only 10 ms of CPU time per request, so decoding a multi-MB image inside the Worker easily times out. This project generates thumbnails in the browser and stores them in R2 (`.image-worker/thumbs/`):

1. **New uploads**: when you pick images in the console, the browser first creates a WebP/JPEG thumbnail locally and uploads it together with the original. The gallery can show the small thumbnail right away.
2. **Existing large images in the bucket (no re-upload needed)**:
   - **First view**: when a card scrolls into view it requests `/api/admin/thumb`. On a cache miss, the browser fetches the original once, generates a thumbnail locally and saves it back to `.image-worker/thumbs/`.
   - **Later views (after a refresh or on another device)**: the stored thumbnail is served from R2, only a few dozen KB. The full original loads only when you open the image viewer or "原图" (Original).
3. **Path isolation**: `.image-worker/` always returns `404` to visitors, and the console listing skips internal thumbnails. The legacy config `.image-host/admin-v1.json` is protected as well.

## 1. Local preview and tests

Requirement: Node.js (v22.12 or later, tested with v24).

1. Install dependencies:
   ```bash
   npm ci
   ```
2. Copy the example local environment file and change the test key (`.dev.vars` is ignored by `.gitignore` and never committed):
   ```bash
   cp .dev.vars.example .dev.vars
   ```
3. Start local Workers with the simulated R2:
   ```bash
   npm run dev
   ```
   - Public homepage: `http://localhost:8787/`
   - Console: `http://localhost:8787/admin`
4. Run the local integration tests:
   ```bash
   npm test
   ```

## 2. First deployment to Cloudflare (GitHub auto-deploy)

This project uses Cloudflare's **Workers Builds (GitHub integration)**. After the first connection, every push to the production branch builds and updates the Worker automatically, with no need to copy code into the dashboard.

### Step 1: Check the R2 bucket name in `wrangler.jsonc`

`wrangler.jsonc` in the repository root:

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

- `"binding"` must stay `"IMAGE"` (singular, matching `env.IMAGE` in the source).
- Change `"bucket_name"` to the name of the bucket you created in Cloudflare R2 (no change needed if it is `image`).
- `"name"` must match the Worker name in the Cloudflare dashboard (default `image-worker`).

Note: Workers Builds runs `npx wrangler deploy` on every push and syncs bindings from `wrangler.jsonc`. Keeping `IMAGE` in `wrangler.jsonc` makes sure automatic deploys never drop the R2 binding. The `ADMIN` Secret is not overwritten by deploys; set it once in the dashboard.

### Step 2: Connect the GitHub repository in Cloudflare

1. Sign in to the Cloudflare dashboard and go to **Compute (Workers) → Workers & Pages**.
2. Click **Create → Workers → Import a repository** (for an existing Worker, open it and go to **Settings → Build → Connect**).
3. Install the **Cloudflare Workers & Pages GitHub App** and select your `image_worker` repository.
4. Check the build settings:
   - **Worker name**: same as `"name"` in `wrangler.jsonc` (default `image-worker`).
   - **Production branch**: `main`.
   - **Build command**: leave empty (Wrangler bundles the TypeScript directly).
   - **Deploy command**: keep the default `npx wrangler deploy`.
5. Click **Save and Deploy** to run the first build.

### Step 3: Confirm the `IMAGE` binding and add the `ADMIN` Secret

Open the Worker's **Settings**:

1. **Bindings**: confirm there is an **R2 Bucket** binding named **`IMAGE`** that points to your private bucket.
2. **Variables and Secrets**: click **Add**, choose type **Secret** (encrypted, not plain Text), name it **`ADMIN`**, set a strong random initial admin key (16+ characters recommended), then click **Deploy / Save**.

> Security note: `ADMIN` is configured only in the Cloudflare dashboard and never appears in code, the frontend, logs, URLs or the Git repository.

### Step 4: Add a custom domain

1. In the Worker, go to **Settings → Domains & Routes** and click **Add → Custom Domain**.
2. Enter a domain managed by the same Cloudflare account (for example `img.example.com`; make sure DNS has no conflicting CNAME), click **Add Custom Domain** and wait for the HTTPS certificate.
3. Open `https://your-domain/an-existing-image-path` to check direct image delivery, then open `https://your-domain/admin` and sign in with `ADMIN`.

## 3. Verify auto-deploy and view logs

- **Deploy succeeded**: after pushing to `main`, open the Worker's **Builds** (or **Deployments**) page. The latest commit shows **Success / Active**, and the GitHub commit gets a green check.
- **Build or update failed**: Worker → **Builds** → click the failed run → **View build log** (check first that `bucket_name` and the Worker name in `wrangler.jsonc` are correct).
- **Runtime errors**: Worker → **Observability / Logs** (`observability.enabled = true` is already set in `wrangler.jsonc`), or run `npx wrangler tail` locally for live logs.

## 4. Recover a forgotten admin key

In the Cloudflare dashboard, open your Worker → **Settings → Variables and Secrets** and update the **`ADMIN`** Secret to a new key. When the Worker detects that `ADMIN` changed, the old key and all old sessions are invalidated, and you can sign in to `/admin` with the new `ADMIN` right away.
