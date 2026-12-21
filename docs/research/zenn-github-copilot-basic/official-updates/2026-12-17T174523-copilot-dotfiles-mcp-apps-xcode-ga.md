---
date: 2026-12-17
title: "Copilot のクラウドセッションが dotfiles を読む、MCP Apps 公開プレビュー、Xcode で GA"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-17-sync-your-copilot-customizations-to-the-cloud-with-dotfiles/
fetched_at: 2026-12-21T10:10:00+09:00
published_at: 2026-12-17T17:45:23Z
date_precision: timestamp
category: release
---

# カスタマイズと接続面の拡張

## 公式内容の日本語要約

**dotfiles による個人カスタマイズの同期（12-17）**。個人のスキル・カスタムエージェント・カスタム指示を dotfiles リポジトリへ push すると、クライアントを問わずクラウドセッションへ引き継がれる。これまで `~/.copilot` の内容はローカル限定で、リポジトリ側に定義したスキル・エージェントはそのリポジトリ限定かつ個人のものではなかった。Copilot in the cloud 設定で dotfiles リポジトリを選び「Sync your customizations to the cloud」を有効化する。Codespaces の dotfiles と同じリポジトリの `.copilot` ディレクトリを読む。github.com と GitHub Enterprise Cloud で利用可能、GHES は 3.25 で対応予定。

**MCP Apps（12-16、公開プレビュー）**。接続済み MCP サーバーのツールが MCP App を返すと、会話内で対話的に操作できる。例として Datadog MCP サーバーのレイテンシチャート、Excalidraw MCP サーバーのアーキテクチャ図。セッションのサイドパネルで開いたままにもできる。対話ビューを持たないツールは従来どおり動作する。

**Xcode で GA（12-16 告知 / 12-17 掲載）**。Xcode 27.3 で、ベータ版を入れずに Xcode 組み込みのコーディングアシスタントから Copilot を使える。Xcode > Settings > Intelligence で設定し、全 Copilot プランが対象。既存の GitHub Copilot for Xcode 拡張も別の選択肢として残る。

## 影響範囲

- 対象ユーザー: クラウドセッション利用者、MCP サーバーを接続している利用者、Apple プラットフォーム開発者
- 対象プラン: 全 Copilot プラン
- API / UI / 管理者機能: Copilot in the cloud 設定、Customize ページ

## 教材化メモ

- dotfiles 同期は「個人の harness をクラウドへ持ち出す」経路。どこまでを個人設定にし、どこからをリポジトリ・組織設定にするかの線引きが変わる。
- MCP Apps はツールの戻り値が UI を伴う方向への拡張で、MCP の責務が広がる例。

## 原文確認

- 公式URL: https://github.blog/changelog/2026-12-17-sync-your-copilot-customizations-to-the-cloud-with-dotfiles/
- 公式URL: https://github.blog/changelog/2026-12-16-mcp-apps-in-ghcp-app-public-preview/
- 公式URL: https://github.blog/changelog/2026-12-16-github-copilot-in-xcode-now-in-stable-ga/
- 原文全文は公式ページで確認してください。
