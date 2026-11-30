# 洪嘉彥數位名片

LINE 裡分享用的個人名片（`/`）與後台（`/admin`）。

- 前台：黑底金點製圖風，思源宋體（Noto Serif TC）。作品照片直接用官網圖片，CSS 調成黑金色調。
- LINE 預覽圖：`/opengraph-image`，1200×630，重點全部在正中間 630×630 方塊內。
- 後台：密碼登入；「從官網同步」讀 `https://skyvisionleague.com/api/projects-data`；可勾選、排序作品（最多 12 件），每件選照片或線稿；可改個人資料、獎項、社群連結、LINE 預覽文字。
- 存資料：Vercel Blob（`settings.json`、`catalog.json`）。本機沒有 Blob 時存在 `data/*.local.json`。

## 部署（Vercel）

1. Vercel 匯入這個 GitHub 倉庫。
2. Storage → 建立 Blob store 並連到此專案（會自動加 `BLOB_READ_WRITE_TOKEN`）。
3. 環境變數：
   - `ADMIN_PASSWORD`：後台密碼
   - `ADMIN_SECRET`：任意長隨機字串（登入簽章用）
   - `NEXT_PUBLIC_SITE_URL`：正式網址，例如 `https://card.skyvisionleague.com`
4. Domains 加上 `card.skyvisionleague.com`，到網域 DNS 加 CNAME `card` → `cname.vercel-dns.com`。

## 本機

```bash
npm install
ADMIN_PASSWORD=dev npm run dev
```
