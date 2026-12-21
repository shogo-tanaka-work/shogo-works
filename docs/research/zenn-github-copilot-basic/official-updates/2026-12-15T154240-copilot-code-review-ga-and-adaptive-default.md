---
date: 2026-12-15
title: "Copilot code review の Max / Adaptive / 各種スキャンが GA、既定の effort が 2027-01-14 に Adaptive へ"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/
fetched_at: 2026-12-21T10:10:00+09:00
published_at: 2026-12-15T15:42:40Z
date_precision: timestamp
category: policy
---

# Copilot code review: Max / Adaptive / スキャン群が GA

## 公式内容の日本語要約

Copilot code review の5機能が GA になった。Adaptive review effort（PR ごとに Lite / Balanced / Max を自動選択）、Max review effort（複数プロバイダのモデルで独立レビューを並走させ結果を統合）、Secret Protection AI Scan、Dependency vulnerabilities、License compliance である。後者3つは既定オフで、組織またはリポジトリ設定から個別に有効化する。

**2027-01-14 に、GitHub 組み込みの既定 effort が Balanced から Adaptive へ変わる。** 適用されるのは、レビュー要求時の指定・前回レビューの effort・個人/リポジトリ/組織/Enterprise 設定のいずれもが effort を決めていない場合に限る。Adaptive は上限設定が許す範囲で Max を選びうるため、Balanced を維持したい場合は明示的に設定する必要がある。

**プレビュー期間中に保存された Max / Adaptive / スキャンの設定が、プレビュー機能をオフにしていた組織でも有効になった。** 該当組織ではレビューが従来より多くの AI クレジットを消費しうる。

費用の目安は1レビューあたり Lite 約 $0.25、Balanced 約 $1.50、Max 約 $10（AI クレジット換算）。

2026-12-15〜12-31（太平洋時間 23:59:59 まで）に実行された Adaptive の自動レビューは 30% 引き。手動レビューと Lite / Balanced / Max は対象外。期間終了後も設定は残り、2027-01-01 以降は通常料金で課金される。

## 影響範囲

- 対象ユーザー: Copilot code review を使う組織・Enterprise の管理者と開発者
- 対象プラン: GitHub.com / GHE.com（GHES は割引対象外）
- API / UI / 管理者機能: 組織・リポジトリの Copilot code review 設定、ruleset

## 教材化メモ

- 残日数（2026-12-21 時点）: 割引終了まで **10日**、既定 effort 変更まで **24日**。
- 「プレビューをオフにしていた組織の設定が有効化された」ため、放置すると請求が増える。即時確認が要る唯一の項目。

## 原文確認

- 公式見出し: Copilot code review: Max, Adaptive, security scans generally available, new 30% off discount
- 公式URL: https://github.blog/changelog/2026-12-15-copilot-code-review-max-adaptive-security-scans-and-holiday-discount/
- 割引規約: https://docs.github.com/en/site-policy/promotional-discount-terms/copilot-code-review-holiday-promotion-2026
- 原文全文は公式ページで確認してください。
