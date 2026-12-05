---
date: 2026-12-04
title: "AI Gateway policies"
service: "Cloudflare"
source: https://developers.cloudflare.com/changelog/post/2026-12-04-policies/
fetched_at: 2026-12-05T09:15:00+09:00
published_at: 2026-12-04
date_precision: date-only
category: enhancement
---

# AI Gateway policies

## 公式内容の日本語要約

Cloudflare Access の検証済みID（メール・IdPグループ）またはカスタムメタデータを条件に、AI Gateway でモデル・プロバイダーの利用可否と支出上限を制御できる。チームやメールドメインの共有月次予算、個人単位の上限、IdPグループへの高額モデルのブロックまたは許可リスト指定が可能。上限は UTC 基準で時間・日・週・月ごとにリセット。ダッシュボードの Test policies で事前確認できる。従来の spend limits は非推奨になり、既存ルールは動作を続ける（Migrate from spend limits を参照）。

## 原文確認

- 公式URL: https://developers.cloudflare.com/changelog/post/2026-12-04-policies/
- 教材化メモ: src/content/ai-news-notes/cloudflare/ai-gateway-policies.mdx
- 原文全文は公式ページで確認してください。
