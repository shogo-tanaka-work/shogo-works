---
date: 2026-12-03
title: "Stream のイベントを Queues event subscriptions で受信"
service: "Cloudflare Stream"
product: "Stream, Queues"
source: https://developers.cloudflare.com/changelog/post/2026-12-03-event-subscriptions/
official_url: https://developers.cloudflare.com/changelog/post/2026-12-03-event-subscriptions/
fetched_at: 2026-12-04T09:15:00+09:00
published_date: 2026-12-03
date_precision: date-only
category: enhancement
---

# 2026-12-03 Stream × Queues event subscriptions

## 公式内容の日本語要約

Stream の14種類のイベント（動画 ready / updated / errored、ライブ入力 connected / disconnected / errored、字幕・ダウンロードの作成・更新・完了・削除）を、Queues の event subscriptions 経由でキューに受け取れるようになった。Worker または HTTP pull consumer で処理する。固定イベントを1URLへ送る webhook と違い、イベントを選び複数宛先へ振り分けられる。`wrangler queues subscription create <QUEUE> --source stream --events ...` で作成する。

AI・エージェント・MCP に関わらない動画配信機能のため、記事化はスコア不足。

教材化メモ: Stream は AI 文脈外のため記事化せず、メモなし。

## 原文確認

- 公式URL: https://developers.cloudflare.com/changelog/post/2026-12-03-event-subscriptions/
- 原文全文は公式ページで確認してください。
