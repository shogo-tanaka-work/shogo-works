---
date: 2026-11-30
title: "AI Gateway: リクエストごとのカスタムメタデータが最大10件に"
service: "Cloudflare"
product: "AI Gateway"
source: https://developers.cloudflare.com/changelog/post/2026-11-30-custom-metadata-limit/
official_url: https://developers.cloudflare.com/changelog/post/2026-11-30-custom-metadata-limit/
fetched_at: 2026-12-01T09:15:00+09:00
published_at: 2026-11-30
date_precision: date-only
category: enhancement
---

# 2026-11-30 AI Gateway カスタムメタデータ上限拡大

## 公式内容の日本語要約

AI Gateway が1リクエストあたり最大10件のカスタムメタデータを受け付けるようになった（従来は5件）。ログのフィルタ、支出上限、動的ルーティング条件に使える。`cf.user_id` など AI Gateway 自身が付与するメタデータは上限に数えない（従来は枠を消費し、最後のカスタム項目が押し出されることがあった）。合計サイズは 12 KB までで、超えると末尾から捨てられる。対象プランは記載なし。

## 判定

スコア4（見送り: スコア不足）。

教材化メモ: なし（記事化しないため）。AI Gateway のメタデータ運用の補足にとどまる。

## 原文確認

- 公式URL: https://developers.cloudflare.com/changelog/post/2026-11-30-custom-metadata-limit/
