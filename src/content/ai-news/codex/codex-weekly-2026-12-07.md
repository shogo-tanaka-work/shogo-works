---
title: "Codex 週次まとめ（12/2〜12/4） — クラウドとローカルのタスクを1か所で扱えるようになり、managed config で daemon 更新を止められる"
tool: "codex"
toolLabel: "OpenAI Codex"
date: 2026-12-07
sourceUrl: "https://github.com/openai/codex/releases"
summary: "2026-12-02 から 12-04 の Codex stable（0.173.0 / rust-v0.174.0）をまとめる。対応が必要なのは2点。managed config の features.daemon_updates=false で daemon の自動更新を禁止できるようになり、組織で更新経路を固定する選択肢が増えた。同期フックは onFailure=block を指定でき、フック失敗を停止条件にできる。機能面では codex --cloud / codex resume --cloud によるクラウドチャットの開始と再開、ローカルとクラウドのタスクを一覧する Agent Command Center、推論サマリーの詳細度設定、Vertex AI とカスタムゲートウェイの案内付きサインインが入った。読み取り専用チャットの権限維持、サンドボックスの symlink 対応、codex exec の承認ポリシー継承、署名付きアーカイブのダイジェスト検証も含まれる。"
description: "2026-12-02〜12-04 の Codex stable 2版をまとめて振り返る。クラウドとローカルのタスク管理の統合、managed config による更新制御、サンドボックスと承認ポリシーの修正が中心。"
impact: "組織で Codex を配っている場合は、managed config の features.daemon_updates=false で daemon の自動更新を止められるようになった点を確認してください。更新経路を管理側で固定したい環境では有効です。同期フックを使っているなら onFailure=block でフック失敗時に処理を止められます。codex exec を自動化で使っている構成は、承認ポリシーの継承が修正されたため、意図した権限で動いているか再確認してください。"
tags: ["codex", "openai", "weekly-rollup", "権限管理", "企業管理", "サンドボックス", "hooks", "harness-engineering"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 今週の要点

**単独のセキュリティアドバイザリはありません。対応を検討すべきものが2つあります。**

1. **managed config で daemon の自動更新を禁止できるようになりました (0.173.0)。** `features.daemon_updates=false` を managed config に置くと、daemon が自分を更新しなくなります。組織側で版を固定したい環境では、ここで更新経路を管理側へ寄せられます。
2. **同期フックに `onFailure=block` が入りました (0.173.0)。** フックが失敗したときに処理を止められます。従来は失敗しても先へ進んでいたため、検査系のフックを実質的なゲートにできます。

修正側では、**読み取り専用チャットの制限が維持されるようになった**点と、**`codex exec` が承認ポリシーを正しく継承するようになった**点が挙動に関わります (rust-v0.174.0)。自動化で `codex exec` を回している構成は、意図した権限で動いているかを確認してください。

## 変更一覧

**クラウドとローカルの統合** — `codex --cloud` と `codex resume --cloud` でクラウドのチャットを開始・再開できます。**Agent Command Center** でローカルとクラウドのタスクを一覧でき、`/diff` をチャットの横に表示できます。`/status` はタブ式のレポートになりました (rust-v0.174.0)。クラウド切断後の復旧も修正されています。

**サインインと接続** — Vertex AI とカスタムゲートウェイに**案内付きのサインイン**が付きました (rust-v0.174.0)。OAuth の探索処理も改善しています (0.173.0)。MCP 接続は**既定で共有**されるようになりました (0.173.0)。

**サンドボックスと実行** — サンドボックスが **symlink と Windows の junction** を扱えるようになりました (rust-v0.174.0)。配布物では**署名付きアーカイブのダイジェスト検証**が入り、同梱の ripgrep が 16.0.0 へ上がりました (rust-v0.174.0)。

**表示** — 推論サマリーの詳細度を **Auto / Concise / Detailed / None** から選べます (rust-v0.174.0)。ステータスラインの配置を指定できるようになり、Mermaid の描画も改善しました (0.173.0)。

## 拾わなかったもの

stable 2版のほかに alpha が多数出ていますが（0.175 系と 0.176.0-alpha 系）、本まとめは stable のみを対象にしています。各版の修正項目の全件は公式 Releases に載っています。

- [openai/codex Releases](https://github.com/openai/codex/releases)
