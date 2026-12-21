---
date: 2026-12-17
title: "Dify Cloud v1.21.0: リアルタイム共同編集、External Agents（A2A 1.0）公開ベータ、カスタムプラグインのアップロード"
service: "Dify"
source: https://dify.ai/blog/dify-cloud-1-21-0
fetched_at: 2026-12-21T10:50:00+09:00
published_at: 2026-12-17T12:00:00Z
date_precision: timestamp
category: release
---

# Dify Cloud v1.21.0（2026-12-17）

## 公式内容の日本語要約

Dify Cloud v1.21.0 として、Collaboration と External Agents を中心に公開された。

- **External Agents（公開ベータ）**: A2A 1.0（Agent2Agent）準拠のエージェントを A2A Agent Card URL の貼り付けで接続し、Dify のノードと並べてワークフローへ組み込める。Overview ページから接続検証とテスト実行ができ、出力に応じた後続の分岐、タイムアウトとフォールバック経路を設定する。**A2A Traceability v1 による Tracing を有効にすると、外部エージェント内部のツール実行手順を Dify 側で確認でき**、Monitoring で本番呼び出し数・レイテンシ・報告トークン使用量を追える。
- **Collaboration（Professional / Team プラン）**: ワークフローのキャンバスをリアルタイムで共同編集する。カーソルと編集の同時表示、ノードへのピン留めコメントと @メンション（メール通知）、コメントスレッドの Resolve と状態フィルタ。
- そのほか **カスタムプラグインのアップロード**、ログのエクスポート、各プランの上限引き上げ。

**GitHub Releases（`langgenius/dify`）には窓内の新規リリースが無い**。最新は 2026-12-11 の v1.21.0 で、前週に記録済みである。今週の更新は Cloud 側の提供開始とブログ公開にあたる。

同日に「Dify External Agents Quick Start Guide」（12-17）も公開された。接続からワークフロー組み込み、Monitoring 確認までの手順。

## 影響範囲

- 対象ユーザー: Dify Cloud の Professional / Team プラン利用者、外部エージェントを持つ組織
- 対象プラン: Dify Cloud（Collaboration は Professional / Team）
- API / UI / 管理者機能: External agents 画面、ワークフローキャンバス、プラグインのアップロード

## 教材化メモ

- **前週に記録した Dify Cloud のモデルプラグイン改ざんインシデント（影響期間 2026-12-08〜12-10 UTC）から1週間で、Cloud にカスタムプラグインのアップロードが追加された。** 公式アドバイザリは Marketplace と GitHub 上のソースは影響を受けないと明記しており、今回の追加との関係は公式には言及されていない。**根本原因の post-mortem は本サマリー作成時点で未公開。**
- A2A 1.0 対応は、MCP に続く「エージェント間の相互接続」の層。Dify 自身が 1.21.0 で MCP サーバーにもなっているため、入口と出口の両方を持つ構成になった。

## 原文確認

- 公式URL: https://dify.ai/blog/dify-cloud-1-21-0
- 公式URL: https://dify.ai/blog/dify-collaboration
- 公式URL: https://dify.ai/blog/dify-external-agents-a2a-quick-start
- 原文全文は公式ページで確認してください。
