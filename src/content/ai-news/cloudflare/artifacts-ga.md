---
title: "Cloudflare Artifacts が一般提供：Git 互換ストレージを Workers Free でも、リポジトリ単位の短命トークンつき"
tool: "cloudflare"
toolLabel: "Cloudflare"
date: 2026-12-10
sourceUrl: "https://developers.cloudflare.com/changelog/post/2026-12-10-artifacts-ga/"
summary: "Git を話すバージョン管理ストレージ Artifacts が全顧客向けに一般提供になり、Workers Free プランでも使える。ローカル開発、Git イベント購読、shallow fork も加わった。"
description: "Free は1日1,000 operations、ストレージ100MB。Paid は月1万 operations まで込みで、以降は1,000 operations あたり $0.15。リポジトリ数の課金は coming soon。"
impact: "エージェントごと・案件ごとにリポジトリを動的に作る基盤を、小さく試せる。Free の上限は小さいため、本番の見積もりは Paid の単価で行う。"
tags: ["cloudflare", "artifacts", "git", "agents", "ga"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 要約

Cloudflare は 2026-12-10、Artifacts の一般提供を開始しました。Artifacts は Git プロトコルを話すバージョン管理ストレージで、API や Workers バインディングからリポジトリを作成・読み書きできます。今回、Workers Free プランも対象になりました。

## 何が変わったか

| 項目 | Workers Free | Workers Paid |
| --- | --- | --- |
| Operations | 1日1,000 | 月1万まで込み、以降 1,000 あたり $0.15 |
| ストレージ | 合計100MB（1リポジトリ32MBまで） | 1GB まで込み、以降 $0.50/GB-月 |
| リポジトリ数（coming soon） | 最大1,000 | 月10万まで込み、以降 1件 $0.01 |

- **ローカル開発**: リポジトリ作成、HTTPS での Git リポジトリのインポート、トークン発行、clone と push を手元で試せます。`cf.artifacts.repo.pushed`、`cloned`、`fetched` の Git イベント購読も使えます
- **shallow fork**: 1コミット分のファイルだけを空のリポジトリへコピーします。履歴、ブランチ、タグは持ち込みません。テンプレートから案件を始める用途に向きます
- **リポジトリ単位の短命トークン**: 公式 Blog によると、サンドボックスごとに1つのリポジトリだけを許可するトークンを発行する設計で、月に数億個が発行されています
- Blog は、利用が約90日で5倍、4,000万超のリポジトリになったと報告しています（Cloudflare の自社数値）。各リポジトリは Durable Object と SQLite で動き、Git エンジンは Zig から TypeScript に書き換えられました

## 業務インパクト（一般企業向け）

「エージェントやユーザーごとに作業用リポジトリを作る」設計の選択肢が増えます。大きな1つのリポジトリを共有する代わりに、案件・セッションごとに小さなリポジトリを分けると、権限の範囲を狭くできます。

試す際の確認点は次のとおりです。

1. 想定するリポジトリ数と操作回数を、Paid の単価で見積もる（Free の1日1,000 operations は検証向け）
2. 取得・書き込みを API（readFile など）で行うか、`git clone` で行うかを決める
3. データの所在要件がある場合は、名前空間を EU や米国に固定できる点を確認する
4. リポジトリ数の課金は coming soon のため、確定前に最新の料金表を確認する

## 副業・個人活用視点

Workers Free で使えるため、個人でも「AI が生成したコードをプロジェクトごとに保存する」小さなサービスを無料枠で試せます。shallow fork は、テンプレートから案件ごとの雛形を作る受託開発に便利です。

Free のストレージは合計100MB で、画像や大きな依存関係を入れる用途には向きません。公開サービスにする前に、上限に達したときの挙動を確認してください。
