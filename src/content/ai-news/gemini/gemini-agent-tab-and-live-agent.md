---
title: "Gemini に Agent タブと進化した Gemini Live：予定・メール・買い物・電話を任せる、米加豪韓で無料開始"
tool: "gemini"
toolLabel: "Gemini / Google Workspace"
date: 2026-12-14
sourceUrl: "https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/"
summary: "Google は Gemini アプリに新しい Gemini agent（Agent タブ）を追加し、Gemini Live も並列実行と通話後の作業継続に対応させた。agent は米国・カナダ・オーストラリア・韓国から、Live の更新は Android / iOS で世界展開される。"
description: "agent は Gmail・Calendar・Drive などと連携し、メール下書き、予定整理、価格比較、店舗への電話までを1本の会話で扱う。Live は Gemini 4 Live モデルで70以上の言語に対応する。"
impact: "Google Workspace を使う組織は、従業員の個人アカウントで Gemini が業務メールや予定に触れる可能性を前提に、利用ルールと連携アプリの範囲を決めておく必要がある。"
tags: ["gemini", "gemini-agent", "gemini-live", "agent", "google-workspace"]
status: "candidate"
relatedKnowledge:
  - "/knowledge/ai-tools/gemini/overview"
  - "/knowledge/ai-tools/gemini/workspace-features"
draft: false
---

## 要約

Google は 2026-12-14、Gemini アプリの新しい Gemini agent と、Gemini Live の大型更新を同日に発表しました。agent は「Agent」タブで予定・メール・買い物・電話などの用事を1本の継続した会話として扱い、Live は話しながら複数の依頼を並列で進められるようになりました。いずれも無料で提供されます。

## 何が変わったか

**Gemini agent（米国・カナダ・オーストラリア・韓国、今日から順次）**

- **継続した会話**: 質問、進行中の計画、バックグラウンドの用事が Agent タブの1つのスレッドに並びます。個別のチャットも従来どおり使えます
- **能動的な通知**: 朝に予定の衝突や受信箱の要点をまとめ、請求書の未払い、二重予約、返信が必要なメールなどを必要なときだけ知らせます
- **できる作業**: Calendar への予定登録、Gmail の返信下書き、Web での価格比較、店舗への電話での見積もり・在庫確認。Google Password Manager 経由のログインと Google Pay での購入にも対応します（購入の UCP 対応は順次）
- **安全面**: 進捗は Activity で確認でき、送信や購入は音声または1タップで承認します。Web 作業は Google Cloud の隔離された仮想マシン上で実行されます
- **近日**: Android で Google Messages との連携（beta）

**Gemini Live（Android / iOS、グローバル、70以上の言語）**

- 話しながら複数の依頼を並列に処理し、途中で変更もできます
- カメラや画面共有で見せた内容を、Sheets の棚卸しや Docs の比較表にまとめます
- 通話を切ったりスマホをロックしたりしても作業を続け、完了時に通知します。Memory がオンなら、戻ったときに続きから話せます
- メール送信、共有ドキュメントの編集、招待の更新の前には許可を求めます

## 業務インパクト（一般企業向け）

最大の論点は、**従業員の Gemini が業務データに触れる範囲**です。公式の説明は個人向けアプリを中心にしており、Workspace 管理者がこの機能をどう制御できるかは、今回の発表では触れられていません。

1. 管理者は、Gemini の連携アプリ（Gmail・Calendar・Drive など）の設定が自社ポリシーに合っているか確認する
2. Live や agent が「通話後も作業を続ける」ため、承認を求める操作の範囲と、Activity で履歴を追えるかを検証環境で確認する
3. 電話発信・購入のような社外への実行を伴う機能は、利用してよい場面を先に決めておく
4. 日本は今回の agent の提供国に入っていません。社内での検証は、対象国でのアカウントがない限り Live 側から始めることになります

## 副業・個人活用視点

Live のカメラ共有から Sheets へ棚卸しする使い方は、在庫管理や撮影機材の整理など、個人事業の雑務にそのまま使えます。Agent タブは日本から使えるまで時間がありそうですが、Live は70以上の言語で提供されるため、日本語での音声タスク依頼から試せます。顧客の連絡先やメールを扱う場合は、連携アプリを必要最小限にしておくと安全です。

## 関連リンク

- Meet the new Gemini agent（公式）: https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/
- The biggest upgrade to Gemini Live yet（公式）: https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/
