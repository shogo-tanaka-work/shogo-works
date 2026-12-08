---
date: 2026-11-30
title: "GitHub Copilot for JetBrains に Automation（プレビュー）、JetBrains IDEs 2025.2 のサポート終了"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-11-30-automation-and-more-in-github-copilot-for-jetbrains
fetched_at: 2026-12-07T09:45:00+09:00
published_at: 2026-11-30T19:59:59Z
date_precision: timestamp
category: release
---

# 2026-11-30 GitHub Copilot for JetBrains の更新と 2025.2 サポート終了

## 公式内容の日本語要約

JetBrains 向け Copilot プラグインの更新。**Automation（プレビュー）**で自動タスクを作成し定期スケジュールで実行できるようになった。Copilot agent で **Microsoft Foundry と Azure OpenAI のモデル**を設定でき、thinking effort を選べる。カスタムエージェントは preferred list の先頭から利用可能なモデルを自動選択する。Copilot アプリで開いたセッションを IntelliJ IDEA 側でそのまま継続できる。

UX 面では、Copilot Fusion のインラインチャットでモデル・トークン情報の表示が明確になり、組織の既定モデルに `org default` ラベルが付く。設定画面がページ単位に分割され、スラッシュコマンド候補はコマンドとスキルでアイコンが分かれ、`#` ピッカーが入力に応じて絞り込まれる。

**変更**: JetBrains IDEs 2026.1 以降で**組み込み JetBrains MCP サーバー連携が GA**。Maven プロジェクトを開く / インポートすると依存関係の座標が再び GitHub Advisory Database へ送られる。

**廃止（Deprecation）**: **GitHub Copilot は JetBrains IDEs 2025.2 をサポートしなくなった。** Copilot の更新を受け取り続けるには 2025.3 以降へ上げる必要がある。

## できるようになったこと

- JetBrains 上で Copilot の自動タスクをスケジュール実行できる（プレビュー）
- Foundry / Azure OpenAI のモデルを Copilot agent で使える

## 影響範囲

- 対象ユーザー: JetBrains IDE で Copilot を使う開発者、組織管理者
- 対象プラン: 記載なし（Automation はプレビュー）
- **期限**: 2025.2 のサポートは既に終了。IDE が 2025.2 のままだと Copilot の更新が止まる
- Maven の依存関係座標が Advisory Database へ送られる挙動が戻った点は、外部送信を制限している環境では確認対象

## 教材化メモ

記事化しない（週次確認ソースの記録のみ）。**「サポート終了が告知と同時に発効する」型**の例として使える。残日数を数えられる退役告知と違い、この種は気づいた時点で既に更新が止まっている。IDE やエディタのバージョン固定運用は、ツール側の EOL を先に確認してから固定する順序が要る。組み込み MCP サーバー連携の GA と Maven 座標の外部送信復帰は、どちらも「IDE がネットワークへ出す経路」が増える変更で、統制側は GA のタイミングで棚卸しする必要がある。

## 原文確認

- 公式見出し: Automation and more in GitHub Copilot for JetBrains
- 公式URL: https://github.blog/changelog/2026-11-30-automation-and-more-in-github-copilot-for-jetbrains
- 原文全文は公式ページで確認してください。
