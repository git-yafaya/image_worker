<div align="center">

# image-worker

[中文](README.md) | English | [Changelog](NOTICE.md)

[![Release](https://img.shields.io/github/v/release/git-yafaya/image_worker)](https://github.com/git-yafaya/image_worker/releases) [![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers%20%2B%20R2-F38020?logo=cloudflare&logoColor=white)

</div>

A personal image host and image management console on Cloudflare Workers + R2. It needs only one R2 bucket and one Secret, runs on the free plan, and does not use KV, D1 or Cloudflare Images.

## Features

- **Direct links**: `https://your-domain/path/to/image` returns the original image, keeping existing bucket paths (Chinese characters, spaces and nested folders work). The public homepage does not list the gallery.
- **Folder browsing**: the console at `/admin` has a floating left navigation that switches between all images (grouped by upload month, so no manual sorting is needed) and folders, and lists the folder tree (on phones the navigation sits at the bottom of the screen without the tree), with a masonry layout, infinite scrolling and a file name filter. The console UI is in Chinese.
- **Upload**: pick files, drag and drop, or paste with Ctrl/⌘+V; drop files onto a folder (including one in the left navigation) to upload into it. Duplicate names are renamed automatically or overwritten, and links are copied to the clipboard when the upload finishes.
- **Bulk actions**: select multiple images to copy links, move or delete them; or drag images onto a folder (including one in the left navigation) to move them.
- **Link formats**: URL, Markdown, HTML or BBCode.
- **Image viewer**: shows dimensions and file size, supports rename and delete, and uses the arrow keys to switch images.
- **Other**: 6 themes (switch them from the top bar), change the admin key online, mobile friendly.

## Run locally

Requires Node.js 22.12 or later.

```bash
npm ci
cp .dev.vars.example .dev.vars
npm run dev
```

Open `http://localhost:8787/admin` and sign in with the `ADMIN` value from `.dev.vars`.

Run the integration tests:

```bash
npm test
```

## Deploy to Cloudflare

Connecting the GitHub repository with Workers Builds is recommended; every push to `main` then deploys automatically.

1. **Create an R2 bucket**: create a private bucket in Cloudflare R2 and set `bucket_name` in `wrangler.jsonc` to its name. Keep `binding` as `IMAGE`.
2. **Connect the repository**: go to **Workers & Pages → Create → Workers → Import a repository** and select this repository.
   - Worker name matches `name` in `wrangler.jsonc` (default `image-worker`)
   - Production branch: `main`
   - Leave Build command empty and keep the default Deploy command `npx wrangler deploy`
3. **Set the admin key**: in the Worker's **Settings → Variables and Secrets**, add `ADMIN` with type **Secret** and a strong random value (16+ characters recommended).
4. **Add a domain**: in **Settings → Domains & Routes**, add a custom domain. Once the certificate is issued, sign in at `https://your-domain/admin`. `wrangler.jsonc` turns off the `workers.dev` and preview URLs, so the Worker is reachable only through the custom domain; set `workers_dev` and `preview_urls` to `true` if you need them.

Deployment status and build logs are on the Worker's **Builds** page. Runtime logs are under **Observability**, or run `npx wrangler tail` locally.

## Configuration

| Name | Type | Description |
| --- | --- | --- |
| `IMAGE` | R2 binding | Private bucket that stores the images. Set in `wrangler.jsonc`; the name must stay `IMAGE` |
| `ADMIN` | Secret | Initial admin key. Set only in the Cloudflare dashboard; for local development put it in `.dev.vars` |

## FAQ

**I forgot the admin key.**
Change the `ADMIN` Secret to a new value in the Cloudflare dashboard. When the Worker detects the change, the old key and all signed-in sessions stop working immediately. Sign in with the new value.

**`ADMIN` disappears after every deploy.**
`ADMIN` was added as a Text variable. In the Worker's **Settings → Variables and Secrets**, delete it and add it again with type **Secret**. Deploys never touch Secrets; this project's `wrangler.jsonc` also sets `keep_vars`, so variables added in the dashboard are kept on deploy.

**Why is the first view of older images slow?**
The free plan allows only 10 ms of CPU time per request, too little to resize large images inside the Worker. Thumbnails are generated in the browser instead: new uploads send a thumbnail along with the original, and for images already in the bucket the first view downloads the original once, creates a thumbnail and saves it back to R2. After that, every device loads the thumbnail directly.

**Where are thumbnails stored, and can visitors see them?**
They are stored under `.image-worker/thumbs/` in the bucket. Any visitor request under `.image-worker/` returns 404, and the console listing skips that folder. Console pages and APIs send `Cache-Control: private, no-store`, so they never enter a public cache.

## License

[MIT](LICENSE)
