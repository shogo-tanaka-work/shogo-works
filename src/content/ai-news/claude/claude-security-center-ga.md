---
title: "Claude Enterprise の Security Center が一般提供：チャット・Cowork・Claude Code の設定を1画面で点検"
tool: "claude"
toolLabel: "Claude"
date: 2026-12-09
sourceUrl: "https://claude.com/changelog/security-center-is-generally-available"
summary: "Claude Enterprise の Security Center が、2026-11-05 のベータを経て一般提供になった。チャット、Cowork、Claude Code のセキュリティ設定を現在値と推奨値で比べ、変更場所まで示す。"
description: "表示専用で、設定は変更しない。MDM やプロキシなど管理画面外の設定は attestation（自己申告）で記録でき、PDF レポートと Compliance API での取得にも対応する。"
impact: "管理者が設定を1つずつ巡回しなくても、推奨値との差を確認できる。監査対応の下書きに使えるが、認証や法令準拠の保証ではない。"
tags: ["claude", "enterprise", "security", "admin", "ga"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Anthropic は 2026-12-09、Claude Enterprise の Security Center の一般提供を開始しました。2026-11-05 にベータとして公開された機能で、組織設定の「Security posture」ページから開きます。

チャット、Cowork、Claude Code の3領域について、各コントロールの**現在値、推奨値（ある場合）、合否、変更できる場所**を1ページにまとめます。公式は、Anthropic の構成のベストプラクティスに基づく案内であり、認証や法令順守の保証ではないと明記しています。

## 何が変わったか

- 対象プラン: Claude Enterprise
- 閲覧できる人: Owner、Primary Owner、カスタムロールで Security posture 権限を持つメンバー。HIPAA-ready 組織は既定でオフで、カスタムロールへの権限付与もできない場合がある
- 判定の種類: Passed（推奨と一致）、Failed（不一致。理由と変更先を表示）、Not attested（人の確認が必要）、Shown for information（参考表示）
- 管理画面の外にある設定（MDM、ネットワークプロキシ、Claude Code の managed settings）: 自動では読めないため、attestation で状態を記録し、リスクの受容や問題の指摘もできる。誰がいつ記録したかも残る
- 追加機能: 結果の推移、新規・最近変更されたコントロールの表示、メンバーの利用状況、カスタムロールごとのコネクタ・機能の許可範囲
- 出力: PDF レポートのダウンロード（自動確認と Owner 確認を区別して記載）。Compliance API を有効にした組織は、結果をプログラムで取得できる
- 設定は変更しない。各設定は従来のページで変更する

## 業務インパクト（一般企業向け）

Claude Enterprise の管理者にとっての価値は、**棚卸しの手間が減る**ことです。これまでは、チャット、Cowork、Claude Code の設定を別々の画面や管理ツールで確認し、どこが推奨とずれているかを自分で比べる必要がありました。

使い始めは次の順が安全です。

1. Owner が Organization settings > Security posture を開き、Failed の項目を洗い出す
2. 管理画面外の設定（MDM、プロキシ）は、担当者が attestation で現状を記録する
3. PDF を、社内のセキュリティレビューや監査の準備資料の1つとして保管する

注意点は、レポートが**認証ではない**ことです。「Passed」でも法令や社内規程への適合を意味しません。監査では、自動確認された項目と Owner が手で確認した項目が区別されている点を、そのまま説明材料にしてください。

## 副業・個人活用視点

Enterprise 契約の機能なので、個人利用者が直接使う場面は少なめです。ただし、企業向けの AI 導入支援やセキュリティ診断を請け負う場合は、チェックリストの設計例として参考になります。「現在値・推奨値・変更先・自己申告の記録」という構成は、自分の診断資料にも流用できます。

Claude Enterprise を使っているクライアントを支援するなら、導入時に Security posture の画面を一緒に確認する工程を入れる提案ができます。対象は Enterprise のみで、Team や個人プランでは使えない点は先に伝えてください。
