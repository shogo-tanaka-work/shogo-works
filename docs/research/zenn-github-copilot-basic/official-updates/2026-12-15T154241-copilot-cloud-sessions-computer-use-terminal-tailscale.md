---
date: 2026-12-15
title: "Copilot のクラウドセッションに computer use・ターミナル・ポート転送・Tailscale 接続"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-15-new-ways-to-build-and-test-with-copilot-in-the-cloud/
fetched_at: 2026-12-21T10:10:00+09:00
published_at: 2026-12-15T15:42:41Z
date_precision: timestamp
category: release
---

# Copilot クラウドセッションの操作面が広がった

## 公式内容の日本語要約

クラウドサンドボックスで動く Copilot のエージェントセッションに、利用者が直接触れる手段が加わった。いずれも GA である。

- **ファイルブラウザ**: サンドボックスのファイルシステムへ完全にアクセスし、閲覧・アップロード・ダウンロードができる。
- **ターミナル**: サンドボックス内で直接コマンドを実行し、テストや調査を行える。github.com は「Open workbench → New workbench tab → Terminal」、GitHub Mobile は「… → Terminal」、Copilot App は side panel から開く。
- **ポート転送**: サンドボックス内で動く Web アプリや API へ自分の端末からアクセスできる。URL は非公開で、GitHub アカウントでサインインした本人のみが開ける。12月中に全プランへ段階展開（データ所在地つき GitHub Enterprise Cloud を含む）。
- **Tailscale 接続**: リポジトリまたは組織の Agents secret に `COPILOT_TAILSCALE_AUTH_KEY` を置くと、クラウドセッションから社内のプライベートレジストリやステージング環境へ到達できる。到達範囲は Tailscale grants で絞る。

別告知として、**computer use がクラウドセッションに対応した**（公開プレビュー）。クラウドサンドボックス内のデスクトップアプリとプリインストール済みブラウザを Copilot が直接操作し、スクリーンショットと動画を共有する。Copilot App / VS Code / github.com / GitHub Mobile で使える。

## 影響範囲

- 対象ユーザー: クラウドセッションを使う開発者と、社内ネットワーク到達範囲を管理する情シス
- 対象プラン: 全 Copilot プラン（Tailscale・ポート転送を含む）
- API / UI / 管理者機能: Agents secret、Enterprise の computer use ポリシー

## 教材化メモ

- 「エージェントのサンドボックスを社内ネットワークへ橋渡しする正規の手段」が公式に用意された点が要点。到達範囲の設計は Tailscale grants 側の責任になる。
- computer use のクラウドでの既定状態については公式告知に記載がなく、本メモでは断定しない。

## 原文確認

- 公式見出し: New ways to build and test with Copilot in the cloud / GitHub Copilot now supports computer use in cloud sessions
- 公式URL: https://github.blog/changelog/2026-12-15-new-ways-to-build-and-test-with-copilot-in-the-cloud/
- 公式URL: https://github.blog/changelog/2026-12-15-github-copilot-computer-use-available-on-linux-and-in-the-cloud-select-an-option/
- 原文全文は公式ページで確認してください。
