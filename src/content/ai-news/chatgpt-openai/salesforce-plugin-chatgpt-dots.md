---
title: "OpenAI と Salesforce が提携拡大 — 強化版 Salesforce プラグインが ChatGPT でベータ、dots に Salesforce の仕事を任せられる"
tool: "chatgpt-openai"
toolLabel: "ChatGPT / OpenAI"
date: 2026-12-02
sourceUrl: "https://openai.com/index/expanding-our-salesforce-partnership"
summary: "OpenAI は2026-12-02、Salesforce との提携拡大を発表した。強化版 Salesforce プラグインが ChatGPT でベータ提供となり、Sales Cloud の新スキルに加えて Marketing Cloud と Revenue Cloud のワークフローが使える。dots に継続的な作業を任せることもできる。Salesforce は ChatGPT Enterprise と Codex を全開発者・ナレッジワーカーに展開し、Slack Voice は GPT-Live モデルで動く。"
description: "強化版 Salesforce プラグインが ChatGPT でベータ。管理者は Admin Console で可否と書き込み操作を制御できる。"
impact: "ChatGPT Business / Enterprise の管理者は、プラグインの公開可否と書き込み操作の許可を Admin Console で決められる。権限は Salesforce 側の設定が適用されるため、既存の権限設計の見直しが前提になる。"
tags: ["chatgpt", "salesforce", "プラグイン", "dots", "管理者"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

OpenAI は2026-12-02、Salesforce との提携拡大を発表しました。中心は **強化版の Salesforce プラグイン**で、**ChatGPT でベータ提供**されます。従来の Sales Cloud に新しいスキルが加わり、**Marketing Cloud と Revenue Cloud のワークフロー**も使えるようになります。

使い方は3領域です。営業では、パイプラインのリスク確認、商談準備、フォローアップの下書き、商談更新の準備ができます。マーケティングでは、対象を絞ったキャンペーンの準備と効果の評価、改善点の洗い出しです。収益運用では、Revenue Cloud の製品・価格データを使った見積の作成や修正を行い、**Salesforce の承認プロセスへ回せます**。

もう1つの軸は **dots との連携**です。ChatGPT や Slack（共有チャンネルを含む）で dots に仕事を割り当て、Salesforce の顧客情報を使った資料準備や、状況変化の追跡を任せられます。公式は、判断の責任は人に残ると説明しています。

提携の周辺として、Salesforce は **ChatGPT Enterprise と Codex を全開発者・ナレッジワーカーに提供**します。Slack Voice は OpenAI の GPT-Live モデルで動く予定で、Salesforce は OpenAI の Daybreak プログラムにパートナー兼顧客として参加します。ChatGPT Ads の成果計測に Salesforce Data 360 を使えることも発表されました。

## 何が変わったか

- **強化版 Salesforce プラグイン**が ChatGPT でベータ提供
- **Marketing Cloud** と **Revenue Cloud** のワークフロー、Sales Cloud の新スキルを追加
- **dots** に Salesforce の顧客情報を使った継続作業を任せられる（ChatGPT、Slack）
- **Tableau プラグイン**は現在利用可能。新機能は今後追加
- **Salesforce が ChatGPT Enterprise と Codex を全社展開**
- Slack Voice は GPT-Live で動作、GovSlack への OpenAI モデル提供は Bedrock の政府向け対応後を予定
- Salesforce が Daybreak プログラムに参加
- 利用可否はプランとワークスペース設定に依存

## 業務インパクト（一般企業向け）

**Salesforce を使う営業・マーケ・収益運用の現場では、画面を行き来せず ChatGPT から作業を進められる選択肢が増えます。** データを移したり業務プロセスを置き換えたりせず、既存の Salesforce を使い続けられると公式は説明しています。

**管理者向けの統制は公式に明記されています。** ChatGPT のワークスペース管理者は、プラグインへのアクセスと**書き込み操作を有効にするか**を制御できます。Salesforce 側では接続アカウントの権限、業務ルール、必要な承認が適用され、ユーザーは提案されたレコード更新を画面で確認して承認します。ChatGPT Business / Enterprise の管理者は Admin Console の Plugins から、チームに公開できます。

**導入前に確認したいのは、Salesforce 側の権限設計です。** プラグインは接続アカウントの権限で動くため、権限が広すぎるアカウントでつなぐと、ChatGPT 経由でも同じ範囲に届きます。まず読み取りだけで始め、書き込みは見積など限定した用途に絞る進め方が現実的です。

**ベータである点にも留意が必要です。** 提供範囲と機能はプランと設定で変わり、本番運用の前に小規模な検証が要ります。

## 副業・個人活用視点

**個人で直接使える場面は限られます。** 対象は Salesforce を使う組織の Business / Enterprise が中心で、個人が手元で試せるものではありません。

**Salesforce 周辺の導入支援や運用改善の案件を扱う人には、提案材料になります。** 権限の見直し、書き込み操作の承認フロー設計、dots に任せる範囲の線引きは、顧客が必ず悩む論点です。

**学習用途としては、「既存システムの権限を引き継いで AI が動く」設計の実例として読めます。** 公式がアクセス制御と承認画面を前面に出している点は、他のプラグイン設計を考える参考になります。
