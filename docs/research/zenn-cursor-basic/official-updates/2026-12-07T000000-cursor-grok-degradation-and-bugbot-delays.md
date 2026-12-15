---
date: 2026-12-07
title: "Cursor で Grok モデルの性能低下と Bugbot レビューの遅延・未完了（12-07）"
service: "Cursor"
source: https://status.cursor.com/
fetched_at: 2026-12-14T10:25:00+09:00
published_at: 2026-12-07
date_precision: date-only
category: incident
---

# 2026-12-07 Cursor の incident

## 公式内容の日本語要約

公式ステータスページの日次履歴で、**2026-12-07 に2件の incident** が記録されている。

- **Degraded performance affecting Grok models**（Grok モデルの性能低下）
- **Bugbot reviews delayed or not completing**（Bugbot のレビューが遅延、または完了しない）

12-08 から 12-13 は Operational。ページ上部の表示は **2026-12-13 19:29 EST 更新で「No active incidents」**。

**窓内に changelog / blog の新規ポストは無い。** `cursor.com/changelog` の最新は `multiplayer-slack`（ページ上は December 7, 2026 表示）で、これは**前週の週次チェックで published_at 2026-12-06 として記録済み**（`2026-12-06T120000-cursor-multiplayer-cloud-agents.md`）。日付表記が date-only のため前週と今週で1日ずれて見えるが、同一ポストである。`cursor.com/blog` の最新は 2026-11-13（セキュリティインシデントの続報）で窓より前。

## 影響範囲

- 対象ユーザー: Cursor で Grok 系モデルを使っている利用者、Bugbot を PR レビューに組み込んでいるチーム
- 対象プラン: 全プラン想定（公式に区別の記載なし）
- API / UI / 管理者機能: モデル推論、Bugbot

## 教材化メモ

- **短時間 incident のため記事化はしない。** ただし Bugbot を CI 的に PR レビューへ組み込んでいる場合、「レビューが完了しない」は人間側のマージ判断を止める。エージェントをレビューのゲートに置く構成は、ベンダー側の incident がそのまま開発のブロッカーになる。前週の Claude Code / Codex の「止められるフックはゲートである」話の裏側で、**ゲートが落ちたときに通すのか止めるのかを決めておく必要がある**という論点になる。
- **Grok 系の性能低下は Cursor のステータス履歴に頻出している**（9〜12月で複数回）。特定ベンダーのモデルへ依存した構成のリスクとして、履歴そのものが根拠になる。

## 原文確認

- 公式見出し: Degraded performance affecting Grok models / Bugbot reviews delayed or not completing
- 公式URL: https://status.cursor.com/
