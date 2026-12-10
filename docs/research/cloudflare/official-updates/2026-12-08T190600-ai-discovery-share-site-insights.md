---
date: 2026-12-08
title: "Share site and page insights を全サイトへ（2027-01-15 から）"
service: "Cloudflare"
source: https://blog.cloudflare.com/ai-discovery/
fetched_at: 2026-12-10T09:10:00+09:00
published_at: 2026-12-08T19:06:08Z
date_precision: timestamp
category: policy
product: "Agent Readiness"
official_url: https://blog.cloudflare.com/ai-discovery/
---

# 2026-12-08 Cloudflare: サイト・ページのインサイト共有

## 公式内容の日本語要約

OpenAI 等の検索・AI サービスがページを見つけやすくするため、Cloudflare が観測したページのインサイト（存在・読み込み可否・変更有無・関心度）を共有する設定「Share site and page insights」を、全プランの全サイトへ拡大する。新規サイトは 2026-12-08 から対象、既存サイトは 2027-01-15 から送信開始。既定で有効、ドメイン単位で無効化可能。

## できるようになったこと

- 共有するのはアドレス・状態・変更有無・集計された関心度。ページ本文、訪問者の IP・Cookie・アカウントは共有しない
- 無効化: ダッシュボード Agent Readiness → Overview。無効化はクローラーのブロックではない
- WAF・Bot Management・AI Crawl Control の設定は引き続き優先。近く Cloudflare verifier も導入予定

## 影響範囲

- 対象: 全プランの Cloudflare 利用サイト
- 期限: 2027-01-15 までに無効化すれば何も共有されない

教材化メモ: src/content/ai-news-notes/cloudflare/ai-discovery-share-site-insights.mdx

## 原文確認

- 公式見出し: Making sites using Cloudflare easier to find
- 公式URL: https://blog.cloudflare.com/ai-discovery/
- 原文全文は公式ページで確認してください。
