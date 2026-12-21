---
title: "Claude Code 週次まとめ（12/14〜12/18） — 社内CA証明書と xargs 経由の allow ルール、CLAUDE_CONFIG_DIR が同じ週に壊れる"
tool: "claude-code"
toolLabel: "Claude Code"
date: 2026-12-21
sourceUrl: "https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md"
summary: "2026-12-14 から 12-18 の Claude Code（2.1.347 / 2.1.348 / 2.1.349 / 2.1.350 / 2.1.351 / 2.1.352 / 2.1.353）をまとめる。単独のセキュリティアドバイザリはないが、2.1.347 に既存構成を壊す破壊的変更が4件入った。CA として印が付いていない社内ルート・中間証明書は TLS が拒否するため再発行が要る。CLAUDE_CONFIG_DIR を設定していると ~/.claude の指示が読み込まれなくなる。Bash(rm *) のような allow ルールが xargs 経由の実行をカバーしなくなり、claude -p では拒否される。Agent SDK アプリと GitHub Actions では、シェル構文を含む読み取り専用コマンドにも許可が要る。期限つきでは Claude Opus 4.1 の Bedrock 退役が 2027-01-08、プロキシ・独自CA 環境のパス一致 /v1/messages 必須化が 2027-01-05 以降、DSA・初期 Diffie-Hellman のみ対応サーバーへのクラウドセッション接続終了が 2027-01-04 以降である。"
description: "2026-12-14〜12-18 の Claude Code のパッチをまとめて振り返る。破壊的変更4件、サンドボックスのシェル起動ファイル扱い、auto mode へのブロックルール提示、プロキシ経路の期限つき変更が中心。"
impact: "社内CAを配っている環境は、ルート・中間証明書に CA の basicConstraints が付いているかを最初に確認してください。付いていないと 2.1.347 以降の Claude Code が接続を拒否します。CLAUDE_CONFIG_DIR を設定している場合は ~/.claude/CLAUDE.md の @ 参照と rules のリンクを足してください。xargs でコマンドを流す CI・スケジュール実行は allow ルールを書き直す必要があります。Agent SDK アプリと Claude Code GitHub Actions は、$ や括弧を含む読み取り専用コマンドの許可を追加してください。プロキシや独自CA を挟む有料プランは 2027-01-05 までに /v1/messages プレフィックス一致へ直してください。"
tags: ["claude-code", "weekly-rollup", "権限管理", "サンドボックス", "証明書", "プロキシ", "企業管理", "harness-engineering"]
status: "candidate"
relatedKnowledge: []
draft: false
---

## 今週の要点

**単独のセキュリティアドバイザリはありません。ただし 2.1.347 の破壊的変更4件は、設定を直さない限り壊れたままです。**

1. **TLS が、CA として印の付いていない信頼済みルート・中間証明書を拒否します (2.1.347)。** 用途が別に限定された証明書も同様です。**社内CAを配っている環境は再発行し、古い配布物を回収してください。**
2. **`CLAUDE_CONFIG_DIR` を設定していると `~/.claude` の指示が読み込まれません (2.1.347)。** 残すには、その `CLAUDE.md` に `@~/.claude/CLAUDE.md` を書き、`rules` を `~/.claude/rules` へリンクします。
3. **`Bash(sed *)` のような allow ルールが `xargs` 経由の実行をカバーしなくなりました (2.1.347)。** 確認を求められ、`claude -p` では拒否されます。**無人実行はここで止まります。**
4. **Agent SDK アプリと Claude Code GitHub Actions で、`$` や括弧を含む読み取り専用の Bash コマンドにも許可が要ります (2.1.347)。**

期限つきは3件です。**Claude Opus 4.1 の Bedrock 退役が 2027-01-08**（2.1.353 が起動時に警告）、**プロキシ・独自CA 環境でのパス一致 `/v1/messages` 必須化が 2027-01-05 以降**（Pro / Max / Ultra では 2.1.352 で一部適用済み）、**DSA か初期 Diffie-Hellman しか話せないサーバーへのクラウドセッション接続終了が 2027-01-04 以降**です。

## 変更一覧

**サンドボックスの境界** — サンドボックス化されたセッションはシェルの起動ファイルを空のフォルダで実行します。**プロジェクト限定のエイリアスと関数は読み込まれません。** `.zshenv` のように毎回読まれる起動ファイルがある環境では、変数を設定する Bash コマンドがサンドボックス外実行の確認を求められ、`claude -p` では拒否されます。`allowRead` / `allowWrite` の末尾の空白は厳密に扱われます (2.1.349)。macOS では `sandbox.network.allowLocalPorts` で localhost の特定ポートへ出られます (2.1.352)。

**auto mode と権限ルール** — auto mode が `permissions.deny` と `autoMode.soft_deny` / `hard_deny` を Claude 側へ提示し、ブロックに当たる回数が減りました。ゲートウェイの管理設定が `sandbox.autoAllowBashIfSandboxed` を有効にしていても承認を求めます (2.1.353)。**安全チェックが再帰削除と判定したコマンドは、ask ルールがあってもブロックされます** (2.1.352)。MCP ツールは**パラメータ単位の deny / ask ルール**（例 `mcp__github__create_pull_request(repo:acme*)`）を書けます (2.1.352)。

**資格情報** — `.credentials.json` をマウントしたコンテナでのサインアウトが、ホスト側のサインアウトと保存済みプラグイン秘密の削除まで行います (2.1.348)。`ANTHROPIC_AUTH_TOKEN` と独自 `ANTHROPIC_BASE_URL` の組み合わせでは `x-api-key` が付かなくなり、**プロキシが 401 を返す場合は `ANTHROPIC_API_KEY` か `apiKeyHelper` を設定します** (2.1.353)。組織は `pluginRedirects` で利用者を検証済みコピーへ移せます (2.1.352)。

**追加された機能** — MCP サーバーのイベント購読（Pro / Max / Ultra のベータ）、Claude API ドキュメントを検索する組み込みプラグイン Claude Platform (2.1.349)、`/code-review --stack`、`/diff` のタブ化 (2.1.352)、MCP サーバー由来の Skills の GA (2.1.353)、`UserPromptSubmit` フックへの添付ファイル受け渡し (2.1.348)。

## 拾わなかったもの

7版で変更は440行を超え、2.1.350 と 2.1.351 は「Bug fixes and reliability improvements」のみです。大半は VS Code 拡張とクラウドセッションの修正です。**self-hosted runner には workspace trust 周りの破壊的変更が複数あるため、該当する構成は更新前に公式を直接確認してください。**

- [anthropics/claude-code CHANGELOG](https://raw.githubusercontent.com/anthropics/claude-code/main/CHANGELOG.md)
