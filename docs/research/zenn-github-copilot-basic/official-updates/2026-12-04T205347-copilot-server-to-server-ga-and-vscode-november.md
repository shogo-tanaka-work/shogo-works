---
date: 2026-12-04
title: "Copilot のサーバー間認証が GA、VS Code 11月分の Copilot 更新、利用指標 API に PR 活動"
service: "GitHub Copilot"
source: https://github.blog/changelog/2026-12-04-github-copilot-in-visual-studio-code-november-2026-releases
fetched_at: 2026-12-07T09:45:00+09:00
published_at: 2026-12-04T20:53:47Z
date_precision: timestamp
category: release
---

# 2026-12-04 サーバー間認証 GA / VS Code 11月分 / 利用指標 API

## 公式内容の日本語要約

**1. サーバー間認証が GA（12-04T01:29:34Z、記事日付 12-03）**

Copilot SDK で作ったサービス・エージェントが、**短命な GitHub App installation token** を使って organization の代理でリクエストできる機能が GA になった（10月に public preview）。サインイン中のユーザーの資格情報に依存しない。利用はアプリがインストールされた organization へ帰属・課金され、organization のモデルポリシー・予算・支出制御がそのまま適用される。organization owner は AI usage CSV レポートでアプリ帰属の利用を識別でき、アプリの suspend / uninstall でアクセスを止められる。preview から使っている場合、既存構成の変更は不要。

**2. GitHub Copilot in VS Code, November 2026 releases（12-04T20:53:47Z）**

VS Code v1.145〜v1.148（11月分）の Copilot 関連更新のまとめ。

- **Browser Use（プレビュー）**: Copilot が既定の Chrome / Edge を、**サインイン済みセッションを含めて**直接操作できる。要件は GitHub Copilot browser extension のインストール、PATH 上の Node.js 22 以降、`chat.agentHost.browserUse.enabled` の有効化と VS Code 再起動。ローカルの Copilot harness セッションでは `/plugin enable browser-use`。サイトアクセスの承認とサインイン・機微な操作は手動
- リモートワークスペース（SSH / WSL / Dev Containers）の HTML を統合ブラウザでプレビュー（`workbench.browser.enableRemoteProxy`）
- **Inbox モード**（実験）: エージェントセッションを要対応順に整理。`sessions.list.inboxEnabled`
- **チャットウィンドウ**（プレビュー）: チャットを別ウィンドウで開ける。`sessions.chatWindows.enabled`
- リモート環境エディターの再設計、`Share as GitHub Environment` による別デバイスからのセッション継続、Dev Container 自動作成（実験、`chat.agentHost.devContainer.environments.enabled`）
- **サンドボックス権限とシェル認証**: ファイル / フォルダ制限でブロックされたコマンドを、権限を更新してサンドボックス内で再試行できる。sandbox bypass 有効時は承認ドロップダウンでセッション / ワークスペース / ユーザー単位の許可を与えられる（**サンドボックス外での実行は許可しない**）。`sudo -A` / `ssh` / `git` のパスワード・パスフレーズ要求にチャット内で応答でき、**応答は要求元プログラムへのみ送られモデルへは渡らない**（非公開で送れる接続の場合。中継セッションではキャンセルのみ）

**3. 利用指標 API にユーザー単位の PR 活動（12-04T22:38:42Z）**

Copilot usage metrics API のユーザー単位 1日 / 28日レポートに `pull_requests` オブジェクトが入り、`total_created` / `total_created_by_copilot` / `total_reviewed` / `total_reviewed_by_copilot` / `total_merged` / `total_merged_created_by_copilot` / `total_merged_reviewed_by_copilot` の7項目が返る。Copilot cloud agent が作った PR は**エージェントを開始したユーザー**へ計上される。閲覧には enterprise owner / billing manager / organization owner、または Copilot メトリクス閲覧権限を持つカスタムロールが必要で、usage metrics ポリシーの有効化が前提。**レポートに載るのは Copilot を使った日のユーザーだけ**で、レビュアー2人の PR は各人で1回ずつ数えるためユーザー合計が組織集計を上回ることがある。median time to merge はユーザー単位には含まれない。

## できるようになったこと

- ユーザーのサインインに依存しない Copilot アプリ・エージェントを組織課金で運用できる
- エージェントにサインイン済みブラウザを操作させられる（プレビュー）
- ユーザー別の PR スループットと Copilot 関与率を1回の API 呼び出しで取れる

## 影響範囲

- 対象ユーザー: Copilot SDK でアプリを作る開発者、VS Code 利用者、enterprise / organization の管理者
- 対象プラン: サーバー間認証は organization 課金。利用指標は enterprise / organization
- **統制上の注意**: Browser Use は**サインイン済みブラウザセッション**をエージェントへ開く。承認は手動だが、権限の実質的な範囲はブラウザのログイン状態に等しい
- **評価利用の注意**: ユーザー別 PR 指標は個人の生産性評価に転用しやすい形で出る。公式は用途を明示していない

## 教材化メモ

記事化しない（週次確認ソースの記録のみ）。3件を貫くのは**「エージェントの身元と権限をどこから借りるか」**である。サーバー間認証は人のセッションから切り離して organization の App token へ寄せ、Browser Use は逆に**人のブラウザのログイン状態をそのまま借りる**。前者は監査と課金が organization に集まるので統制しやすく、後者は承認ダイアログの粒度が「サイトアクセス」止まりで、実効権限はログイン済みサービスの全権になりがちである。エージェント設計の授業で「借用元を人にするか組織にするか」を対比する教材に使える。パスワード応答がモデルへ渡らない実装（要求元プログラムへのみ送る）は、**秘密情報を会話の文脈へ入れない**という設計パターンの具体例として引用価値が高い。ユーザー別 PR 指標は、Microsoft Copilot 側が Work IQ で「従業員のパフォーマンス監視用途ではない」と明記しているのと対照的に、GitHub 側は用途の線引きを書いていない。指標の提供と評価利用の切り分けは運用側の責任になる。

## 原文確認

- 公式見出し: GitHub Copilot server-to-server authentication is now generally available / GitHub Copilot in VS Code, November 2026 releases / Copilot usage metrics API adds user pull request activity
- 公式URL:
  - https://github.blog/changelog/2026-12-03-github-copilot-server-to-server-authentication-is-now-generally-available
  - https://github.blog/changelog/2026-12-04-github-copilot-in-visual-studio-code-november-2026-releases
  - https://github.blog/changelog/2026-12-04-copilot-usage-metrics-api-adds-pull-request-activity-to-user-reports
- 原文全文は公式ページで確認してください。
