---
date: 2026-11-30
title: "Claude projects が Team / Enterprise で beta 開始（1会話で並列スレッドを走らせる新版）"
service: "Claude"
source: https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise
fetched_at: 2026-12-01T09:15:00+09:00
published_at: 2026-11-30
date_precision: date-only
category: release
---

# 2026-11-30 Claude projects（新版）が Team / Enterprise で beta

## 公式内容の日本語要約

再設計された projects が Team / Enterprise プランで beta になった。各プロジェクトに「コーディネーター」と呼ばれるメイン会話があり、依頼を投げるとスレッドに振り分けて並列実行する。スレッドはプロジェクトの指示を引き継ぎ、クラウドスレッドはメモリも使うため、PC を閉じても動き続ける。従来の projects は「classic projects」として併存し、アップグレードは任意（作成者のみ、元は archive される）。

管理者側: 設定は Organization settings > Projects の「Project coordinator」。Team は対象組織で 2026-12-09 から既定で有効化が始まり、止めるには「Keep disabled」を選ぶ。Enterprise は Owner が有効化するまで無効。HIPAA 構成、ZDR（Claude Code 含む）、CMEK、一部の custom data retention、Bedrock 等のサードパーティ経由の組織では使えない。前提として「Chat and Cowork unified」（Team は 12-01 に既定で有効化）と Claude Code cloud sessions が必要。課金は作成元（Chat タブ＝Cowork、Code タブ＝Claude Code）に従い、価格は不変だがプラン上限の消費は速い。データエクスポートは未対応。

## できるようになったこと

- 1会話から複数スレッドを並列実行、進捗と要対応を一覧
- Web / デスクトップ / モバイルから操作
- Enterprise はプロジェクトタグ（beta、コストコード等）

## 影響範囲

- 対象: Team / Enterprise（Pro / Max / Ultra は段階展開）
- 期限: Team の既定有効化 2026-12-09

教材化メモ: src/content/ai-news-notes/claude/projects-team-enterprise-beta.mdx

## 原文確認

- 公式URL: https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise
- https://support.claude.com/en/articles/12138966-release-notes （2026-11-30）
- https://support.claude.com/en/articles/18672918-turn-on-the-new-version-of-projects-for-your-team-or-enterprise-organization
- 原文全文は公式ページで確認してください。
