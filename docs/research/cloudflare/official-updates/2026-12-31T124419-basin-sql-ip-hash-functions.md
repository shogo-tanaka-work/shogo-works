---
date: 2026-12-31
title: "Basin SQL に IP アドレス関数と XXH3 ハッシュ関数が追加"
service: "Cloudflare"
product: "Basin SQL, Basin"
official_url: https://developers.cloudflare.com/changelog/post/2026-12-31-ip-address-and-hash-functions/
source: https://developers.cloudflare.com/changelog/post/2026-12-31-ip-address-and-hash-functions/
fetched_at: 2027-01-01T09:15:00+09:00
published_at: 2026-12-31T12:44:19Z
date_precision: timestamp
category: enhancement
---

# 2026-12-31 Basin SQL に IP アドレス関数と XXH3 ハッシュ関数が追加

## 公式内容の日本語要約

Basin SQL が IP アドレスと XXH3 ハッシュ用の関数に対応した。リクエストログなどのネットワークデータを、複雑で壊れやすいパース処理なしで絞り込み・集計できる。追加関数に `ip_in_cidr`（CIDR 範囲に含まれるか）、`ip_is_private`（プライベートアドレスか）などがある。

## 影響範囲

- 対象ユーザー: Basin SQL でログ分析をする開発者
- AI・MCP・エージェントとの関連は changelog 上に記載なし

## 記事化判断

選別スコアは低い（AI 関連性 0、業務インパクト小、汎用性が限定的）ため見送り。

## 原文確認

- changelog 個別ポスト（RSS 経由で確認）
