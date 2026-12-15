---
date: 2026-12-09
title: "Dify の Human Input 承認が Slack / Teams / Lark へ、入れ子ワークフローのトレースと OpenTelemetry エクスポート（既存版の機能紹介）"
service: "Dify"
source: https://dify.ai/blog/smoother-approvals-clearer-visibility
fetched_at: 2026-12-14T10:50:00+09:00
published_at: 2026-12-09
date_precision: date-only
category: enhancement
---

# 2026-12-09 Dify の承認と可観測性

## 公式内容の日本語要約

**新バージョンの告知ではなく、既にリリース済みの版に入っている機能の紹介記事**（12-09 公開、12-11 更新）。

- **Human Input の承認依頼を Slack / Microsoft Teams / Lark へ送れる**（従来はメールのみ）。承認者は判断に必要な文脈を受け取り、**独立した承認フォームが受信者の本人性を検証する**。Community Edition **1.20.0**
- **入れ子ワークフローのステップ詳細が外部の監視ツールに出るようになった。** デバッグのために Dify へ戻る必要がない。同じ入れ子ワークフローの繰り返し実行は順序付きで表示される。Community Edition **1.19.0** / Enterprise Edition **v3.14.0**
- **OpenTelemetry で任意の標準的な可観測性ツールへトレースをエクスポートできる。** Langfuse 連携も v4 対応に更新され、ダッシュボードの作り直しは不要。Community Edition **1.20.0** / Enterprise Edition **v3.14.0**

提供範囲: Dify Cloud は入れ子ワークフローのトレースと OpenTelemetry / Langfuse v4。セルフホストは Community / Enterprise の各該当版。**承認機能は Community Edition のみ記載。**

## 影響範囲

- 対象ユーザー: Dify で human-in-the-loop や可観測性を設計している利用者
- 対象プラン: Cloud / Community / Enterprise で提供範囲が異なる
- API / UI / 管理者機能: OpenTelemetry エクスポート、Human Input

## 教材化メモ

- **AIニュース記事化はしない（判定 D）。** 既存版の機能紹介であり、窓内に新しく提供されたものではない。
- **「承認依頼をチャットへ送る」設計は、前週の Cursor の Cloud Agents のスレッド内承認と同じ形である。** 共有面で承認を取ると速いが、**誰が承認したかの本人性**が課題になる。Dify が「独立した承認フォームが受信者の本人性を検証する」と明記しているのはそこへの答えで、Cursor が「スレッド内の適切な相手へ尋ね、操舵している人として動く」と書いたのと同じ論点を別の実装で解いている。human-in-the-loop の回で2社を並べて説明できる。
- **OpenTelemetry への対応は、今週 Claude Code（2.1.345 / 2.1.346 で span の拡充）と n8n（3.6.0 の `OTEL_TRACES_SAMPLER`）でも進んでいる。** エージェントの可観測性が OTel へ寄っており、3ツールを同じダッシュボードで見る構成が現実的になりつつある。

## 原文確認

- 公式見出し: Smoother Approvals, Clearer Visibility: What's New in Dify
- 公式URL: https://dify.ai/blog/smoother-approvals-clearer-visibility
