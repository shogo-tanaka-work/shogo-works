---
date: 2026-12-24
title: "Copilot for JetBrains に Automations の cron トリガー、双方向のリモートセッション開始、MCP elicitation"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-24-automations-cron-trigger-and-more-in-copilot-for-jetbrains/
fetched_at: 2026-12-28T10:10:00+09:00
published_at: 2026-12-24
date_precision: date-only
category: release
---

# 2026-12-24 Copilot for JetBrains に Automations の cron トリガー、双方向のリモートセッション開始、MCP elicitation

## 公式内容の日本語要約

JetBrains IDE 向け GitHub Copilot の更新。インラインチャットから Copilot Chat への引き継ぎ（未承諾の変更も一緒に移る）、Automations のプレビューで cron トリガーによる時刻指定の実行と実行中ランの停止、MCP elicitation への対応、カスタム HTTP プロキシからの内部ホスト除外が入った。

**リモート接続は、どちら側からでもセッションを開始できるようになった。** 接続先のリモート環境が許可していればそこで直接チャットを開始でき、**remote access を有効にしていると他の Copilot クライアントが自分のコンピューター上でセッションを開始できる。「Allow creating new sessions」設定は既定でオンで**、開始されたセッションは最初のメッセージが届いた時点で共有として表示される。

MCP サーバーがツール呼び出しの途中で入力を求めた場合、Copilot agent が会話内にその要求を表示する。チャット内のフォームで回答するか、ブラウザで回答するリンクをたどる。キャンセルと拒否もできる。

`Settings > GitHub Copilot > Network` の「No proxy for」にホストを追加すると、Copilot がそのホストへ直接接続する。カスタム HTTP プロキシを他のホスト向けに維持したまま、社内 MCP サーバーのような内部ホストへ到達できる。

ツール実行の確認では Comment で理由を添えて拒否、Copy Command でコマンドをコピーして確認できる。エージェントモードのピッカーに Autopilot が入り、権限ピッカーは Manual Approvals / Allow All の説明が明確になった。

**Changed として、assisted approvals が Copilot agent セッションで GA、共有リモートアクセスのセッションが IDE 再起動後も残り別デバイスから再開できるように、enterprise managed settings でサンドボックスを有効にするとローカルハーネスが無効になる、の3点が入った。**

## できるようになったこと

- Automations を cron で定時実行し、実行中のランを詳細画面から停止できる。
- 接続したリモート環境側からもチャットセッションを開始できる。
- MCP サーバーからの入力要求（elicitation）にチャット内のフォームで答えられる。
- プロキシ設定を保ったまま内部ホストを直接接続の対象にできる。

## 影響範囲

- 対象ユーザー: JetBrains IDE で Copilot を使う利用者。remote access とサンドボックスの項目は企業管理者にも関係する。
- 対象プラン: 記載なし（Automations は preview、assisted approvals は GA）。
- API / UI / 管理者機能: **「Allow creating new sessions」が既定オン**のため、remote access を有効にしている環境では他クライアントからのセッション開始を許す設定が初期状態で有効になる。**enterprise managed settings でのサンドボックス有効化はローカルハーネスを無効にする**ため、既存のローカル実行前提の構成に影響する。

## 教材化メモ

- **「既定でオン」の設定が、他人のクライアントから自分のマシンでセッションを開始できるという形で入った点が重要である。** remote access を自分で有効にしていることが前提ではあるが、**その先の粒度が既定で緩い**。前週の Grok Build の HTTP secrets や GitHub CLI の短命トークンと同じ「資格情報・実行経路の統制」の系列にありながら、こちらは逆に既定が開く方向で、統制の手触りが一様ではないことを示す例になる。
- **enterprise managed settings のサンドボックス有効化がローカルハーネスを無効にする件は、ガードレールの排他関係である。** 両方を期待して設定すると片方が黙って効かなくなる。ハーネスエンジニアリングのガードレール層を扱う回で、「ガードレールは積み上げれば強くなるとは限らない」実例として使える。
- cron トリガーは n8n / Dify のスケジュール実行と同じ領域に Copilot が入ってきたことを意味する。**IDE 内のエージェントが定時実行を持ち始めた**という点は、自動化ツールとの住み分けを説明するときの材料になる。

## 原文確認

- 公式見出し: Automations cron trigger and more in Copilot for JetBrains
- 公式URL: https://github.blog/changelog/2026-12-24-automations-cron-trigger-and-more-in-copilot-for-jetbrains/
- `github.blog` は Exa で取得した。公開時刻は date-only。
- 原文全文は公式ページで確認してください。
