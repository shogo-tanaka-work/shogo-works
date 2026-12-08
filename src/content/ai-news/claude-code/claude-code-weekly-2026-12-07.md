---
title: "Claude Code 週次まとめ（12/1〜12/5） — 管理対象の組織設定で止まるものが増え、computer use の承認に期限が付いた"
tool: "claude-code"
toolLabel: "Claude Code"
date: 2026-12-07
sourceUrl: "https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md"
summary: "2026-12-01 から 12-05 の Claude Code（2.1.333 / 2.1.334 / 2.1.335 / 2.1.336 / 2.1.337）をまとめる。対応が必要なのは4点。Enterprise Admin Console で管理されている組織では「Allow local MCP servers」がオフのときローカル MCP サーバーが停止されるようになり、managed hooks・managed MCP サーバー・credential helper へ組織の ANTHROPIC_BASE_URL が渡らなくなった。computer use の承認は無操作2時間（クリップボードと システムショートカットは30分）、承認から24時間で切れる。シェルの CLAUDE_CODE_OAUTH_TOKEN は保存済みログインが別組織のとき拒否される。機能面では /code-review の REVIEW.md 対応、/plugin install への git アドレス指定、Enterprise Admin Console からの hooks と status line 配布が入った。"
description: "2026-12-01〜12-05 の Claude Code のパッチをまとめて振り返る。企業管理設定の適用範囲拡大、computer use 承認の有効期限化、REVIEW.md によるローカルコードレビュー、mod API の大幅追加が中心。"
impact: "Enterprise Admin Console で管理されている組織は、ローカル MCP サーバーが停止される条件と、managed hooks や credential helper がゲートウェイの base URL を受け取らなくなる点を先に確認してください。LLM ゲートウェイ経由で managed hooks を動かしている構成は壊れます。computer use を使っている場合は承認が切れる前提で運用します。シェルで CLAUDE_CODE_OAUTH_TOKEN を export している環境は、保存済みログインの組織と一致しているか確認してください。"
tags: ["claude-code", "weekly-rollup", "権限管理", "企業管理", "MCP", "プラグイン", "code-review", "harness-engineering"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 今週の要点

**単独のセキュリティアドバイザリはありません。放置すると挙動が変わるものが4つあります。**

1. **Enterprise Admin Console 配下でローカル MCP サーバーが停止されます (2.1.335)。** 「Allow local MCP servers」がオフの組織では、管理者の許可リストに名前がある場合を除き、ローカル MCP サーバーが**停止**されます。手元で立てていた MCP サーバー前提のワークフローは動かなくなります。
2. **managed hooks・managed MCP サーバー・credential helper が組織の `ANTHROPIC_BASE_URL` を受け取らなくなりました (2.1.336)。** LLM ゲートウェイ経由でこれらを動かしている構成は、base URL を自前で渡す必要があります。
3. **computer use の承認に有効期限が付きました (2.1.335)。** computer use を使わないまま2時間（クリップボードとシステムショートカットは30分）で切れ、承認から24時間で必ず切れます。
4. **シェルの `CLAUDE_CODE_OAUTH_TOKEN` が拒否されるようになりました (2.1.333)。** 保存済みのログインが別の組織に属している場合、`←` と `/background` がそのセッションを拒否します。

ほかに、起動時の `--add-dir` 信頼プロンプトで No を選ぶと、**終了ではなくそのディレクトリ抜きでセッションを開始**するよう変わりました（Esc は従来どおり終了）(2.1.336)。

## 変更一覧

**企業管理（Enterprise Admin Console）** — 組織から配れる設定に **hooks と status line** が加わり、コンソールに保存済みの hooks も適用されます。Bedrock / Mantle / Google Cloud Agent Platform / Microsoft Foundry 接続で base URL を指定でき、Bedrock プロキシは `/login` から IdP サインインできます。`forceLoginOrgUUID` と違い **API キーとトークンを許したまま**組織設定を適用する `allowedAdminConsoleOrgUUIDs` も入りました (2.1.336)。

**コードレビュー** — `/code-review` が**既定ブランチ直下の REVIEW.md** に従い (2.1.333)、さらに**変更のあるフォルダより上位の REVIEW.md** も参照します (2.1.334)。レビュー観点をリポジトリ側に置けるようになりました。

**プラグインと mod** — `/plugin install <git address>` で `git@` / `https://` / `owner/repo` から直接入れられます (2.1.337)。`/plugin` に Built-in タブ、`claude plugin validate` に `Runs` 一覧と `bin/` 配下を持つプラグインの警告が付きました (2.1.333, 2.1.336)。クラウドセッションがリポジトリの `.claude/skills` を読み込めるようになり、**`../` で自分のプラグイン外へ出る hook はそこでは失敗し、シェルコマンドを止めることがあります** (2.1.335)。mod API は今週が最大の追加分で、`$.ui.render` による他 mod の描画の差し替え、`$.session.load` での会話の再開・分岐、`ui.key` によるキー入力の横取りが入りました (2.1.333)。

**操作と料金キー** — スラッシュコマンド引数の Tab 補完、ファイルパスのクリックでチャット横に表示、`/access` での参加中の検証プログラム確認 (2.1.335)、`/model` の検索ボックス (2.1.334)、実行中スキルの「Run in background」(2.1.337)。`modelPricing` にキャッシュ書き込み単価と Haiku 5.5 用 `longPrompt` のキーが増えました。旧キーも有効です (2.1.334)。

## 拾わなかったもの

5版で900件超あり、大半は VS Code 拡張の修正とフリーズ・メモリ使用量の改善です。短命な OAuth トークンの更新頻度や、企業 CA を使うサンドボックス内 `git` の証明書検証など、環境依存の修正も多く含まれます。

- [anthropics/claude-code CHANGELOG](https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md)
