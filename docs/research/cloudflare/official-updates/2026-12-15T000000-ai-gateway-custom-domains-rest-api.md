---
date: 2026-12-15
title: "AI Gateway のカスタムドメインで REST API が使える"
service: "Cloudflare"
product: "AI Gateway"
source: https://developers.cloudflare.com/changelog/post/2026-12-15-custom-domains-rest-api/
official_url: https://developers.cloudflare.com/changelog/post/2026-12-15-custom-domains-rest-api/
fetched_at: 2026-12-16T09:10:00+09:00
published_at: 2026-12-15
date_precision: date-only
category: enhancement
---

# 2026-12-15 AI Gateway custom domains REST API

## 公式内容の日本語要約

AI Gateway のカスタムドメイン（例: `ai.example.com`）から REST API を呼べるようになった。従来はプロバイダー固有ルートと OpenAI 互換の `/compat` のみだった。追加されたのは `POST /run`、`/v1/chat/completions`、`/v1/responses`、`/v1/messages`。ホスト名でアカウントとゲートウェイが決まるため、URL のアカウントID や `cf-aig-gateway-id` ヘッダーは不要。Cloudflare Access と組み合わせ、IdP で保護した自社ブランドの単一エンドポイントを作れる。

## 影響範囲

- 対象: AI Gateway 利用者

教材化メモ: スコア5のため記事化せず。

## 原文確認

- 公式URL: https://developers.cloudflare.com/changelog/post/2026-12-15-custom-domains-rest-api/
- 原文全文は公式ページで確認してください。
