---
date: 2026-12-22
title: "Workers VPC の connect() が TLS に対応"
service: "Cloudflare"
product: "Workers VPC"
official_url: https://developers.cloudflare.com/changelog/post/2026-12-22-tls-connect/
source: https://developers.cloudflare.com/changelog/post/2026-12-22-tls-connect/
fetched_at: 2026-12-23T09:10:00+09:00
published_at: 2026-12-22T17:24:54Z
date_precision: timestamp
category: enhancement
---

# 2026-12-22 Workers VPC の connect() が TLS に対応

## 公式内容の日本語要約

VPC Networks 越しの connect() が TLS（secureTransport: on）に対応。TCP VPC Services でも connect() が使える。ハンドシェイク失敗時は平文に戻らない。VPC Services は独自 CA と mTLS に対応。STARTTLS は非対応。

教材化メモ: src/content/ai-news-notes/cloudflare/workers-vpc-tls-connect.mdx

## 原文確認

- 公式URL: https://developers.cloudflare.com/changelog/post/2026-12-22-tls-connect/
- 原文全文は公式ページで確認してください。
