---
date: 2026-12-01
title: "Workers で Temporal API が利用可能に"
service: "Cloudflare"
product: "Workers"
source: https://developers.cloudflare.com/changelog/post/2026-12-01-temporal-api/
official_url: https://developers.cloudflare.com/changelog/post/2026-12-01-temporal-api/
fetched_at: 2026-12-02T09:20:00+09:00
published_at: 2026-12-01
date_precision: date-only
category: enhancement
---

# Workers で Temporal API が利用可能に

## 公式内容の日本語要約

Workers が日時の新しい JavaScript 標準 Temporal API に対応した。タイムゾーン変換、暦に正しい日付計算、日付のみ・時刻のみの扱いを、Moment.js・Luxon・date-fns などを同梱せずに行える。互換性日付 2026-12-01 以降の Worker では有効になり、それより前の日付では `temporal` 互換性フラグを追加すると使える。

## 判定

スコア6（重要度1・持続性2・実務影響1・既存教材0・十分性2）。記事化。

## 原文確認

- 公式URL: https://developers.cloudflare.com/changelog/post/2026-12-01-temporal-api/
- 公開記事: `src/content/ai-news/cloudflare/workers-temporal-api.md` / 教材化メモ: `src/content/ai-news-notes/cloudflare/workers-temporal-api.mdx`
