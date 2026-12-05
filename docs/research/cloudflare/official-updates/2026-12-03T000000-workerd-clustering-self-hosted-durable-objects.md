---
date: 2026-12-03
title: "workerd クラスタリング（実験的）で Workers と Durable Objects を自前インフラにセルフホスト"
service: "Cloudflare Workers"
product: "Workers, Durable Objects"
source: https://developers.cloudflare.com/changelog/post/2026-12-03-workerd-self-hosted-durable-objects/
official_url: https://developers.cloudflare.com/changelog/post/2026-12-03-workerd-self-hosted-durable-objects/
fetched_at: 2026-12-04T09:15:00+09:00
published_date: 2026-12-03
date_precision: date-only
category: enhancement
---

# 2026-12-03 workerd クラスタリング（実験的）

## 公式内容の日本語要約

Workers のオープンソースランタイム **`workerd` が複数台クラスタを組めるようになった（実験的、`--experimental` 必須）。** これまで `workerd` は単一インスタンス・ローカルディスク保存が前提で、主にローカル開発用だった。

複数インスタンスが、**条件付き書き込みに対応したオブジェクトストレージのバケット**（R2 / S3 / GCS）を共有する。各 Durable Object の SQLite をバケットに永続化し、条件付き書き込みでオブジェクトごとにリーダーを1つ決める（合意サービス不要）。どのインスタンスも任意のオブジェクト宛リクエストを受け、リーダーへ転送する。インスタンス停止時は別インスタンスが引き継ぎ、確定済み書き込みは失われない。

`workerd` が `wrangler.json(c)` を直接読み、`npx workerd serve .` で既存プロジェクトを動かせる。Docker イメージ `docker.io/cloudflare/workerd`（amd64 / arm64）も提供。D1 / R2 / Workflows / Cron / Static Assets / Cache API / KV / Queues が実験的に組み込まれた。**ハードなサンドボックスではなく、信頼できる単一アプリ向け**と明記されている。

教材化メモ: src/content/ai-news-notes/cloudflare/workerd-clustering-self-hosted-durable-objects.mdx

## できるようになったこと

- 自前 VPC・Kubernetes・オンプレで Workers / Durable Objects をクラスタ運用
- 状態を持つ AI エージェントを Durable Object（SQLite + alarm）で自前基盤に置く

## 影響範囲

- 対象ユーザー: データ所在地や社内ネットワーク制約で Cloudflare 上に置けない開発者
- 対象プラン: 記載なし（OSS）
- API / UI / 管理者機能: workerd CLI。実験的で本番保証なし

## 原文確認

- 公式見出し: `Workers, Durable Objects - Self-host Workers and Durable Objects with workerd clustering (experimental)`
- 公式URL: https://developers.cloudflare.com/changelog/post/2026-12-03-workerd-self-hosted-durable-objects/
- 原文全文は公式ページで確認してください。
