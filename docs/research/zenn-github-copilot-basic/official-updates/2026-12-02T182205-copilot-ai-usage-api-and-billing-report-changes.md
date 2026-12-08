---
date: 2026-12-02
title: "AI 使用量 API のモデル別トークン内訳、利用レポートの user_id 列追加、請求利用レポート API の 24か月制限"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-02-per-model-token-breakdown-in-the-ai-usage-rest-api
fetched_at: 2026-12-07T09:45:00+09:00
published_at: 2026-12-02T18:22:05Z
date_precision: timestamp
category: policy
---

# 2026-12-02 Copilot の使用量・請求レポート3件

同日に出た使用量・請求データ関連の3件をまとめる。

## 公式内容の日本語要約

**1. AI 使用量 REST API にモデル別トークン内訳（12-02T18:22:05Z）**

AI クレジットの内訳となるトークン数を REST API から取得できるようになった。対象は enterprise（`GET /enterprises/{enterprise}/settings/billing/ai_credit/usage`）、organization（`/organizations/{org}/...`）、user（`/users/{username}/...`）の3エンドポイント。各 usage item に `tokenInput` / `tokenOutput` / `tokenImageInput` / `tokenImageOutput` / `tokenCacheRead` / `tokenCacheWrite` の6項目が、価格・割引の調整前の生の値として入る。既存のフィルター（期間・ユーザー・モデル）がそのまま効き、権限の変更はない。**トークン数の計上は原則 2026-12-01 の利用分から**で、それ以前の期間は `0` が返る。古い期間はビリング設定の AI usage ページからレポートをダウンロードする。

**2. 利用レポートに user_id 列を追加（12-02T16:07:21Z）**

`username` 列を持つ利用レポートに `user_id` 列が隣接して追加された。bot アカウントを含む利用元アカウントの ID が入り、アカウントに紐づかない利用では空になる。削除済みアカウントの利用特定、ユーザー名変更後の追跡、監査ログとの突き合わせに使える。対象は detailed usage report / AI usage report / premium request usage report（REST API 経由のエクスポートを含む）。summarized usage report は変更なし。**`username` より後ろの全列が1つ右へずれる。列の位置でレポートを読んでいるスクリプトやツールは、ヘッダー名で読むよう直す必要がある。** 削除済みアカウントの利用は、空の `username` にまとめられる代わりにアカウントごとの行へ分かれる。行単位で丸めるため、レポートを足し上げた合計が末尾の小数でわずかにずれることがある。

**3. 請求利用レポート API を過去24か月に制限（12-02T16:31:54Z）**

**2027-01-01 から**、Get billing usage report REST API は過去24か月ぶんのデータだけを返す。AI クレジットや premium request の利用レポートエンドポイントと保持期間を揃えるため。対象は全プランのユーザー・organization と、データレジデンシーを含む GitHub Enterprise Cloud の enterprise。**24か月より古い利用データが必要なら、2027-01-01 までにエクスポートする。**

## できるようになったこと

- クレジット消費をモデル別のトークン数で自分のダッシュボードへ取り込める（レポートのダウンロード不要）
- 削除済みアカウントや改名後のユーザーの利用を ID で追える

## 影響範囲

- 対象ユーザー: enterprise owner / billing manager / organization owner、利用量を自動集計している管理者
- 対象プラン: トークン数は Copilot Business / Copilot Enterprise の管理者と Copilot for individuals の個人
- **要対応（既に発効）**: 列位置でレポートをパースしている処理はヘッダー名参照へ変更する
- **期限**: 2027-01-01。24か月より古い請求利用データのエクスポート

## 教材化メモ

記事化しない（週次確認ソースの記録のみ）。3件とも**「レポートは API の一種である」**という視点で束ねられる。CSV の列が1つ増えるだけで、位置依存のパーサーは黙って壊れる。公式も「ヘッダー名で読め」と明記しているが、**この注意は壊れる側が読んでいないと意味がない**。GitHub は 11-23 に「12-01 から入る」と予告しており、**予告 → 発効の2段構えが用意されていたのに、予告を拾っていないと対応できない**構造でもある。保持期間の24か月制限は、**ログ・利用データの保持は提供側の都合で縮む**例で、長期の原価分析を外部システムへ持たせる理由になる。モデル別トークン内訳は、AI クレジットという抽象化された課金単位を実トークンへ戻す経路で、価格改定の影響を自分で試算できるようになる点が実務的に効く。

## 原文確認

- 公式見出し: Per-model token breakdown in the AI usage REST API / Usage reports now include a user ID column / Billing usage report API limited to the past 24 months
- 公式URL:
  - https://github.blog/changelog/2026-12-02-per-model-token-breakdown-in-the-ai-usage-rest-api
  - https://github.blog/changelog/2026-12-02-usage-reports-now-include-a-user-id-column
  - https://github.blog/changelog/2026-12-02-billing-usage-report-api-limited-to-the-past-24-months
- 原文全文は公式ページで確認してください。
