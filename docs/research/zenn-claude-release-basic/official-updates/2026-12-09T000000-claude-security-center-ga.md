---
date: 2026-12-09
title: "Security Center が一般提供（Claude Enterprise）"
service: "Claude"
source: https://claude.com/changelog/security-center-is-generally-available
fetched_at: 2026-12-10T09:10:00+09:00
published_at: 2026-12-09T00:00:00Z
date_precision: date-only
---

# 2026-12-09 Claude Security Center GA

## 公式内容の日本語要約

Claude Enterprise の Security Center（Organization settings > Security posture）が 2026-11-05 のベータから一般提供になった。チャット・Cowork・Claude Code のセキュリティ設定を 1 ページで確認でき、各コントロールの現在値、推奨値、合否、変更先を示す。

## できるようになったこと

- 管理画面外（MDM、プロキシ等）の設定は attestation で状態を記録
- PDF レポートのダウンロード、Compliance API での取得
- 閲覧は表示のみ。設定は変更しない。認証・法令準拠の保証ではない
- 閲覧者: Owner、Primary Owner、Security posture 権限を持つカスタムロール。HIPAA-ready 組織は既定オフ

## 影響範囲

- 対象プラン: Enterprise

教材化メモ: src/content/ai-news-notes/claude/claude-security-center-ga.mdx

## 原文確認

- 公式URL: https://claude.com/changelog/security-center-is-generally-available、https://support.claude.com/en/articles/18246629-review-your-organization-s-security-posture-with-the-security-center
- 原文全文は公式ページで確認してください。
