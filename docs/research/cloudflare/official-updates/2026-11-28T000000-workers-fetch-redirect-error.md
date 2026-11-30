---
date: 2026-11-28
title: "Workers - Reject redirects in Workers fetch requests"
service: "Cloudflare"
product: "Workers"
source: https://developers.cloudflare.com/changelog/post/2026-11-28-fetch-redirect-error/
official_url: https://developers.cloudflare.com/changelog/post/2026-11-28-fetch-redirect-error/
fetched_at: 2026-11-30T09:15:00+09:00
published_at: 2026-11-28T00:00:00Z
date_precision: date-only
category: policy
---

# 2026-11-28 Workers: fetch() の redirect: "error" 対応

## 公式内容の日本語要約

Workers の `fetch()` と `Request` が `redirect: "error"` モードに対応し、WHATWG Fetch の3モード（`follow` / `manual` / `error`）がそろった。このモードでは 301・302・303・307・308 のリダイレクト応答を受けると、転送先へ接続せず `TypeError` で reject する。`Location` ヘッダーが無くても reject する。304 などリダイレクトでない 3xx は通常どおり resolve する。

互換性日付が 2026-12-22 以降の Worker では既定で有効になる。それ以前の日付の Worker は、`compatibility_flags` に `fetch_redirect_error` を足すとオプトインできる。2026-12-22 以降で従来動作を保ちたい場合は `no_fetch_redirect_error` で無効化する。

## できるようになったこと

- OAuth・Webhook・API 呼び出しでリダイレクト先への資格情報流出を防ぐ
- SSRF のリダイレクト経由の踏み台を断つ
- Workers とブラウザでコードを共有しやすくする

## 影響範囲

- 対象ユーザー: Workers 開発者。互換性日付を 2026-12-22 以降へ上げる際に挙動が変わる
- API / UI / 管理者機能: Workers ランタイム（fetch API）

## 原文確認

- 公式見出し: Workers - Reject redirects in Workers fetch requests
- 公式URL: https://developers.cloudflare.com/changelog/post/2026-11-28-fetch-redirect-error/
- 原文全文は公式ページで確認してください。

教材化メモ: src/content/ai-news-notes/cloudflare/workers-fetch-redirect-error.mdx
