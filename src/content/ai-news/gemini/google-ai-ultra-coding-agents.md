---
title: "Google AI Ultra プランを外部コーディングエージェントで使える：Gemini 4 を OpenCode などから、2027-01-09 までのパイロット"
tool: "gemini"
toolLabel: "Gemini"
date: 2026-12-09
sourceUrl: "https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/"
summary: "Google が、個人の Google AI Ultra 契約者向けに、Amp、fx from Vercel、Hermes Agent、omp、OpenClaw、OpenCode、Pi で Gemini 4 モデルを使えるパイロットを開始した。専用の月間枠が付き、期間は 2027-01-09 まで。"
description: "Ultra プランの接続は推論のみの権限で、Gmail や Drive には触れない。対象は個人の @gmail.com アカウントに限られ、Workspace や Pro プランは対象外。仕事用のコードには Gemini API キーが必要。"
impact: "Antigravity 以外のエージェントで Gemini 4 を試せるが、期限付きで仕事用途は対象外。導入判断は期限と対象アカウントの確認から始める。"
tags: ["gemini", "gemini-4", "coding-agent", "google-ai-ultra", "pilot"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Google は 2026-12-09、Google AI Ultra の個人契約者が、契約を使ったまま外部のコーディングエージェントで Gemini 4 モデルを呼び出せるパイロットを始めました。対象アプリは Amp、fx from Vercel、Hermes Agent、omp、OpenClaw、OpenCode、Pi の7つで、期間は 2027-01-09 までの約30日間です。

Ultra 契約者には、Antigravity・Gemini アプリ・AI Studio の上限とは別の月間枠が付きます。つまり外部ツールで試しても、普段使いの枠は減りません。公式は、毎日の重い開発には Antigravity が引き続き主な使い道で、上限も最も高いと説明しています。

## 何が変わったか

- 接続方法: 対応アプリのモデルプロバイダー設定で「Google AI Ultra plan」を選ぶと、ブラウザが開き、Ultra に紐づく個人 Google アカウントを選んで接続する。切断はアプリ側または Google アカウントから行える
- 使えるモデル: Gemini 4 Neon（深い推論と速い完了）、Gemini 4 Carbon（最も高い推論力）、Gemini 4 Hydrogen（速度と効率）、Gemini 3.5 Flash-Lite（低遅延）
- 権限: 接続は推論のみ。Gmail、Drive、Chat、Gemini アプリの会話、Cloud Billing、API キーへのアクセスは与えない
- 枠を使い切った場合: Gemini API キーをつなげば続けられ、Ultra に含まれる月間 API クレジットも請求できる
- 対象アカウント: 個人の Ultra 契約者と家族プランの管理者（個人の @gmail.com）。家族グループのメンバー、AI Pro / Plus、Workspace、Education、Ultra for Business は対象外
- 提供地域: Google AI Ultra と Gemini API の両方が使える国・地域
- 禁止事項: Antigravity のログインや非公式プラグインを他のアプリで使い回すのは、引き続き Antigravity の規約違反。公式に列挙されたアプリの標準機能からだけ接続する

## 業務インパクト（一般企業向け）

結論から言うと、**会社の業務コードには使えません**。対象は個人の @gmail.com アカウントに限られ、Workspace や Ultra for Business は除外されています。公式も、仕事や商用のコードでは有料の Gemini API キーを使うよう案内しています。

組織として見るべき点は2つです。1つは、社員が個人の Ultra 契約を使って業務リポジトリを外部エージェントに読ませるリスクです。このパイロットは、そうした利用を誘発しかねません。ソースコードを個人アカウント経由のモデルへ送ってよいかは、自社の情報取り扱い規程で決めておく必要があります。

もう1つは、Gemini 4 を業務で評価したい場合の入口です。企業は API キー経由で同じモデルを試せるため、このパイロットを待つ必要はありません。

## 副業・個人活用視点

個人で Ultra を契約しているなら、普段使っている OpenCode や Pi のようなエージェントに Gemini 4 を差し込み、他モデルとの比較ができます。追加費用なしで、Antigravity の枠も減りません。

試すなら期限があるので、早めに次の流れで確認します。

1. 使っているエージェントが対象の7つに入っているか確認する
2. 同じ小さな課題（バグ修正1件など）を、現在のモデルと Gemini 4 Neon で解かせる
3. 月間枠の消費ペースを見て、続けるか API キーに切り替えるかを決める

クライアント案件のコードを扱う場合は、個人プランの接続を使ってよいか、先に契約と守秘義務を確認してください。パイロットは延長や対象拡大の可能性があるものの、現時点では確定していません。
