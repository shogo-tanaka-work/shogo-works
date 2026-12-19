---
date: 2026-12-16
title: "Workers の federated credential bindings（ベータ）"
service: "Cloudflare"
product: "Workers"
source: https://developers.cloudflare.com/changelog/post/2026-12-16-federated-credential-bindings/
official_url: https://developers.cloudflare.com/changelog/post/2026-12-16-federated-credential-bindings/
fetched_at: 2026-12-17T09:15:00+09:00
published_at: 2026-12-16T14:26:45Z
date_precision: timestamp
category: release
---

# 2026-12-16 Workers federated credential bindings

## 公式内容の日本語要約

Cloudflare Workers に `federated_credentials` バインディングがベータで登場した。AWS、Google Cloud、Anthropic、OpenAI への送信リクエストを、長期 API キーを保存せず、OIDC の JWT も交換後の短期トークンも Worker のコードに見せないまま認証できる。Worker は `env.<BINDING>.fetch()` を呼ぶだけで、Cloudflare が署名・交換・キャッシュ・ホスト許可リストの適用を Worker の外で行う。AWS STS や Google Cloud IAM Credentials など認証情報を発行するエンドポイントへの呼び出しはブロックされる。

別の `oidc_tokens` バインディング（他の OIDC 対応プロバイダー向け、`getToken()`）とは発行者 URL が分かれており、クラウド側のロールが `/federated` 発行者だけを信頼すれば、デプロイ権限を持つ人でもトークンを取り出せない。互換日付 2026-12-16 を指定する。

## できるようになったこと

- Anthropic / OpenAI の SDK にカスタム `fetch` としてバインディングを渡して利用
- 設定は `cloudflare.config.ts` または Wrangler の `federated_credentials`

教材化メモ: src/content/ai-news-notes/cloudflare/workers-federated-credential-bindings.mdx

## 原文確認

- 公式見出し: Call AWS, Google Cloud, Anthropic, and OpenAI without extractable tokens using federated credential bindings
- 公式URL: https://developers.cloudflare.com/changelog/post/2026-12-16-federated-credential-bindings/
- 原文全文は公式ページで確認してください。
