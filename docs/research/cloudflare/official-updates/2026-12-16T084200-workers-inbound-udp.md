---
date: 2026-12-16
title: "Workers の Inbound UDP（公開ベータ）"
service: "Cloudflare"
product: "Spectrum, Workers"
source: https://developers.cloudflare.com/changelog/post/2026-12-16-inbound-udp/
official_url: https://developers.cloudflare.com/changelog/post/2026-12-16-inbound-udp/
fetched_at: 2026-12-17T09:15:00+09:00
published_at: 2026-12-16T08:52:00Z
date_precision: timestamp
category: release
---

# 2026-12-16 Workers Inbound UDP

## 公式内容の日本語要約

Spectrum の UDP アプリケーションのオリジンとして Worker を使えるようになった（公開ベータ）。クライアントの IP とソースポートごとに1つの UDP フローにまとめ、Worker の `connect()` ハンドラーが1フローにつき1回呼ばれる。パケットは Durable Object へルーティングでき、ゲームルームやテレメトリ収集に使える。互換日付 2026-12-16 以降は既定で有効。Pro / Business ゾーンは UDP・TCP 各1アプリ（各1ポート）、Enterprise は Spectrum Enterprise アドオンが必要。

## 教材化メモ

AI／エージェント文脈から遠く、読者への影響が限定的（スコア5）。記事化しない。

## 原文確認

- 公式URL: https://developers.cloudflare.com/changelog/post/2026-12-16-inbound-udp/
- 原文全文は公式ページで確認してください。
