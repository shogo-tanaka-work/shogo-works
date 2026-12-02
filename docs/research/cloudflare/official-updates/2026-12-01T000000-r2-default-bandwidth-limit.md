---
date: 2026-12-01
title: "R2 の既定帯域上限が最大 100 Gbps に"
service: "Cloudflare"
product: "R2"
source: https://developers.cloudflare.com/changelog/post/2026-12-01-r2-bandwidth-limit/
official_url: https://developers.cloudflare.com/changelog/post/2026-12-01-r2-bandwidth-limit/
fetched_at: 2026-12-02T09:20:00+09:00
published_at: 2026-12-01
date_precision: date-only
category: enhancement
---

# R2 の既定帯域上限が最大 100 Gbps に

## 公式内容の日本語要約

各アカウントに R2 の既定帯域上限（最大 100 Gbps）が設定された。アップロードとダウンロードは別枠。過去トラフィックに応じて上限を引き上げたアカウントもあり、現在値はダッシュボードの R2 Metrics で確認できる。超過時はスロットリングされ、同時リクエストが多いと新規リクエストが 429 を返すことがある。進行中のリクエストは拒否されない。増枠は申請フォームから。

## 判定

スコア5（重要度1・持続性1・実務影響1・既存教材0・十分性2）。見送り（スコア不足）。教材化メモ: なし。

## 原文確認

- 公式URL: https://developers.cloudflare.com/changelog/post/2026-12-01-r2-bandwidth-limit/
