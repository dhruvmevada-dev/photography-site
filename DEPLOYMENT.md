# Cloudflare Subdomain & R2 Bucket Setup Guide

This portfolio is built so you can develop with sample photography today and switch to your **Cloudflare R2 bucket** and **custom subdomain** later with **zero code changes**.

---

## 1. Connect Your Cloudflare Subdomain (e.g., `photo.yourdomain.com`)

1. Deploy this Next.js repository to **Cloudflare Pages** (or **Cloudflare Workers** via `@opennextjs/cloudflare`) or Vercel.
2. In your Cloudflare Dashboard → **DNS** (or Pages → **Custom domains**), add your subdomain (e.g. `photo.yourdomain.com`).
3. Set the environment variable in your hosting dashboard:
   ```env
   NEXT_PUBLIC_SITE_URL=https://photo.yourdomain.com
   ```
   This automatically updates canonical URLs, OpenGraph tags, `sitemap.xml`, and `robots.txt`.

---

## 2. Connect Your Cloudflare R2 Bucket for Images

1. In Cloudflare Dashboard → **R2 Object Storage**, create a bucket (e.g. `photography-media`).
2. Under **Settings → Public Access**, either:
   - Connect a custom domain (recommended, e.g. `https://cdn.yourdomain.com`), **or**
   - Enable the `r2.dev` public URL (e.g. `https://pub-xxxxxxxx.r2.dev`).
3. Upload your photos using the folder structure matching `r2Key` in `data/photos.ts` and `data/stories.ts`:
   ```text
   editorial/golden-hour-silhouette.jpg
   landscapes/emerald-ridge-mist.jpg
   portraits/quiet-atelier-portrait.jpg
   weddings/vows-under-the-oaks.jpg
   architecture/brutalist-sunlight.jpg
   stories/kyoto-blue-hour.jpg
   ...
   ```
4. Set one environment variable:
   ```env
   NEXT_PUBLIC_R2_BASE_URL=https://cdn.yourdomain.com
   ```
5. Redeploy. `lib/media.ts` automatically switches every image from the sample URLs to your R2 bucket!
