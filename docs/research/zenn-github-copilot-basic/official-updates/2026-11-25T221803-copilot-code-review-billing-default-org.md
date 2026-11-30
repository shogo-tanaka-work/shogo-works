---
date: 2026-11-25
title: "Copilot code review の課金先の既定が organization へ変わる（2026-12-30）"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-11-25-copilot-code-review-billing-will-default-to-the-organization
fetched_at: 2026-11-30T09:40:00+09:00
published_at: 2026-11-25T22:18:03Z
date_precision: timestamp
category: policy
---

# 2026-11-25 Copilot code review の課金先の既定が organization へ変わる

## 公式内容の日本語要約

Copilot code review の課金先設定が未設定の場合、現在は有償 Copilot ライセンスを持つメンバーの Copilot entitlement へ課金される。**2026-12-30 から、未設定のアカウントはリポジトリを所有する organization へ課金される**ように既定が変わる。

ただし、AI Credits の従量課金（paid usage）が有効でないアカウント、billing lock がかかっているアカウント、課金対象の顧客が存在しないアカウントは、既定が Member 側へ設定される。すでに Member / Organization を明示的に選択している場合は、その選択が維持される。Copilot ライセンスを持たないメンバーに対する設定は変更されない。

2026-12-30 までは、未設定の設定値が `Default (Member)` と表示され、変更予告の注意書きが添えられる。

対象は Copilot Business / Copilot Enterprise の organization・enterprise で、code review の課金先を未設定のまま運用しているところ。

## できるようになったこと

- 機能追加ではなく既定値の変更。organization 課金にすると、レビューの費用をメンバー個人の枠ではなく組織側で負担できる

## 影響範囲

- 対象ユーザー: Copilot Business / Copilot Enterprise の管理者（enterprise 側で管理している場合は enterprise owner）
- 対象プラン: Copilot Business / Copilot Enterprise
- API / UI / 管理者機能: enterprise / organization の Copilot ポリシー設定
- **期限**: 2026-12-30。従来どおりメンバー課金を続けるには、それまでに設定で `Member` を明示的に選択する。organization 課金を選ぶ場合は AI Credits の従量課金が前提で、組織側の支出が増える可能性がある

## 教材化メモ

記事化しない（週次確認ソースの記録のみ）。ただし「既定値の変更は、何もしなければ課金先が変わる」類の告知として、週次サマリーの期限表で残日数を追う。設定を明示しておけば既定変更の影響を受けないという構造は、Cloudflare の互換性日付と同じ考え方で、**「未設定」は「現在の挙動の固定」ではない**という教材に使える。

## 原文確認

- 公式見出し: Copilot code review billing will default to the organization
- 公式URL: https://github.blog/changelog/2026-11-25-copilot-code-review-billing-will-default-to-the-organization
- 原文全文は公式ページで確認してください。
