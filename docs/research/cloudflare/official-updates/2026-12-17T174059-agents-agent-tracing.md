---
date: 2026-12-17
title: "Agent tracing: inspect every session, model call, and tool run"
service: "Cloudflare Agents / Workers"
source: https://developers.cloudflare.com/changelog/post/2026-12-17-agent-tracing/
fetched_at: 2026-12-18T09:20:00+09:00
published_at: 2026-12-17T17:40:59Z
date_precision: timestamp
category: release
---

# Agent tracing: inspect every session, model call, and tool run

## 公式内容の日本語要約

エージェントのセッションごとのモデル呼び出し・ツール呼び出し・プロンプト・応答・トークンを1本のトレースで確認。Agents ダッシュボードのセッション再生とウォーターフォール、cf sql query / SQL API で照会。Pi / AI SDK / Flue v3 / 独自ハーネス対応、OTel GenAI 規約で任意送信先へエクスポート。本文は既定で記録（content:false でメタデータのみ）。既存ユーザーは otlp バインディング追加と observability.agents 削除が必要。

## 原文確認

- 公式URL: https://developers.cloudflare.com/changelog/post/2026-12-17-agent-tracing/
- 原文全文は公式ページで確認してください。
- 記事: src/content/ai-news/cloudflare/agents-agent-tracing.md
- 教材化メモ: src/content/ai-news-notes/cloudflare/agents-agent-tracing.mdx
