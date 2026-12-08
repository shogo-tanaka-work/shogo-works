---
date: 2026-12-03
title: "Copilot code review が依存関係の脆弱性とライセンスを検査、コネクタ17サービス追加"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-03-copilot-code-review-dependency-scans
fetched_at: 2026-12-07T09:45:00+09:00
published_at: 2026-12-03T23:47:58Z
date_precision: timestamp
category: enhancement
---

# 2026-12-03 Copilot code review の依存関係スキャンとコネクタ追加

## 公式内容の日本語要約

**1. Copilot code review に依存関係スキャンとライセンス検査（12-03T23:47:58Z）**

Copilot code review が、依存関係を追加・更新する PR に対して2種類の検査を行えるようになった。どちらも **public preview で、既定はオフ**。対象プランは Copilot Pro / Pro+ / Max / Business / Enterprise で、**レビューが消費する AI クレジットが増える**。

- **依存関係の脆弱性**: 追加・更新されたパッケージを、GitHub がレビュー済みの GitHub Advisory Database のアドバイザリと突き合わせる。コメントにはアドバイザリ名・深刻度・修正済みの最初のバージョン（存在する場合）が入る。**low 深刻度は報告しない**
- **ライセンス遵守**: 追加・更新されたパッケージのライセンスを、一般に許容されるオープンソースライセンスの組み込みリストと照合し、外れるものにコメントする。ライセンス情報の無いパッケージは対象外。**この検査は enterprise のライセンスポリシーを使わない**（ポリシーで強制するなら open source license compliance を使う）。ruleset がマージ前に結果を要求するブランチでは実行されない

有効化は organization またはリポジトリの Settings → Copilot → Code review で `Dependency vulnerabilities` / `License compliance` を切り替える。**リポジトリの設定が organization の既定を上書きする**。

**2. コネクタに17サービス追加（12-03T20:05:47Z）**

GitHub 検証済み MCP サーバーである connectors に17サービスが public preview で追加され、既存30超と合わせて使える。追加は Algolia / Attio / Azure DevOps / BrowserStack / ClickHouse / Cypress / Evernote / Fathom / Fireflies / Granola / Klaviyo / Plaid / PlanetScale / Sanity / Semgrep / Todoist / Trello。接続は Copilot アプリの Customize、Copilot CLI の `/mcp` の Connectors タブ、VS Code の Agents window、github.com の Copilot customization ページから行う。**Copilot Business / Enterprise では管理者が Editor preview features ポリシーを有効にする必要があり、enterprise の MCP 許可リストをワイルドカードではなく個別列挙している場合は新しいコネクタを追加する必要がある。** サービス側の要件もある（Azure DevOps は Microsoft Entra ID アカウント、Cypress Cloud は管理者による Cloud MCP integration の有効化）。

## できるようになったこと

- 依存関係の脆弱性とライセンス逸脱を、マージ前の PR コメントとして受け取れる
- Azure DevOps の work item や Cypress Cloud のテスト失敗を同じセッションで扱える

## 影響範囲

- 対象ユーザー: リポジトリ管理者、organization 管理者、PR レビューを Copilot に任せているチーム
- 対象プラン: Copilot Pro / Pro+ / Max / Business / Enterprise
- **コスト**: 依存関係スキャンはレビュー1回あたりの AI クレジット消費を増やす。既定オフなので、有効化は費用の判断を伴う
- 管理者機能: MCP 許可リストを個別列挙している環境は、新コネクタを明示追加しないと使えない

## 教材化メモ

記事化しない（週次確認ソースの記録のみ）。依存関係スキャンは**既存の Dependabot / Dependency review と役割が重なる**ため、「同じ検査を2系統で回して AI クレジットを払う」構図になりやすい。公式も「enterprise のライセンスポリシーは使わない」「ruleset が結果を要求するブランチでは走らない」と書いており、**強制力のある統制は従来機能、気づきの補助が Copilot 側**という住み分けになっている。教材では「エージェントにやらせると便利な検査」と「ゲートとして置くべき検査」を分ける判断軸として使える。コネクタ追加側は、MCP 許可リストをワイルドカードで書いている組織ほど**自動で接続先が増える**点が重要で、前週の Claude Code の managed marketplace 自動更新と同じ形の「利便性の既定が接続経路を広げる」例である。

## 原文確認

- 公式見出し: Copilot code review: Dependency vulnerability and license compliance scans / Connect Azure DevOps, Trello, Cypress, and more to Copilot
- 公式URL:
  - https://github.blog/changelog/2026-12-03-copilot-code-review-dependency-scans
  - https://github.blog/changelog/2026-12-03-connect-azure-devops-trello-cypress-and-more-to-copilot
- 原文全文は公式ページで確認してください。
